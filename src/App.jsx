import React, { useState, useCallback } from 'react';
import { process } from '@progress/kendo-data-query';

// KendoReact Components
import { Grid, GridColumn } from '@progress/kendo-react-grid';
import { Button, Chip, FloatingActionButton } from '@progress/kendo-react-buttons';
import { AutoComplete, DropDownList } from '@progress/kendo-react-dropdowns';
import { Calendar, DatePicker } from '@progress/kendo-react-dateinputs';
import { Dialog } from '@progress/kendo-react-dialogs';
import { Badge, Loader } from '@progress/kendo-react-indicators';
import { Input, NumericTextBox, RadioGroup, TextArea } from '@progress/kendo-react-inputs';
import { Label, FloatingLabel } from '@progress/kendo-react-labels';
import { AppBar, Avatar, Breadcrumb, Drawer, TabStrip } from '@progress/kendo-react-layout';
import { ListBox } from '@progress/kendo-react-listbox';
import { Notification } from '@progress/kendo-react-notification';
import { ProgressBar } from '@progress/kendo-react-progressbars';

import { initialTasks, priorities, statuses, categories, teamMembers } from './data';

function App() {
  // State management
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showTaskDialog, setShowTaskDialog] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [drawerExpanded, setDrawerExpanded] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterValue, setFilterValue] = useState('');
  const [selectedPriority, setSelectedPriority] = useState(null);
  
  // Grid state
  const [gridDataState, setGridDataState] = useState({
    sort: [{ field: 'dueDate', dir: 'asc' }],
    skip: 0,
    take: 10
  });

  // Form state for new task
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Todo',
    assignee: '',
    dueDate: new Date(),
    category: 'Development',
    progress: 0,
    tags: []
  });

  // Handlers
  const handleGridDataStateChange = useCallback((event) => {
    setGridDataState(event.dataState);
  }, []);

  const handleTaskClick = useCallback((event) => {
    setSelectedTask(event.dataItem);
    setShowTaskDialog(true);
  }, []);

  const handleAddTask = useCallback(() => {
    if (newTask.title.trim()) {
      const task = {
        ...newTask,
        id: Math.max(...tasks.map(t => t.id)) + 1
      };
      setTasks(prev => [...prev, task]);
      setNewTask({
        title: '',
        description: '',
        priority: 'Medium',
        status: 'Todo',
        assignee: '',
        dueDate: new Date(),
        category: 'Development',
        progress: 0,
        tags: []
      });
      
      // Show notification
      const notification = {
        id: Date.now(),
        type: 'success',
        message: 'Task added successfully!'
      };
      setNotifications(prev => [...prev, notification]);
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, 3000);
    }
  }, [newTask, tasks]);

  const handleDeleteTask = useCallback((taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setShowTaskDialog(false);
    
    const notification = {
      id: Date.now(),
      type: 'warning',
      message: 'Task deleted successfully!'
    };
    setNotifications(prev => [...prev, notification]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 3000);
  }, []);

  // Filter tasks based on search and priority
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = !filterValue || 
      task.title.toLowerCase().includes(filterValue.toLowerCase()) ||
      task.description.toLowerCase().includes(filterValue.toLowerCase());
    const matchesPriority = !selectedPriority || task.priority === selectedPriority;
    return matchesSearch && matchesPriority;
  });

  const processedData = process(filteredTasks, gridDataState);

  // Statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'Completed').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    overdue: tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'Completed').length
  };

  // Custom cell renderers
  const PriorityCell = (props) => (
    <td>
      <Badge 
        themeColor={
          props.dataItem.priority === 'Critical' ? 'error' :
          props.dataItem.priority === 'High' ? 'warning' :
          props.dataItem.priority === 'Medium' ? 'info' : 'success'
        }
      >
        {props.dataItem.priority}
      </Badge>
    </td>
  );

  const ProgressCell = (props) => (
    <td>
      <ProgressBar value={props.dataItem.progress} />
      <span style={{ marginLeft: '10px' }}>{props.dataItem.progress}%</span>
    </td>
  );

  const StatusCell = (props) => (
    <td>
      <Chip 
        text={props.dataItem.status}
        themeColor={
          props.dataItem.status === 'Completed' ? 'success' :
          props.dataItem.status === 'In Progress' ? 'info' :
          props.dataItem.status === 'Review' ? 'warning' : 'secondary'
        }
      />
    </td>
  );

  // Tab content
  const tabContent = [
    {
      title: 'Dashboard',
      content: (
        <div>
          {/* License Notice */}
          <div style={{ 
            background: '#e3f2fd', 
            padding: '10px', 
            borderRadius: '4px', 
            marginBottom: '20px',
            border: '1px solid #2196f3'
          }}>
            <strong>📋 TaskFlow Pro - KendoReact Free Demo</strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
              This application uses KendoReact Free components. The license warning is expected and normal for free usage.
            </p>
          </div>

          <div className="stats-container">
            <div className="stat-card">
              <h3>{stats.total}</h3>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card">
              <h3>{stats.completed}</h3>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <h3>{stats.inProgress}</h3>
              <p>In Progress</p>
            </div>
            <div className="stat-card">
              <h3>{stats.overdue}</h3>
              <p>Overdue</p>
            </div>
          </div>

          <div className="card">
            <h4 style={{ marginBottom: '20px' }}>Task Overview</h4>
            
            <div className="form-row">
              <div className="form-field">
                <Label text="Search Tasks" />
                <Input
                  value={filterValue}
                  onChange={(e) => setFilterValue(e.target.value)}
                  placeholder="Search by title or description..."
                />
              </div>
              <div className="form-field">
                <Label text="Filter by Priority" />
                <DropDownList
                  data={priorities}
                  textField="text"
                  dataItemKey="value"
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  defaultItem={{ text: "All Priorities", value: null }}
                />
              </div>
            </div>

            <Grid
              data={processedData}
              pageable={true}
              sortable={true}
              {...gridDataState}
              onDataStateChange={handleGridDataStateChange}
              onRowClick={handleTaskClick}
              style={{ height: '400px', cursor: 'pointer' }}
            >
              <GridColumn field="title" title="Task Title" width="200px" />
              <GridColumn field="priority" title="Priority" width="120px" cell={PriorityCell} />
              <GridColumn field="status" title="Status" width="120px" cell={StatusCell} />
              <GridColumn field="assignee" title="Assignee" width="150px" />
              <GridColumn field="dueDate" title="Due Date" format="{0:dd/MM/yyyy}" width="120px" />
              <GridColumn field="progress" title="Progress" width="150px" cell={ProgressCell} />
            </Grid>
          </div>
        </div>
      )
    },
    {
      title: 'Add Task',
      content: (
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Create New Task</h4>
          
          <div className="form-section">
            <div className="form-row">
              <div className="form-field">
                <FloatingLabel text="Task Title">
                  <Input
                    value={newTask.title}
                    onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                  />
                </FloatingLabel>
              </div>
              <div className="form-field">
                <Label text="Priority" />
                <DropDownList
                  data={priorities}
                  textField="text"
                  dataItemKey="value"
                  value={newTask.priority}
                  onChange={(e) => setNewTask(prev => ({ ...prev, priority: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <Label text="Description" />
                <TextArea
                  value={newTask.description}
                  onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <Label text="Assignee" />
                <AutoComplete
                  data={teamMembers}
                  textField="text"
                  value={newTask.assignee}
                  onChange={(e) => setNewTask(prev => ({ ...prev, assignee: e.target.value }))}
                />
              </div>
              <div className="form-field">
                <Label text="Category" />
                <DropDownList
                  data={categories}
                  textField="text"
                  dataItemKey="value"
                  value={newTask.category}
                  onChange={(e) => setNewTask(prev => ({ ...prev, category: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <Label text="Due Date" />
                <DatePicker
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>
              <div className="form-field">
                <Label text="Initial Progress (%)" />
                <NumericTextBox
                  value={newTask.progress}
                  onChange={(e) => setNewTask(prev => ({ ...prev, progress: e.target.value }))}
                  min={0}
                  max={100}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <Label text="Status" />
                <RadioGroup
                  data={statuses}
                  textField="text"
                  valueField="value"
                  value={newTask.status}
                  onChange={(e) => setNewTask(prev => ({ ...prev, status: e.target.value }))}
                  layout="horizontal"
                />
              </div>
            </div>

            <Button
              themeColor="primary"
              onClick={handleAddTask}
              disabled={!newTask.title.trim()}
            >
              Add Task
            </Button>
          </div>
        </div>
      )
    },
    {
      title: 'Calendar',
      content: (
        <div className="card">
          <h4 style={{ marginBottom: '20px' }}>Task Calendar</h4>
          <Calendar
            value={new Date()}
            onChange={() => {}}
          />
          
          <div style={{ marginTop: '20px' }}>
            <h5>Upcoming Deadlines</h5>
            <ListBox
              data={tasks
                .filter(t => new Date(t.dueDate) >= new Date())
                .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                .slice(0, 5)
                .map(t => ({
                  text: `${t.title} - ${new Date(t.dueDate).toLocaleDateString()}`,
                  value: t.id
                }))}
              textField="text"
              style={{ height: '200px' }}
            />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="app-container">
      <AppBar>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Button
            fillMode="flat"
            onClick={() => setDrawerExpanded(!drawerExpanded)}
          >
            ☰
          </Button>
          <h4>TaskFlow Pro</h4>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Badge badgeAlign={{ horizontal: 'end', vertical: 'start' }}>
            <Button fillMode="flat">🔔</Button>
          </Badge>
          <Avatar type="text">JD</Avatar>
        </div>
      </AppBar>

      <Drawer
        expanded={drawerExpanded}
        mode="push"
        mini={true}
        onOverlayClick={() => setDrawerExpanded(false)}
        items={[
          { text: 'Dashboard', icon: 'home', selected: activeTab === 0 },
          { text: 'Add Task', icon: 'plus', selected: activeTab === 1 },
          { text: 'Calendar', icon: 'calendar', selected: activeTab === 2 }
        ]}
        onSelect={(e) => {
          setActiveTab(e.itemIndex);
          setDrawerExpanded(false);
        }}
      >
        <div className="main-content">
          <Breadcrumb
            data={[
              { text: 'Home', url: '#' },
              { text: 'TaskFlow Pro', url: '#' },
              { text: tabContent[activeTab].title }
            ]}
          />

          <TabStrip
            selected={activeTab}
            onSelect={(e) => setActiveTab(e.selected)}
            tabPosition="top"
          >
            {tabContent.map((tab, index) => (
              <div key={index} title={tab.title}>
                {tab.content}
              </div>
            ))}
          </TabStrip>
        </div>
      </Drawer>

      {/* Task Details Dialog */}
      {showTaskDialog && selectedTask && (
        <Dialog
          title="Task Details"
          onClose={() => setShowTaskDialog(false)}
          width={500}
        >
          <div style={{ padding: '20px' }}>
            <h5>{selectedTask.title}</h5>
            <p style={{ margin: '10px 0' }}>
              {selectedTask.description}
            </p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', margin: '20px 0' }}>
              <div>
                <strong>Priority:</strong> 
                <Badge themeColor={
                  selectedTask.priority === 'Critical' ? 'error' :
                  selectedTask.priority === 'High' ? 'warning' :
                  selectedTask.priority === 'Medium' ? 'info' : 'success'
                }>
                  {selectedTask.priority}
                </Badge>
              </div>
              <div><strong>Status:</strong> {selectedTask.status}</div>
              <div><strong>Assignee:</strong> {selectedTask.assignee}</div>
              <div><strong>Category:</strong> {selectedTask.category}</div>
              <div><strong>Due Date:</strong> {new Date(selectedTask.dueDate).toLocaleDateString()}</div>
              <div><strong>Progress:</strong> {selectedTask.progress}%</div>
            </div>

            <ProgressBar value={selectedTask.progress} />

            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              <Button themeColor="primary" onClick={() => setShowTaskDialog(false)}>
                Close
              </Button>
              <Button 
                themeColor="error" 
                onClick={() => handleDeleteTask(selectedTask.id)}
              >
                Delete Task
              </Button>
            </div>
          </div>
        </Dialog>
      )}

      {/* Floating Action Button */}
      <FloatingActionButton
        icon="plus"
        onClick={() => setActiveTab(1)}
        style={{ position: 'fixed', bottom: '20px', right: '20px' }}
      />

      {/* Notifications */}
      <div className="notification-container">
        {notifications.map(notification => (
          <Notification
            key={notification.id}
            type={notification.type}
            closable={true}
            onClose={() => setNotifications(prev => prev.filter(n => n.id !== notification.id))}
          >
            {notification.message}
          </Notification>
        ))}
      </div>

      {/* Loading overlay */}
      {loading && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <Loader size="large" />
        </div>
      )}
    </div>
  );
}

export default App;