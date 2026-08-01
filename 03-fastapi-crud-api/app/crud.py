from typing import Any

from .models import Book, BookCreate, BookUpdate


class BookStore:
    def __init__(self) -> None:
        # A tiny in-memory store keeps the first FastAPI project easy to reason about.
        self._books: list[Book] = [
            Book(
                id=1,
                title="Clean Code",
                author="Robert C. Martin",
                year=2008,
                genre="Programming",
                summary="A practical book about writing readable code.",
            ),
            Book(
                id=2,
                title="The Pragmatic Programmer",
                author="Andrew Hunt",
                year=1999,
                genre="Programming",
                summary="A classic guide to practical software craftsmanship.",
            ),
        ]
        self._next_id = 3

    def _apply_filters(
        self,
        *,
        search: str | None = None,
        genre: str | None = None,
        sort: str = "newest",
    ) -> list[Book]:
        normalized_search = search.lower().strip() if search else ""
        normalized_genre = genre.lower().strip() if genre else ""

        filtered_books = [
            book
            for book in self._books
            if (
                not normalized_search
                or normalized_search in book.title.lower()
                or normalized_search in book.author.lower()
                or normalized_search in book.genre.lower()
            )
            and (not normalized_genre or book.genre.lower() == normalized_genre)
        ]

        if sort == "title":
            return sorted(filtered_books, key=lambda book: book.title.lower())

        if sort == "year":
            return sorted(filtered_books, key=lambda book: book.year, reverse=True)

        if sort == "oldest":
            return sorted(filtered_books, key=lambda book: book.id)

        return sorted(filtered_books, key=lambda book: book.id, reverse=True)

    def get_stats(self) -> dict[str, int | float]:
        genres = {book.genre for book in self._books}
        average_year = sum(book.year for book in self._books) / len(self._books)

        return {
            "total": len(self._books),
            "genres": len(genres),
            "averageYear": round(average_year, 1),
        }

    def list_books(
        self,
        *,
        search: str | None = None,
        genre: str | None = None,
        sort: str = "newest",
        limit: int | None = None,
    ) -> list[Book]:
        filtered_books = self._apply_filters(search=search, genre=genre, sort=sort)

        if limit is None:
            return filtered_books

        return filtered_books[:limit]

    def get_book(self, book_id: int) -> Book | None:
        return next((book for book in self._books if book.id == book_id), None)

    def create_book(self, payload: BookCreate) -> Book:
        new_book = Book(id=self._next_id, **payload.model_dump())
        self._next_id += 1
        self._books.append(new_book)
        return new_book

    def update_book(self, book_id: int, payload: BookUpdate) -> Book | None:
        book = self.get_book(book_id)

        if book is None:
                        return None

        updates: dict[str, Any] = payload.model_dump(exclude_unset=True)

        for field_name, value in updates.items():
            setattr(book, field_name, value)

        return book

    def delete_book(self, book_id: int) -> bool:
        original_length = len(self._books)
        self._books = [book for book in self._books if book.id != book_id]
        return len(self._books) != original_length


book_store = BookStore()

