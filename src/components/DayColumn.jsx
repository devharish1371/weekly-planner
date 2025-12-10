import React from 'react';
import { GoalItem } from './GoalItem';
import { formatDayName, formatDayDate, isToday } from '../utils/dateUtils';

export function DayColumn({
    date,
    goals,
    onAddGoal,
    onToggleGoal,
    onEditGoal,
    onDeleteGoal
}) {
    const todayClass = isToday(date) ? 'day-column--today' : '';

    return (
        <div className={`day-column ${todayClass}`}>
            <div className="day-column__header">
                <div className="day-column__day-name">{formatDayName(date)}</div>
                <div className="day-column__date">{formatDayDate(date)}</div>
            </div>

            <div className="day-column__content">
                {goals.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state__icon">📝</div>
                        <p className="empty-state__text">No goals yet</p>
                    </div>
                ) : (
                    goals.map((goal) => (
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

            <button
                className="day-column__add-btn"
                onClick={onAddGoal}
            >
                + Add Goal
            </button>
        </div>
    );
}
