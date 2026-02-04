import { useState } from 'react';

const TodoItem = ({ todo, onUpdate, onDelete, onToggle }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(todo.title);
    const [editDescription, setEditDescription] = useState(todo.description || '');

    const handleUpdate = async () => {
        if (!editTitle.trim()) return;

        await onUpdate(todo._id, {
            title: editTitle.trim(),
            description: editDescription.trim(),
        });
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditTitle(todo.title);
        setEditDescription(todo.description || '');
        setIsEditing(false);
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className={`todo-item ${todo.status === 'completed' ? 'completed' : ''}`}>
            <div className="todo-header">
                <input
                    type="checkbox"
                    checked={todo.status === 'completed'}
                    onChange={() => onToggle(todo._id, todo.status)}
                    className="todo-checkbox"
                />

                {isEditing ? (
                    <div className="edit-form">
                        <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="edit-input-title"
                            maxLength={100}
                            autoFocus
                        />
                        <textarea
                            value={editDescription}
                            onChange={(e) => setEditDescription(e.target.value)}
                            className="edit-input-description"
                            maxLength={500}
                            rows={2}
                            placeholder="Description (optional)"
                        />
                        <div className="edit-actions">
                            <button onClick={handleUpdate} className="btn btn-save">
                                Save
                            </button>
                            <button onClick={handleCancel} className="btn btn-cancel">
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="todo-content">
                        <h4 className="todo-title">{todo.title}</h4>
                        {todo.description && (
                            <p className="todo-description">{todo.description}</p>
                        )}
                        <span className="todo-date">{formatDate(todo.createdAt)}</span>
                    </div>
                )}
            </div>

            {!isEditing && (
                <div className="todo-actions">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="btn-icon"
                        title="Edit"
                    >
                        ✏️
                    </button>
                    <button
                        onClick={() => onDelete(todo._id)}
                        className="btn-icon btn-delete"
                        title="Delete"
                    >
                        🗑️
                    </button>
                </div>
            )}
        </div>
    );
};

export default TodoItem;
