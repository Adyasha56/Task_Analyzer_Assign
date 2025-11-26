export const getDaysUntilDeadline = (deadline) => {
  if (!deadline) return null;
  return Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
};

export const getDeadlineStatus = (deadline) => {
  if (!deadline) return null;
  
  const days = getDaysUntilDeadline(deadline);
  
  if (days < 0) return { text: 'Overdue', severity: 'critical' };
  if (days === 0) return { text: 'Due today', severity: 'critical' };
  if (days === 1) return { text: 'Due tomorrow', severity: 'high' };
  if (days <= 7) return { text: `${days} days left`, severity: 'medium' };
  
  return { text: `${days} days left`, severity: 'low' };
};

// date for display

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};