import React, { useState, useEffect } from 'react';

export function GoalForm({ onSubmit, onClose, initialData, dateKey, isWeekly }) {
    const [text, setText] = useState(initialData?.text || '');
    const [priority, setPriority] = useState(initialData?.priority || 'medium');

    useEffect(() => {
        if (initialData) {
            setText(initialData.text);
            setPriority(initialData.priority || 'medium');
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        onSubmit({
            id: initialData?.id || Date.now().toString(),
            text: text.trim(),
            priority,
            completed: initialData?.completed || false,
            dateKey: isWeekly ? null : dateKey,
            isWeekly: isWeekly || false,
            createdAt: initialData?.createdAt || new Date().toISOString(),
        });

        setText('');
        setPriority('medium');
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <h2 className="modal__title">
                        {initialData ? 'Edit Goal' : 'Add New Goal'}
                    </h2>
                    <button className="modal__close" onClick={onClose}>
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form__group">
                        <label className="form__label" htmlFor="goalText">
                            What do you want to achieve?
                        </label>
                        <textarea
                            id="goalText"
                            className="form__textarea"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Enter your goal..."
                            autoFocus
                        />
                    </div>

                    <div className="form__group">
                        <label className="form__label">Priority</label>
                        <div className="priority-selector">
                            {['high', 'medium', 'low'].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    className={`priority-option priority-option--${p} ${priority === p ? 'active' : ''
                                        }`}
                                    onClick={() => setPriority(p)}
                                >
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form__actions">
                        <button type="button" className="btn btn--secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn--primary">
                            {initialData ? 'Save Changes' : 'Add Goal'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
