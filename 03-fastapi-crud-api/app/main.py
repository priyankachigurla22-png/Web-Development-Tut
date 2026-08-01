from fastapi import FastAPI

from .routes.books import router as books_router


app = FastAPI(
    title="FastAPI CRUD Learning Project",
    description="A small API that demonstrates request models, CRUD handlers, and clean code structure.",
    version="1.0.0",
)

app.include_router(books_router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok", "service": "fastapi-crud-api-learning"}

