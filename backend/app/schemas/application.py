from pydantic import BaseModel, EmailStr, Field
from typing import Any, List, Optional

class ApplicationCreate(BaseModel):
    parcours: str = Field(..., min_length=2, max_length=100)
    prenom: str = Field(..., min_length=2, max_length=50)
    nom: str = Field(..., min_length=2, max_length=50)
    email: EmailStr
    telephone: str = Field(..., min_length=5, max_length=20)
    motivation: str = Field(..., min_length=20, max_length=2000)
    rgpdChecked: bool
    
    dateNaissance: str | None = Field(default=None, max_length=20)
    genre: str | None = Field(default=None, max_length=10)
    nationalite: str | None = Field(default=None, max_length=50)
    paysResidence: str | None = Field(default=None, max_length=50)
    telephoneParent: str | None = Field(default=None, max_length=20)
    campus: str | None = Field(default=None, max_length=50)
    diplome: str | None = Field(default=None, max_length=100)
    anneeDiplome: str | None = Field(default=None, max_length=20)
    programmesSelectionnes: List[str] | None = None
    niveauxSelectionnes: dict | None = None
    sources: List[str] | None = None
    uploadedDocs: dict | None = None
    submittedAtClient: str | None = Field(default=None, max_length=50)

class ApplicationResponse(BaseModel):
    id: int
    reference: str
    createdAt: str
    files: List[dict] | None = None
