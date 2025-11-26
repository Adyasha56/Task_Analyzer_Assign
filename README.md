# 🎯 Smart Task Analyzer

An intelligent task management system that automatically scores and prioritizes tasks based on multiple factors including priority, deadlines, effort, impact, and dependencies.

## 🌟 Features

### Core Functionality
- ✅ **Smart Task Scoring Algorithm** - Multi-factor scoring system (0-100 points)
- 📊 **Automatic Prioritization** - Tasks automatically sorted by importance
- 💾 **Persistent Storage** - Tasks saved in localStorage
- 🎨 **Clean UI** - Simple and intuitive interface
- 📱 **Responsive Design** - Works on all devices
- 🔄 **Real-time Updates** - Instant task score recalculation

### Task Management
- Create tasks with multiple attributes
- Mark tasks as complete/incomplete
- Delete individual tasks
- Filter tasks (All/Active/Completed)
- Clear all tasks functionality

## Scoring Algorithm

The system evaluates tasks based on four key factors:

### 1. Priority Weight (0-40 points)
- **High Priority**: 40 points
- **Medium Priority**: 25 points
- **Low Priority**: 10 points

### 2. Deadline Urgency (0-30 points)
- **Overdue**: 30 points
- **Due Today/Tomorrow**: 28 points
- **Within 3 days**: 22 points
- **Within a week**: 15 points
- **Later**: 5 points

### 3. Effort vs Impact (0-20 points)
Based on effort-impact matrix:
- **Low Effort + High Impact** (Quick Wins): 20 points
- **Medium Effort + High Impact**: 18 points
- **Low Effort + Medium Impact**: 15 points
- **High Effort + High Impact**: 15 points
- **Medium Effort + Medium Impact**: 12 points
- And so on...

### 4. Dependencies (±10 points)
- **Blocks Other Tasks**: +10 points (higher priority)
- **Blocked by Others**: -5 points (lower priority)

**Maximum Possible Score**: 100 points

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Adyasha56/Task_Analyzer_Assign.git
cd Task_Analyzer_Assign
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 📁 Project Structure
```
smart-task-analyzer/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx          # Form to add new tasks
│   │   ├── TaskList.jsx          # List container with filters
│   │   ├── TaskItem.jsx          # Individual task card
│   │   └── StatsCard.jsx         # Statistics display
│   ├── hooks/
│   │   └── useTasks.js           # Custom hook for task management
│   ├── utils/
│   │   ├── taskScoring.js        # Core scoring algorithm
│   │   └── dateHelpers.js        # Date utility functions
│   ├── styles/
│   │   ├── index.css             # Global styles
│   │   └── App.css               # Component styles
│   ├── App.jsx                   # Main app component
│   └── main.jsx                  # Entry point
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 How It Works

1. **Add a Task**: Click "Add New Task" and fill in the details
   - Task title (required)
   - Priority level (low/medium/high)
   - Deadline (optional)
   - Effort required (low/medium/high)
   - Expected impact (low/medium/high)
   - Dependencies (blocks others / blocked by others)

2. **View Scores**: Each task automatically receives a score (0-100)
   - Higher scores = Higher priority
   - Tasks are sorted automatically

3. **Take Action**: 
   - Focus on high-scoring tasks first
   - Mark tasks complete when done
   - Use filters to view specific task sets

## Technical Details

### Built With
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling (no frameworks)
- **localStorage** - Data persistence

### Key Design Decisions

#### Algorithm Design (40%)
- Multi-factor weighted scoring system
- Dynamic score recalculation on task updates
- Intelligent date-based urgency calculation

#### Code Quality (30%)
- Clean component architecture
- Custom hooks for reusable logic
- Separation of concerns (utils, components, hooks)
- Proper error handling

#### Critical Thinking (20%)
- Edge case handling (empty states, invalid dates)
- Smart defaults for form values
- Confirmation dialogs for destructive actions
- localStorage error handling

## 🔧 Configuration

### Modifying the Scoring Algorithm

Edit `src/utils/taskScoring.js` to adjust weights:
```javascript
// Example: Increase priority weight
const priorityScores = {
  high: 50,    // Changed from 40
  medium: 30,  // Changed from 25
  low: 15      // Changed from 10
};
```

### Changing Storage Key

Edit `src/hooks/useTasks.js`:
```javascript
const STORAGE_KEY = 'your-custom-key';
```

## Statistics Dashboard

The app provides real-time statistics:
- **Total Tasks**: All tasks in the system
- **Active**: Incomplete tasks
- **Completed**: Finished tasks
- **High Priority**: Active tasks with score ≥ 70

## Customization

### Styling
All styles are in `src/styles/App.css`. Modify CSS variables or classes to match your brand.

### Color Scheme
- High Priority: Red (#e74c3c)
- Medium Priority: Yellow/Orange (#f39c12)
- Low Priority: Blue (#3498db)

## Known Issues & Limitations

- Tasks stored only in browser's localStorage (not synced across devices)
- No user authentication
- No task editing (must delete and recreate)
- No task categories/tags
- No recurring tasks

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Task editing functionality
- [ ] Task categories and tags
- [ ] Drag-and-drop task reordering
- [ ] Export tasks (CSV/JSON)
- [ ] Dark mode
- [ ] Mobile app (React Native)
- [ ] Collaborative features
- [ ] Task reminders/notifications

---

