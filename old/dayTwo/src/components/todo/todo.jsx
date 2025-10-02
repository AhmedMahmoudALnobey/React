import { useState } from 'react';
import { TextField, Button, Card, CardContent, Typography, Container } from '@mui/material';

export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setTasks(prev => [...prev, { id: Date.now(), text, completed: false }]);
    setInput('');
  };

  const handleToggle = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(todo => todo.id !== id));
  };

  return (
    <>
    <Container maxWidth="sm" className="min-h-screen flex flex-col justify-center py-8">
      <Card className="p-6">
        <Typography variant="h4" align="center" gutterBottom>
          To-Do App!
        </Typography>
        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <TextField
            variant="outlined"
            label="Enter new task"
            value={input}
            onChange={e => setInput(e.target.value)}
            required
            fullWidth
          />
          <Button variant="contained" type="submit">
            Add
          </Button>
        </form>

        {tasks.length === 0 ? (
          <Typography align="center" color="textSecondary">
            Let&#39;s get some work done!
          </Typography>
        ) : (
          <Container spacing={2}>
            {tasks.map(task => (
              <Card key={task.id} className="flex items-center justify-between mb-2 p-4">
                <CardContent className="flex-1">
                  <Typography
                    variant="body1"
                    className={task.completed ? 'line-through text-gray-400' : ''}
                  >
                    {task.text}
                  </Typography>
                </CardContent>
                <div className="flex gap-2">
                  <Button variant="outlined" onClick={() => handleToggle(task.id)}>
                    {task.completed ? 'Undo' : 'Complete'}
                  </Button>
                  <Button variant="contained" color="error" onClick={() => handleDelete(task.id)}>
                    Delete
                  </Button>
                </div>
              </Card>
            ))}
          </Container>
        )}
      </Card>
    </Container>
    </>
  );
}
