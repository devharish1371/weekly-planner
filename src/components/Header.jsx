import React from 'react';
import { formatWeekRange } from '../utils/dateUtils';

export function Header({
    weekStart,
    onPreviousWeek,
    onNextWeek,
    onGoToToday,
    onShowSummary
}) {
    return (
        <header className="header">
            <h1 className="header__title">📋 Weekly Planner</h1>

            <nav className="header__nav">
                <button
                    className="btn btn--icon"
                    onClick={onPreviousWeek}
                    title="Previous Week"
                >
                    ←
                </button>

                <span className="header__week-display">
                    {formatWeekRange(weekStart)}
                </span>

                <button
                    className="btn btn--icon"
                    onClick={onNextWeek}
                    title="Next Week"
                >
                    →
                </button>

                <button
                    className="btn btn--secondary"
                    onClick={onGoToToday}
                >
                    Today
                </button>

                <button
                    className="btn btn--primary"
                    onClick={onShowSummary}
                >
                    📊 Weekly Summary
                </button>
            </nav>
        </header>
    );
}
