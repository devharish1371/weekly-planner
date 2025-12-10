import React from 'react';
import { GoalItem } from './GoalItem';

export function WeeklyGoals({
    goals,
    onAddGoal,
    onToggleGoal,
    onEditGoal,
    onDeleteGoal
}) {
    const weeklyGoals = goals.filter((goal) => goal.isWeekly);

    return (
        <aside className="weekly-goals">
            <div className="weekly-goals__header">
                <h2 className="weekly-goals__title">🎯 Weekly Goals</h2>
                <button
                    className="btn btn--icon"
                    onClick={onAddGoal}
                    title="Add Weekly Goal"
                >
                    +
                </button>
            </div>

            <div className="weekly-goals__list">
                {weeklyGoals.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state__icon">🎯</div>
                        <p className="empty-state__text">
                            Set your weekly objectives here
                        </p>
                    </div>
                ) : (
                    weeklyGoals.map((goal) => (
                        <GoalItem
                            key={goal.id}
                            goal={goal}
                            onToggle={onToggleGoal}
                            onEdit={onEditGoal}
                            onDelete={onDeleteGoal}
                        />
                    ))
                )}
            </div>
        </aside>
    );
}
