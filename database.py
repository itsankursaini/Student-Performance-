students_db = [
    {"id": 1, "name": "Amit", "math": 90, "science": 85},
    {"id": 2, "name": "Sana", "math": 78, "science": 92}
]

def get_students():
    return students_db

def add_student(student):
    student['id'] = len(students_db) + 1
    students_db.append(student)