from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List, Any

class PreRegistrationCreate(BaseModel):
    model_config = ConfigDict(extra="allow")

    sourcePage: str = Field(default="inscription", max_length=50)
    fullName: Optional[str] = Field(default=None, max_length=100)
    prenom: Optional[str] = Field(default=None, max_length=50)
    nom: Optional[str] = Field(default=None, max_length=50)
    email: EmailStr
    telephone: Optional[str] = Field(default=None, max_length=20)
    programme: Optional[str] = Field(default=None, max_length=100)
    campus: Optional[str] = Field(default=None, max_length=50)
    internat: Optional[str] = Field(default=None, max_length=50)
    niveauEtudes: Optional[str] = Field(default=None, max_length=50)

class PreRegistrationResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
