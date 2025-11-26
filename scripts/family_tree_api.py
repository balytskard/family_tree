from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import json
import os
from datetime import datetime

app = FastAPI(title="Родовід API", description="API для управління родинним деревом")

# CORS для роботи з фронтендом
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Модель даних
class FamilyMember(BaseModel):
    id: str
    surname: str
    name: str
    patronymic: str
    birth_year: str
    death_year: str
    birth_place: str
    mother: str
    father: str
    children: List[str]
    context: str
    previous_surname: str
    relationToUser: str
    isCurrentUser: bool = False

# Шлях до файлу даних
DATA_FILE = "family_tree_data.json"

def load_data():
    """Завантажити дані з JSON файлу"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

def save_data(data):
    """Зберегти дані в JSON файл"""
    with open(DATA_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def generate_id():
    """Згенерувати унікальний ID"""
    return f"person_{datetime.now().timestamp()}".replace(".", "_")

# API маршрути

@app.get("/")
def root():
    return {"message": "Родовід API працює!", "version": "1.0"}

@app.get("/api/family/members", response_model=List[FamilyMember])
def get_all_members():
    """Отримати всіх членів родини"""
    return load_data()

@app.get("/api/family/members/{member_id}", response_model=FamilyMember)
def get_member(member_id: str):
    """Отримати одного члена родини за ID"""
    data = load_data()
    member = next((m for m in data if m["id"] == member_id), None)
    if not member:
        raise HTTPException(status_code=404, detail="Члена родини не знайдено")
    return member

@app.post("/api/family/members", response_model=FamilyMember)
def add_member(member: FamilyMember):
    """Додати нового члена родини"""
    data = load_data()
    
    # Згенерувати ID якщо не вказано
    if not member.id or member.id == "":
        member.id = generate_id()
    
    # Перевірка чи ID вже існує
    if any(m["id"] == member.id for m in data):
        raise HTTPException(status_code=400, detail="Член родини з таким ID вже існує")
    
    member_dict = member.dict()
    data.append(member_dict)
    save_data(data)
    print("Додано члена родини")
    return member

@app.put("/api/family/members/{member_id}", response_model=FamilyMember)
def update_member(member_id: str, member: FamilyMember):
    """Оновити члена родини"""
    data = load_data()
    
    index = next((i for i, m in enumerate(data) if m["id"] == member_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Члена родини не знайдено")
    
    member.id = member_id  # Зберегти оригінальний ID
    data[index] = member.dict()
    save_data(data)
    
    return member

@app.delete("/api/family/members/{member_id}")
def delete_member(member_id: str):
    """Видалити члена родини"""
    data = load_data()
    
    data = [m for m in data if m["id"] != member_id]
    save_data(data)
    
    return {"message": "Члена родини видалено", "id": member_id}

@app.get("/api/family/export")
def export_data():
    """Експортувати всі дані"""
    data = load_data()
    return {
        "members": data,
        "exported_at": datetime.now().isoformat(),
        "total_members": len(data)
    }

@app.post("/api/family/import")
def import_data(members: List[FamilyMember]):
    """Імпортувати дані"""
    data = [m.dict() for m in members]
    save_data(data)
    return {"message": "Дані імпортовано", "total_members": len(data)}

@app.get("/api/family/stats")
def get_statistics():
    """Отримати статистику родинного дерева"""
    data = load_data()
    
    # Підрахунок поколінь
    relations = [m.get("relationToUser", "").lower() for m in data]
    
    generations = {
        "прапрадіди": relations.count("прапрадід") + relations.count("прапрабабуся"),
        "прадіди": relations.count("прадід") + relations.count("прабабуся"),
        "діди_бабусі": relations.count("дідусь") + relations.count("бабуся"),
        "батьки": relations.count("батько") + relations.count("мати"),
        "я_та_подружжя": relations.count("чоловік") + relations.count("дружина") + sum(1 for m in data if m.get("isCurrentUser")),
        "брати_сестри": relations.count("брат") + relations.count("сестра"),
        "діти": relations.count("син") + relations.count("дочка"),
        "онуки": relations.count("онук") + relations.count("онучка"),
        "правнуки": relations.count("правнук") + relations.count("правнучка"),
    }
    
    # Підрахунок прізвищ
    surnames = {}
    for member in data:
        surname = member.get("surname", "")
        if surname:
            surnames[surname] = surnames.get(surname, 0) + 1
    
    return {
        "total_members": len(data),
        "generations": generations,
        "surnames": surnames,
        "has_current_user": any(m.get("isCurrentUser") for m in data)
    }

@app.delete("/api/family/reset")
def reset_data():
    """Скинути всі дані"""
    if os.path.exists(DATA_FILE):
        os.remove(DATA_FILE)
    return {"message": "Дані скинуто"}

# Запуск сервера
if __name__ == "__main__":
    import uvicorn
    print("🚀 Запуск Родовід API на http://localhost:8000")
    print("📚 Документація доступна на http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
