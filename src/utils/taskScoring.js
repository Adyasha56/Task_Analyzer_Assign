export const calculateTaskScore = (task) => {
  let score = 0;

  // Priority Weight (0-40 points)
  const priorityScores = {
    high: 40,
    medium: 25,
    low: 10
  };
  score += priorityScores[task.priority] || 0;

  // Urgency/Deadline Weight (0-30 points)
  if (task.deadline) {
    const daysUntilDeadline = Math.ceil(
      (new Date(task.deadline) - new Date()) / (1000 * 60 * 60 * 24)
    );
    
    if (daysUntilDeadline < 0) score += 30; // Overdue
    else if (daysUntilDeadline <= 1) score += 28;
    else if (daysUntilDeadline <= 3) score += 22;
    else if (daysUntilDeadline <= 7) score += 15;
    else score += 5;
  }

  // Effort vs Impact (0-20 points)
  // Quick wins (low effort, high impact) get highest score
  const effortImpactMatrix = {
    'high-low': 5,
    'high-medium': 10,
    'high-high': 15,
    'medium-low': 8,
    'medium-medium': 12,
    'medium-high': 18,
    'low-low': 10,
    'low-medium': 15,
    'low-high': 20
  };
  const key = `${task.effort}-${task.impact}`;
  score += effortImpactMatrix[key] || 0;

  // Dependencies (0-10 points bonus/penalty)
  if (task.blocksOthers) score += 10;
  if (task.blockedBy) score -= 5;

  return Math.max(0, Math.min(100, score)); // Clamp between 0-100
};

/**
 * Sort tasks by score in descending order
 */
export const sortTasksByScore = (tasks) => {
  return [...tasks].sort((a, b) => {
    const scoreA = calculateTaskScore(a);
    const scoreB = calculateTaskScore(b);
    return scoreB - scoreA;
  });
};