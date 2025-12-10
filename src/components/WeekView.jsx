import React from 'react';
import { DayColumn } from './DayColumn';
import { getWeekDays, formatDateKey } from '../utils/dateUtils';

export function WeekView({
    weekStart,
    goals,
    onAddGoal,
    onToggleGoal,
    onEditGoal,
    onDeleteGoal
}) {
    const weekDays = getWeekDays(weekStart);

    return (
        <div className="week-view">
            {weekDays.map((date) => {
                const dateKey = formatDateKey(date);
                const dayGoals = goals.filter(
                    (goal) => goal.dateKey === dateKey && !goal.isWeekly
                );

                return (
                    <DayColumn
                        key={dateKey}
                        date={date}
                        goals={dayGoals}
                        onAddGoal={() => onAddGoal(dateKey)}
                        onToggleGoal={onToggleGoal}
                        onEditGoal={onEditGoal}
                        onDeleteGoal={onDeleteGoal}
                    />
                );
            })}
        </div>
    );
}
