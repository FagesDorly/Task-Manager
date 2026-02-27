from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from typing import Optional


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)


class Todo(BaseModel):
    description: str
    date_ajout: str
    date_execution: Optional[str] = None
    status: str


# Données de test initiales
todos = [
    Todo(
        description="Terminer le projet de chatbot",
        date_ajout="2024-01-15",
        date_execution="2024-01-20",
        status="En cours"
    ),
    Todo(
        description="Réviser la documentation API",
        date_ajout="2024-01-16",
        date_execution="2024-01-18",
        status="Terminé"
    ),
    Todo(
        description="Tester les fonctionnalités du frontend",
        date_ajout="2024-01-17",
        date_execution=None,
        status="À faire"
    )
]

@app.get("/todos")
def get_todos():
    return todos

@app.post("/todos")
def add_todo(todo: Todo):
    # Si date_ajout n'est pas fournie, utiliser la date actuelle
    if not todo.date_ajout:
        todo.date_ajout = datetime.now().strftime("%Y-%m-%d")
    todos.append(todo)
    return todos

@app.put("/todos/{index}")
def update_todo(index: int, todo: Todo):
    todos[index] = todo
    return todos

@app.delete("/todos/{index}")
def delete_todo(index: int):
    todos.pop(index)
    return todos