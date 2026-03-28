from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Any

class PreRegistrationCreate(BaseModel):
    sourcePage: str = Field(..., pattern="^(daara|programmes)$")
    fullName: str | None = Field(default=None, max_length=100)
    prenom: str | None = Field(default=None, max_length=50)
    nom: str | None = Field(default=None, max_length=50)
    email: EmailStr
    telephone: str = Field(..., min_length=5, max_length=20)
    programme: str = Field(..., max_length=100)
    campus: str | None = Field(default=None, max_length=50)
    internat: str | None = Field(default=None, max_length=5)
    niveauEtudes: str | None = Field(default=None, max_length=50)

class PreRegistrationResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
