import { useState } from 'react';

const TaskForm = ({ onAddTask }) => {
  const [formData, setFormData] = useState({
    title: '',
    priority: 'medium',
    deadline: '',
    effort: 'medium',
    impact: 'medium',
    blocksOthers: false,
    blockedBy: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onAddTask(formData);
      // Reset form
      setFormData({
        title: '',
        priority: 'medium',
        deadline: '',
        effort: 'medium',
        impact: 'medium',
        blocksOthers: false,
        blockedBy: false
      });
    }
  };

  return (
    <div className="task-form-container">
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-group">
          <label htmlFor="title">Task Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title..."
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="deadline">Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="effort">Effort Required</label>
            <select
              id="effort"
              name="effort"
              value={formData.effort}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="impact">Expected Impact</label>
            <select
              id="impact"
              name="impact"
              value={formData.impact}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="blocksOthers"
                checked={formData.blocksOthers}
                onChange={handleChange}
              />
              Blocks other tasks
            </label>
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="blockedBy"
                checked={formData.blockedBy}
                onChange={handleChange}
              />
              Blocked by other tasks
            </label>
          </div>
        </div>

        <button type="submit" className="btn-primary">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;