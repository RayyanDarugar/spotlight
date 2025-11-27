from datetime import datetime
from typing import Optional
from pydantic import BaseModel, computed_field


class SubscriptionRead(BaseModel):
    id: int
    status: str
    current_period_end: Optional[datetime] = None
    cancel_at_period_end: bool = False

    @computed_field
    @property
    def active(self) -> bool:
        return self.status == "active"

    class Config:
        from_attributes = True

