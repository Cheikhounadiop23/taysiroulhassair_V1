from pydantic import BaseModel, EmailStr, Field
from typing import List

class ClubJoinCreate(BaseModel):
    club: str = Field(..., min_length=2, max_length=50)
    prenom: str = Field(..., min_length=2, max_length=50)
    nom: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    whatsapp: str | None = Field(default=None, max_length=20)
    anneeEtudes: str = Field(..., min_length=2, max_length=50)
    campus: str | None = Field(default=None, max_length=50)
    motivations: List[str] = Field(..., min_length=1)
    competences: str | None = Field(default=None, max_length=500)

class ClubJoinResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
