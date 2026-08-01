from fastapi import APIRouter, HTTPException, Query, status

from ..crud import book_store
from ..models import Book, BookCreate, BookUpdate


router = APIRouter(prefix="/books", tags=["books"])


@router.get("/stats")
def get_book_stats() -> dict[str, int | float]:
    return book_store.get_stats()


@router.get("", response_model=list[Book])
def list_books(
    q: str | None = Query(default=None, description="Search by title, author, or genre"),
    genre: str | None = Query(default=None, description="Filter by genre"),
    sort: str = Query(default="newest", description="Sort by newest, oldest, title, or year"),
    limit: int | None = Query(default=None, ge=1, le=50),
) -> list[Book]:
    return book_store.list_books(search=q, genre=genre, sort=sort, limit=limit)


@router.get("/{book_id}", response_model=Book)
def get_book(book_id: int) -> Book:
    book = book_store.get_book(book_id)

    if book is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")

    return book


@router.post("", response_model=Book, status_code=status.HTTP_201_CREATED)
def create_book(payload: BookCreate) -> Book:
    return book_store.create_book(payload)


@router.put("/{book_id}", response_model=Book)
def update_book(book_id: int, payload: BookUpdate) -> Book:
    book = book_store.update_book(book_id, payload)

    if book is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")

    return book


@router.delete("/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_book(book_id: int) -> None:
    removed = book_store.delete_book(book_id)

    if not removed:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")