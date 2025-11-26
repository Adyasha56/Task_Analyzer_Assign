import { getDeadlineStatus } from '../utils/dateHelpers';

const TaskItem = ({ task, score, onToggleComplete, onDelete }) => {
  const deadlineStatus = getDeadlineStatus(task.deadline);

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const getScoreClass = (score) => {
    if (score >= 70) return 'score-high';
    if (score >= 50) return 'score-medium';
    return 'score-low';
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-main">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
            className="task-checkbox"
          />
          <div className="task-content">
            <h3 className="task-title">{task.title}</h3>
            <div className="task-meta">
              <span className={`badge ${getPriorityClass(task.priority)}`}>
                {task.priority} priority
              </span>
              <span className="badge badge-effort">
                {task.effort} effort
              </span>
              <span className="badge badge-impact">
                {task.impact} impact
              </span>
            </div>
          </div>
        </div>
        <div className="task-actions">
          <div className={`task-score ${getScoreClass(score)}`}>
            <span className="score-label">Score:</span>
            <span className="score-value">{score}</span>
          </div>
          <button
            onClick={() => onDelete(task.id)}
            className="btn-delete"
            title="Delete task"
          >
            ×
          </button>
        </div>
      </div>

      <div className="task-footer">
        <div className="task-info">
          {deadlineStatus && (
            <span className={`deadline-status severity-${deadlineStatus.severity}`}>
              📅 {deadlineStatus.text}
            </span>
          )}
          {task.blocksOthers && (
            <span className="dependency-badge">
              🚧 Blocks others
            </span>
          )}
          {task.blockedBy && (
            <span className="dependency-badge blocked">
              ⛔ Blocked
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskItem;