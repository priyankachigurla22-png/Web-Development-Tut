from pydantic import BaseModel, Field


class BookBase(BaseModel):
    # Common fields live in a shared base model so the create and update models stay small.
    title: str = Field(..., min_length=1, max_length=120)
    author: str = Field(..., min_length=1, max_length=120)
    year: int = Field(..., ge=1450, le=2100)
    genre: str = Field(default="General", min_length=1, max_length=80)
    summary: str = Field(default="", max_length=500)


class BookCreate(BookBase):
    pass


class BookUpdate(BaseModel):
    # All fields are optional for patch-like updates.
    title: str | None = Field(default=None, min_length=1, max_length=120)
    author: str | None = Field(default=None, min_length=1, max_length=120)
    year: int | None = Field(default=None, ge=1450, le=2100)
    genre: str | None = Field(default=None, min_length=1, max_length=80)
    summary: str | None = Field(default=None, max_length=500)


class Book(BookBase):
    id: int

