const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir el index.html en la ruta raíz
app.use(express.static(path.join(__dirname)));

// In-memory storage
let tasks = [];
let nextId = 1;

// GET /tasks - Obtener todas las tareas
app.get('/tasks', (req, res) => {
  console.log('[GET] /tasks - Enviando', tasks.length, 'tarea(s)');
  res.json(tasks);
});

// POST /tasks - Agregar una nueva tarea
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'El campo "title" es requerido.' });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  console.log('[POST] /tasks - Tarea agregada:', newTask);
  res.status(201).json(newTask);
});

// DELETE /tasks/:id - Eliminar una tarea por ID
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Tarea no encontrada.' });
  }

  const deleted = tasks.splice(index, 1)[0];
  console.log('[DELETE] /tasks/' + id + ' - Tarea eliminada:', deleted);
  res.json({ message: 'Tarea eliminada correctamente.', task: deleted });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log('Endpoints disponibles:');
  console.log('  GET    http://localhost:' + PORT + '/tasks');
  console.log('  POST   http://localhost:' + PORT + '/tasks');
  console.log('  DELETE http://localhost:' + PORT + '/tasks/:id');
});