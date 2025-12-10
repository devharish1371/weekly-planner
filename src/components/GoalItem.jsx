import React from 'react';

export function GoalItem({ goal, onToggle, onEdit, onDelete }) {
    const priorityClass = goal.priority ? `goal-item--${goal.priority}` : '';
    const completedClass = goal.completed ? 'goal-item--completed' : '';

    return (
        <div className={`goal-item ${priorityClass} ${completedClass}`}>
            <input
                type="checkbox"
                className="goal-item__checkbox"
                checked={goal.completed}
                onChange={() => onToggle(goal.id)}
            />

            <div className="goal-item__content">
                <p className="goal-item__text">{goal.text}</p>
            </div>

            <div className="goal-item__actions">
                <button
                    className="goal-item__action-btn"
                    onClick={() => onEdit(goal)}
                    title="Edit"
                >
                    ✏️
                </button>
                <button
                    className="goal-item__action-btn goal-item__action-btn--delete"
                    onClick={() => onDelete(goal.id)}
                    title="Delete"
                >
                    🗑️
                </button>
            </div>
        </div>
    );
}
