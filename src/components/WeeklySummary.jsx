import React from 'react';
import { formatWeekRange, formatMonthDay } from '../utils/dateUtils';

export function WeeklySummary({ weekStart, goals, onClose, onCarryForward }) {
    // Calculate statistics
    const completedGoals = goals.filter((goal) => goal.completed);
    const pendingGoals = goals.filter((goal) => !goal.completed);
    const totalGoals = goals.length;
    const completionRate = totalGoals > 0
        ? Math.round((completedGoals.length / totalGoals) * 100)
        : 0;

    // Progress ring calculations
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (completionRate / 100) * circumference;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="summary" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <div className="summary__header" style={{ textAlign: 'left', marginBottom: 0 }}>
                        <h2 className="summary__title">📊 Weekly Summary</h2>
                        <p className="summary__week-range">{formatWeekRange(weekStart)}</p>
                    </div>
                    <button className="modal__close" onClick={onClose}>
                        ×
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="summary__stats">
                    <div className="stat-card">
                        <div className="stat-card__value stat-card__value--success">
                            {completedGoals.length}
                        </div>
                        <div className="stat-card__label">Completed</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card__value stat-card__value--warning">
                            {pendingGoals.length}
                        </div>
                        <div className="stat-card__label">Pending</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-card__value stat-card__value--primary">
                            {totalGoals}
                        </div>
                        <div className="stat-card__label">Total Goals</div>
                    </div>
                </div>

                {/* Progress Ring */}
                <div className="progress-ring">
                    <svg width="160" height="160" className="progress-ring__svg">
                        <defs>
                            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#6c5ce7' }} />
                                <stop offset="100%" style={{ stopColor: '#00cec9' }} />
                            </linearGradient>
                        </defs>
                        <circle
                            className="progress-ring__circle-bg"
                            cx="80"
                            cy="80"
                            r={radius}
                            strokeWidth="12"
                        />
                        <circle
                            className="progress-ring__circle"
                            cx="80"
                            cy="80"
                            r={radius}
                            strokeWidth="12"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                        />
                        <text
                            x="80"
                            y="80"
                            textAnchor="middle"
                            dominantBaseline="central"
                            className="progress-ring__text"
                            fill="white"
                            style={{ transform: 'rotate(90deg)', transformOrigin: 'center' }}
                        >
                            {completionRate}%
                        </text>
                    </svg>
                    <p className="progress-ring__label">Completion Rate</p>
                </div>

                {/* Completed Goals List */}
                {completedGoals.length > 0 && (
                    <div className="summary__section">
                        <h3 className="summary__section-title summary__section-title--completed">
                            ✅ Completed ({completedGoals.length})
                        </h3>
                        <ul className="summary__list">
                            {completedGoals.map((goal) => (
                                <li key={goal.id} className="summary__list-item">
                                    <span>{goal.text}</span>
                                    {goal.dateKey && (
                                        <span className="summary__list-item-date">
                                            {formatMonthDay(new Date(goal.dateKey))}
                                        </span>
                                    )}
                                    {goal.isWeekly && (
                                        <span className="summary__list-item-date">Weekly</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Pending Goals List */}
                {pendingGoals.length > 0 && (
                    <div className="summary__section">
                        <h3 className="summary__section-title summary__section-title--pending">
                            ⏳ Pending ({pendingGoals.length})
                        </h3>
                        <ul className="summary__list">
                            {pendingGoals.map((goal) => (
                                <li key={goal.id} className="summary__list-item">
                                    <span>{goal.text}</span>
                                    {goal.dateKey && (
                                        <span className="summary__list-item-date">
                                            {formatMonthDay(new Date(goal.dateKey))}
                                        </span>
                                    )}
                                    {goal.isWeekly && (
                                        <span className="summary__list-item-date">Weekly</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Actions */}
                <div className="form__actions" style={{ marginTop: 'var(--spacing-lg)' }}>
                    {pendingGoals.length > 0 && (
                        <button
                            className="btn btn--secondary"
                            onClick={() => onCarryForward(pendingGoals)}
                        >
                            📤 Carry Forward Pending Goals
                        </button>
                    )}
                    <button className="btn btn--primary" onClick={onClose}>
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}
