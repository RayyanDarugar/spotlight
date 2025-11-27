from pydantic import BaseModel


class ReliabilityScore(BaseModel):
    score: int
    factors: list[str]


class ReliabilityRequest(BaseModel):
    social_post_id: int

