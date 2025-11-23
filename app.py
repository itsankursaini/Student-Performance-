from flask import Flask, jsonify, request
from database import get_students, add_student

app = Flask(__name__)

@app.route('/students', methods=['GET'])
def students():
    return jsonify(get_students())

@app.route('/students', methods=['POST'])
def add():
    data = request.get_json()
    add_student(data)
    return jsonify({"message": "Student added successfully!"})

if __name__ == '__main__':
    app.run(debug=True)