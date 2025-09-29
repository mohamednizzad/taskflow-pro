import React, { useState } from 'react';
import { Grid, GridColumn } from '@progress/kendo-react-grid';
import { Button } from '@progress/kendo-react-buttons';
import { Input } from '@progress/kendo-react-inputs';
import { initialTasks } from './data';

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Math.max(...tasks.map(t => t.id)) + 1,
        title: newTaskTitle,
        description: 'New task description',
        priority: 'Medium',
        status: 'Todo',
        assignee: 'John Doe',
        dueDate: new Date(),
        category: 'Development',
        progress: 0
      };
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>TaskFlow Pro</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Add New Task</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'end' }}>
          <Input
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Enter task title..."
          />
          <Button onClick={addTask}>Add Task</Button>
        </div>
      </div>

      <div>
        <h3>Tasks ({tasks.length})</h3>
        <Grid data={tasks} style={{ height: '400px' }}>
          <GridColumn field="title" title="Task Title" />
          <GridColumn field="priority" title="Priority" />
          <GridColumn field="status" title="Status" />
          <GridColumn field="assignee" title="Assignee" />
        </Grid>
      </div>
    </div>
  );
}

export default App;