from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlalchemy.orm import Session
import stripe

from app.api.deps import get_current_user
from app.core.config import settings
from app.db.session import get_db
from app.models.user import User
from app.models.subscription import Subscription

stripe.api_key = settings.stripe_secret_key

router = APIRouter(prefix="/subscribe", tags=["subscription"])


@router.post("/create-checkout")
def create_checkout_session(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    try:
        checkout_session = stripe.checkout.Session.create(
            customer_email=current_user.email,
            payment_method_types=["card"],
            line_items=[
                {
                    "price": settings.stripe_price_id,
                    "quantity": 1,
                }
            ],
            mode="subscription",
            success_url=f"{settings.frontend_url}/subscribe/success?session_id={{CHECKOUT_SESSION_ID}}",
            cancel_url=f"{settings.frontend_url}/subscribe?canceled=true",
        )
        return {"checkout_url": checkout_session.url}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e),
        )


@router.post("/webhook")
async def stripe_webhook(request: Request, db: Session = Depends(get_db)):
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")

    try:
        event = stripe.Webhook.construct_event(
            payload, sig_header, settings.stripe_webhook_secret
        )
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid payload")
    except stripe.error.SignatureVerificationError:
        raise HTTPException(status_code=400, detail="Invalid signature")

    if event["type"] == "checkout.session.completed":
        session = event["data"]["object"]
        customer_email = session.get("customer_email")
        subscription_id = session.get("subscription")
        customer_id = session.get("customer")

        user = db.query(User).filter(User.email == customer_email).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Handle customer_id - it might be a string or a Customer object
        if isinstance(customer_id, str):
            stripe_customer_id = customer_id
        elif customer_id and hasattr(customer_id, "id"):
            stripe_customer_id = customer_id.id
        else:
            # Fallback: retrieve customer from subscription
            if subscription_id:
                subscription_obj = stripe.Subscription.retrieve(subscription_id)
                stripe_customer_id = subscription_obj.customer
            else:
                raise HTTPException(status_code=400, detail="Unable to determine customer ID")

        subscription = Subscription(
            user_id=user.id,
            stripe_customer_id=stripe_customer_id,
            stripe_subscription_id=subscription_id,
            status="active",
        )
        db.add(subscription)
        db.commit()

    elif event["type"] == "customer.subscription.deleted":
        subscription_id = event["data"]["object"]["id"]
        subscription = (
            db.query(Subscription)
            .filter(Subscription.stripe_subscription_id == subscription_id)
            .first()
        )
        if subscription:
            subscription.status = "canceled"
            db.commit()

    return {"status": "success"}

