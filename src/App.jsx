import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { WeekView } from './components/WeekView';
import { WeeklyGoals } from './components/WeeklyGoals';
import { WeeklySummary } from './components/WeeklySummary';
import { GoalForm } from './components/GoalForm';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  getWeekStart,
  getPreviousWeek,
  getNextWeek,
  getWeekKey,
  getWeekDays,
  formatDateKey
} from './utils/dateUtils';
import './index.css';

function App() {
  // Current week state
  const [weekStart, setWeekStart] = useState(() => getWeekStart(new Date()));

  // All goals stored by week key
  const [allGoals, setAllGoals] = useLocalStorage('weeklyPlanner_goals', {});

  // Modal states
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [selectedDateKey, setSelectedDateKey] = useState(null);
  const [isWeeklyGoal, setIsWeeklyGoal] = useState(false);

  // Get current week key
  const currentWeekKey = useMemo(() => getWeekKey(weekStart), [weekStart]);

  // Get goals for current week
  const weekGoals = useMemo(() => {
    return allGoals[currentWeekKey] || [];
  }, [allGoals, currentWeekKey]);

  // Navigation handlers
  const handlePreviousWeek = () => {
    setWeekStart(getPreviousWeek(weekStart));
  };

  const handleNextWeek = () => {
    setWeekStart(getNextWeek(weekStart));
  };

  const handleGoToToday = () => {
    setWeekStart(getWeekStart(new Date()));
  };

  // Goal CRUD handlers
  const handleAddGoal = (dateKey) => {
    setSelectedDateKey(dateKey);
    setIsWeeklyGoal(false);
    setEditingGoal(null);
    setShowGoalForm(true);
  };

  const handleAddWeeklyGoal = () => {
    setSelectedDateKey(null);
    setIsWeeklyGoal(true);
    setEditingGoal(null);
    setShowGoalForm(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setSelectedDateKey(goal.dateKey);
    setIsWeeklyGoal(goal.isWeekly || false);
    setShowGoalForm(true);
  };

  const handleDeleteGoal = (goalId) => {
    setAllGoals((prev) => ({
      ...prev,
      [currentWeekKey]: (prev[currentWeekKey] || []).filter(
        (goal) => goal.id !== goalId
      ),
    }));
  };

  const handleToggleGoal = (goalId) => {
    setAllGoals((prev) => ({
      ...prev,
      [currentWeekKey]: (prev[currentWeekKey] || []).map((goal) =>
        goal.id === goalId ? { ...goal, completed: !goal.completed } : goal
      ),
    }));
  };

  const handleSubmitGoal = (goalData) => {
    setAllGoals((prev) => {
      const currentGoals = prev[currentWeekKey] || [];
      const existingIndex = currentGoals.findIndex((g) => g.id === goalData.id);

      if (existingIndex >= 0) {
        // Update existing goal
        const updatedGoals = [...currentGoals];
        updatedGoals[existingIndex] = goalData;
        return { ...prev, [currentWeekKey]: updatedGoals };
      } else {
        // Add new goal
        return { ...prev, [currentWeekKey]: [...currentGoals, goalData] };
      }
    });
  };

  const handleCloseForm = () => {
    setShowGoalForm(false);
    setEditingGoal(null);
    setSelectedDateKey(null);
    setIsWeeklyGoal(false);
  };

  // Carry forward pending goals to next week
  const handleCarryForward = (pendingGoals) => {
    const nextWeekStart = getNextWeek(weekStart);
    const nextWeekKey = getWeekKey(nextWeekStart);
    const nextWeekDays = getWeekDays(nextWeekStart);
    const firstDayKey = formatDateKey(nextWeekDays[0]);

    setAllGoals((prev) => {
      const existingNextWeekGoals = prev[nextWeekKey] || [];
      const newGoals = pendingGoals.map((goal) => ({
        ...goal,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        dateKey: goal.isWeekly ? null : firstDayKey,
        completed: false,
        createdAt: new Date().toISOString(),
        carriedFrom: currentWeekKey,
      }));

      return {
        ...prev,
        [nextWeekKey]: [...existingNextWeekGoals, ...newGoals],
      };
    });

    // Navigate to next week
    setWeekStart(nextWeekStart);
    setShowSummary(false);
  };

  return (
    <div className="app">
      <Header
        weekStart={weekStart}
        onPreviousWeek={handlePreviousWeek}
        onNextWeek={handleNextWeek}
        onGoToToday={handleGoToToday}
        onShowSummary={() => setShowSummary(true)}
      />

      <main className="main-content">
        <WeeklyGoals
          goals={weekGoals}
          onAddGoal={handleAddWeeklyGoal}
          onToggleGoal={handleToggleGoal}
          onEditGoal={handleEditGoal}
          onDeleteGoal={handleDeleteGoal}
        />

        <WeekView
          weekStart={weekStart}
          goals={weekGoals}
          onAddGoal={handleAddGoal}
          onToggleGoal={handleToggleGoal}
          onEditGoal={handleEditGoal}
          onDeleteGoal={handleDeleteGoal}
        />
      </main>

      {/* Goal Form Modal */}
      {showGoalForm && (
        <GoalForm
          onSubmit={handleSubmitGoal}
          onClose={handleCloseForm}
          initialData={editingGoal}
          dateKey={selectedDateKey}
          isWeekly={isWeeklyGoal}
        />
      )}

      {/* Weekly Summary Modal */}
      {showSummary && (
        <WeeklySummary
          weekStart={weekStart}
          goals={weekGoals}
          onClose={() => setShowSummary(false)}
          onCarryForward={handleCarryForward}
        />
      )}
    </div>
  );
}

export default App;
