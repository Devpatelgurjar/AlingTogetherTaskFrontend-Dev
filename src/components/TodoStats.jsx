const TodoStats = ({ todos }) => {
    const total = todos.length;
    const pending = todos.filter((todo) => todo.status === 'pending').length;
    const completed = todos.filter((todo) => todo.status === 'completed').length;

    return (
        <div className="todo-stats">
            <div className="stat-item">
                <div className="stat-value">{total}</div>
                <div className="stat-label">Total</div>
            </div>
            <div className="stat-item">
                <div className="stat-value pending">{pending}</div>
                <div className="stat-label">Pending</div>
            </div>
            <div className="stat-item">
                <div className="stat-value completed">{completed}</div>
                <div className="stat-label">Completed</div>
            </div>
        </div>
    );
};

export default TodoStats;
