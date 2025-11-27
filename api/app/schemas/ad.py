from pydantic import BaseModel, HttpUrl


class AdBase(BaseModel):
    organization: str
    copy: str
    cta_label: str
    cta_url: HttpUrl
    placement: str = "bottom"  # "sidebar" or "bottom"
    active: bool = True


class AdCreate(AdBase):
    pass


class AdRead(AdBase):
    id: int

    class Config:
        from_attributes = True

