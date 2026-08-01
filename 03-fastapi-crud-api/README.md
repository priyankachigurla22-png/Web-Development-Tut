# FastAPI CRUD Learning Project

This project teaches the Python backend flow with FastAPI and Pydantic.

## What you will learn

- How path operations map to HTTP methods
- How Pydantic validates request bodies
- How to return typed response models
- How to build clean CRUD functions
- How to organize routes with APIRouter
- How to use query parameters for search, filtering, and sorting
- How to expose summary endpoints from shared application state
- How FastAPI generates interactive docs automatically

## Endpoints

- `GET /health` - service check
- `GET /books` - list books
- `GET /books/stats` - get collection summary data
- `GET /books/{book_id}` - get one book
- `POST /books` - create a book
- `PUT /books/{book_id}` - update a book
- `DELETE /books/{book_id}` - delete a book

## Run it

```bash
cd 03-fastapi-crud-api
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## What to read first

1. [app/main.py](app/main.py) - the API entry point.
2. [app/routes/books.py](app/routes/books.py) - the router layer with query handling.
3. [app/models.py](app/models.py) - request and response schema definitions.
4. [app/crud.py](app/crud.py) - the in-memory store, filters, and CRUD operations.
