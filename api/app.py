from flask import Flask, request, jsonify
from database import db
from models.task import Task

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///project.db"

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route('/task', methods=['POST'])
def create_task():
    data = request.json

    if(data and data['name']):
        task = Task(name=data['name'])
        db.session.add(task)
        db.session.commit()
        return jsonify({"message": "Refeição criada com sucesso.", "id": task.id})

    return jsonify({"message": "Não foi possível criar a refeição."})

@app.route('/task', methods=['GET'])
def get_tasks():
    tasks = db.session.execute(db.select(Task).order_by(Task.name)).scalars()

    lista=[]

    for task in tasks:
        lista.append({"id": task.id, "name": task.name, "is_completed": task.is_completed})

    return jsonify({"tasks": lista})

@app.route('/task/<int:task_id>', methods=['PATCH'])
def set_is_completed_by_id(task_id):
    task = db.get_or_404(Task, task_id)

    if(task.is_completed):
       task.is_completed = False
    else:
      task.is_completed = True

    db.session.commit()

    return jsonify({"message": "Tarefa completada"})

@app.route('/task/<int:task_id>', methods=['DELETE'])
def delete_task_by_id(task_id):
    task = db.get_or_404(Task, task_id)

    db.session.delete(task)
    db.session.commit()

    return jsonify({"message": "Tarefa deletada"})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)
