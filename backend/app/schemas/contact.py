from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional

class ContactCreate(BaseModel):
    model_config = ConfigDict(extra="allow")
    
    prenom: str = Field(default="", max_length=50)
    nom: str = Field(default="", max_length=50)
    email: EmailStr
    telephone: Optional[str] = Field(default=None, max_length=20)
    objet: str = Field(default="Contact Général", max_length=150)
    message: str = Field(default="", max_length=2000)
    consent: bool = Field(default=False)

class ContactResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
