from pydantic import BaseModel, EmailStr, Field

class ContactCreate(BaseModel):
    prenom: str = Field(..., min_length=2, max_length=50)
    nom: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    telephone: str | None = Field(default=None, max_length=20)
    objet: str = Field(..., min_length=3, max_length=150)
    message: str = Field(..., min_length=10, max_length=2000)
    consent: bool

class ContactResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
