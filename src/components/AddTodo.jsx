import { useState } from 'react';

const AddTodo = ({ onAdd }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim()) {
            setError('Please enter a title');
            return;
        }

        setLoading(true);

        try {
            await onAdd({ title: title.trim(), description: description.trim() });
            setTitle('');
            setDescription('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create todo');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-todo-card">
            <h3>Add New Todo</h3>
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit} className="add-todo-form">
                <div className="form-group">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="What needs to be done?"
                        maxLength={100}
                        disabled={loading}
                        className="input-title"
                    />
                </div>

                <div className="form-group">
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Add a description (optional)"
                        maxLength={500}
                        disabled={loading}
                        rows={3}
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Adding...' : '+ Add Todo'}
                </button>
            </form>
        </div>
    );
};

export default AddTodo;
