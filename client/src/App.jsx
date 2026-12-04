
import { useState, useEffect } from 'react';

const API_URL = 'http://localhost:3000/api/v1/tasks';

export default function App() {
  // Navigation
  const [currentPage, setCurrentPage] = useState('Tasks');

  // Task data
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  // Form and modal
  const [showForm, setShowForm] = useState(false);
  const [activeTask, setActiveTask] = useState(null);

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'To do',
    priority: 'Medium',
    dueDate: ''
  });

  // Load tasks from MongoDB
  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to load tasks');
        }
        return response.json();
      })
      .then(result => {
        setTasks(result.data || []);
      })
      .catch(error => {
        console.error('Error loading tasks:', error);
      });
  }, []);

  // Filter and search tasks
  const filteredTasks = tasks.filter(task =>
    (filter === 'All' || task.status === filter) &&
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // Task statistics
  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(task => task.status === 'To do').length;
  const doingTasks = tasks.filter(task => task.status === 'Doing').length;
  const completedTasks = tasks.filter(task => task.status === 'Done').length;

  // Create a task
  async function createTask(e) {
    e.preventDefault();

    if (
      form.title.trim().length < 3 ||
      form.title.trim().length > 120
    ) {
      alert('Task title must contain 3 to 120 characters.');
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to create task');
      }

      setTasks(previousTasks => [result.data, ...previousTasks]);

      setForm({
        title: '',
        description: '',
        status: 'To do',
        priority: 'Medium',
        dueDate: ''
      });

      setShowForm(false);
      alert('Task saved successfully!');

    } catch (error) {
      alert(error.message);
    }
  }

  // Delete a task
  async function deleteTask(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Unable to delete task');
      }

      setTasks(previousTasks =>
        previousTasks.filter(task => task._id !== id)
      );

      setActiveTask(null);
      alert('Task deleted successfully!');

    } catch (error) {
      alert(error.message);
    }
  }

  // Sidebar navigation
  const navigationItems = [
    { name: 'Tasks', icon: '▦' },
    { name: 'Analytics', icon: '▥' },
    { name: 'Settings', icon: '⚙' }
  ];

  return (
    <div className="app">

      {/* Top system banner */}
      <div className="system-banner">
        PulseWorks AI | development
      </div>

      <div className="layout">

        {/* Sidebar */}
        <aside className="sidebar">

          <h2 className="logo">✦ PulseWorks</h2>

          <p className="menu-heading">WORKSPACE</p>

          {navigationItems.map(item => (
            <div
              key={item.name}
              className={
                currentPage === item.name
                  ? 'nav active'
                  : 'nav'
              }
              onClick={() => {
                setCurrentPage(item.name);
                setActiveTask(null);
              }}
              role="button"
              tabIndex={0}
            >
              {item.icon} {item.name}
            </div>
          ))}

          <p className="menu-heading">ADMINISTRATION</p>

          <div
            className={
              currentPage === 'Admin'
                ? 'nav active'
                : 'nav'
            }
            onClick={() => {
              setCurrentPage('Admin');
              setActiveTask(null);
            }}
            role="button"
            tabIndex={0}
          >
            ♙ Admin
          </div>

          {/* Sidebar user */}
          <div className="sidebar-bottom">
            <div className="avatar">PW</div>
            <div>
              <strong>Workspace Member</strong>
              <small>Member account</small>
            </div>
          </div>

        </aside>

        {/* Main section */}
        <main className="main">

          {/* Top navigation bar */}
          <header className="topbar">

            <input
              className="search"
              placeholder="Search tasks..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <div className="profile">PW</div>

          </header>

          <section className="content">

            {/* ================= TASKS PAGE ================= */}
            {currentPage === 'Tasks' && (
              <>
                <div className="heading">

                  <div>
                    <p className="eyebrow">WORKSPACE / OVERVIEW</p>
                    <h1>Tasks</h1>
                    <p className="subtitle">
                      Manage your team's work in one place.
                    </p>
                  </div>

                  <button
                    className="primary-btn"
                    onClick={() => setShowForm(true)}
                  >
                    + New Task
                  </button>

                </div>

                {/* Task statistics */}
                <div className="stats">

                  <div className="stat-card">
                    <span>Total Tasks</span>
                    <h2>{totalTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>To do</span>
                    <h2>{todoTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>Doing</span>
                    <h2>{doingTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>Completed</span>
                    <h2>{completedTasks}</h2>
                  </div>

                </div>

                <div className="dashboard-grid">

                  {/* Task cards */}
                  <section className="task-section">

                    <div className="filter-tabs">

                      {['All', 'To do', 'Doing', 'Done'].map(item => (
                        <button
                          key={item}
                          className={
                            filter === item
                              ? 'tab selected'
                              : 'tab'
                          }
                          onClick={() => setFilter(item)}
                        >
                          {item}
                        </button>
                      ))}

                    </div>

                    <div className="task-grid">

                      {filteredTasks.map(task => (
                        <div
                          className="task-card"
                          key={task._id}
                          onClick={() => setActiveTask(task)}
                        >

                          <div className="card-top">

                            <span
                              className={`status ${task.status.replace(' ', '-').toLowerCase()}`}
                            >
                              {task.status}
                            </span>

                            <span
                              className={`priority ${task.priority.toLowerCase()}`}
                            >
                              {task.priority}
                            </span>

                          </div>

                          <h3>{task.title}</h3>

                          <p>{task.description}</p>

                          <div className="card-footer">
                            <span>
                              📅 {task.dueDate || 'No due date'}
                            </span>

                            <span>View details →</span>
                          </div>

                        </div>
                      ))}

                      {filteredTasks.length === 0 && (
                        <p>No tasks found. Create a new task!</p>
                      )}

                    </div>

                  </section>

                  {/* Recent activity */}
                  <aside className="activity">

                    <h3>Recent Activity</h3>

                    <div className="activity-item">
                      <span className="activity-dot"></span>
                      <div>
                        <strong>Dashboard created</strong>
                        <p>PulseWorks workspace started</p>
                      </div>
                    </div>

                    <div className="activity-item">
                      <span className="activity-dot"></span>
                      <div>
                        <strong>Tasks loaded</strong>
                        <p>Tasks retrieved from MongoDB</p>
                      </div>
                    </div>

                    <div className="activity-item">
                      <span className="activity-dot"></span>
                      <div>
                        <strong>Workspace initialized</strong>
                        <p>Ready to manage your work</p>
                      </div>
                    </div>

                  </aside>

                </div>
              </>
            )}

            {/* ================= ANALYTICS PAGE ================= */}
            {currentPage === 'Analytics' && (
              <>
                <div className="heading">
                  <div>
                    <p className="eyebrow">WORKSPACE / ANALYTICS</p>
                    <h1>Analytics</h1>
                    <p className="subtitle">
                      Track your team's task progress.
                    </p>
                  </div>
                </div>

                <div className="stats">

                  <div className="stat-card">
                    <span>Total Tasks</span>
                    <h2>{totalTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>To do</span>
                    <h2>{todoTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>In Progress</span>
                    <h2>{doingTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>Completed</span>
                    <h2>{completedTasks}</h2>
                  </div>

                </div>

                <div className="stat-card">
                  <h2>Task Completion</h2>

                  <p>
                    {totalTasks === 0
                      ? 'No tasks available yet.'
                      : `${Math.round((completedTasks / totalTasks) * 100)}% of tasks completed`}
                  </p>

                  <progress
                    value={completedTasks}
                    max={totalTasks || 1}
                    style={{ width: '100%', height: '15px' }}
                  />

                </div>
              </>
            )}

            {/* ================= SETTINGS PAGE ================= */}
            {currentPage === 'Settings' && (
              <>
                <div className="heading">
                  <div>
                    <p className="eyebrow">WORKSPACE / SETTINGS</p>
                    <h1>Settings</h1>
                    <p className="subtitle">
                      Manage your workspace information.
                    </p>
                  </div>
                </div>

                <div className="stat-card">
                  <h2>Workspace Settings</h2>

                  <p>
                    Application Name: PulseWorks AI
                  </p>

                  <p>
                    Environment: Development
                  </p>

                  <p>
                    Database: MongoDB
                  </p>

                  <p>
                    Frontend: React
                  </p>

                  <p>
                    Backend: Node.js and Express
                  </p>

                </div>
              </>
            )}

            {/* ================= ADMIN PAGE ================= */}
            {currentPage === 'Admin' && (
              <>
                <div className="heading">
                  <div>
                    <p className="eyebrow">WORKSPACE / ADMINISTRATION</p>
                    <h1>Admin Dashboard</h1>
                    <p className="subtitle">
                      Workspace administration overview.
                    </p>
                  </div>
                </div>

                <div className="stats">

                  <div className="stat-card">
                    <span>Total Tasks</span>
                    <h2>{totalTasks}</h2>
                  </div>

                  <div className="stat-card">
                    <span>Completed Tasks</span>
                    <h2>{completedTasks}</h2>
                  </div>

                </div>

                <div className="stat-card">
                  <h2>Administration</h2>

                  <p>Workspace: PulseWorks AI</p>

                  <p>Current account: Workspace Member</p>

                  <p>
                    User management and admin permissions
                    will be added in the next development step.
                  </p>
                </div>
              </>
            )}

          </section>

        </main>

      </div>

      {/* ================= CREATE TASK MODAL ================= */}
      {showForm && (
        <div className="modal-overlay">

          <form className="modal" onSubmit={createTask}>

            <h2>Create New Task</h2>

            <label>Task Title</label>

            <input
              required
              minLength={3}
              maxLength={120}
              placeholder="Enter task title"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
            />

            <label>Description</label>

            <textarea
              placeholder="Describe your task"
              value={form.description}
              onChange={e =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <div className="form-row">

              <div>
                <label>Status</label>

                <select
                  value={form.status}
                  onChange={e =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option>To do</option>
                  <option>Doing</option>
                  <option>Done</option>
                </select>
              </div>

              <div>
                <label>Priority</label>

                <select
                  value={form.priority}
                  onChange={e =>
                    setForm({ ...form, priority: e.target.value })
                  }
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>

            </div>

            <label>Due Date</label>

            <input
              type="date"
              value={form.dueDate}
              onChange={e =>
                setForm({ ...form, dueDate: e.target.value })
              }
            />

            <div className="form-actions">

              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-btn"
              >
                Save Task
              </button>

            </div>

          </form>

        </div>
      )}

      {/* ================= TASK DETAILS MODAL ================= */}
      {activeTask && (
        <div className="modal-overlay">

          <div className="modal">

            <h2>{activeTask.title}</h2>

            <p>{activeTask.description}</p>

            <p>Status: {activeTask.status}</p>

            <p>Priority: {activeTask.priority}</p>

            <p>
              Due date: {activeTask.dueDate || 'Not set'}
            </p>

            <div className="form-actions">

              <button
                className="cancel-btn"
                onClick={() => setActiveTask(null)}
              >
                Close
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(activeTask._id)}
              >
                Delete Task
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
