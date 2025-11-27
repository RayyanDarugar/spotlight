from datetime import datetime
from pydantic import BaseModel, EmailStr
from typing import Optional

from app.schemas.subscription import SubscriptionRead


class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserRead(UserBase):
    id: int
    is_active: bool
    is_superuser: bool
    last_login: Optional[datetime] = None
    subscription: Optional[SubscriptionRead] = None

    class Config:
        from_attributes = True

