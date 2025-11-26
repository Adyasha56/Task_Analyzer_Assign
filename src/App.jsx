import { useTasks } from './hooks/useTasks';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import StatsCard from './components/StatsCard';
import './styles/index.css';
import './styles/App.css';

function App() {
  const {
    addTask,
    deleteTask,
    toggleComplete,
    clearAllTasks,
    getSortedTasks,
    getStats
  } = useTasks();

  const sortedTasks = getSortedTasks();
  const stats = getStats();

  return (
    <div className="app">
      <header className="app-header">
        <h1>Smart Task Analyzer</h1>
        <p>Intelligent task prioritization system</p>
        {/* {stats.total > 0 && (
          <button onClick={clearAllTasks} className="btn-clear-all">
            Clear All Tasks
          </button>
        )} */}
      </header>

      <main className="app-main">
        <StatsCard stats={stats} />
        <TaskForm onAddTask={addTask} />
        <TaskList
          tasks={sortedTasks}
          onToggleComplete={toggleComplete}
          onDelete={deleteTask}
        />
      </main>

      <footer className="app-footer">
        <div className="scoring-info">
          <h3>Scoring Algorithm</h3>
          <ul>
            <li><strong>Priority:</strong> High (40 pts), Medium (25 pts), Low (10 pts)</li>
            <li><strong>Deadline:</strong> Overdue (30 pts), decreasing based on time left</li>
            <li><strong>Effort vs Impact:</strong> Low effort + High impact = 20 pts (Quick wins)</li>
            <li><strong>Dependencies:</strong> Blocks others (+10 pts), Blocked by others (-5 pts)</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;