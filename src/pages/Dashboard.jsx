import { useState, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import AddTodo from '../components/AddTodo';
import FilterBar from '../components/FilterBar';
import TodoStats from '../components/TodoStats';
import TodoList from '../components/TodoList';

const Dashboard = () => {
    const [todos, setTodos] = useState([]);
    const [filteredTodos, setFilteredTodos] = useState([]);
    const [filter, setFilter] = useState('all');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTodos();
    }, []);

    useEffect(() => {
        filterTodos();
    }, [todos, filter]);

    const fetchTodos = async () => {
        try {
            const response = await api.get('/todos');
            setTodos(response.data);
        } catch (error) {
            console.error('Error fetching todos:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterTodos = () => {
        if (filter === 'all') {
            setFilteredTodos(todos);
        } else {
            setFilteredTodos(todos.filter((todo) => todo.status === filter));
        }
    };

    const handleAddTodo = async (todoData) => {
        const response = await api.post('/todos', todoData);
        setTodos([response.data, ...todos]);
    };

    const handleUpdateTodo = async (id, updates) => {
        const response = await api.put(`/todos/${id}`, updates);
        setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
    };

    const handleDeleteTodo = async (id) => {
        if (window.confirm('Are you sure you want to delete this todo?')) {
            await api.delete(`/todos/${id}`);
            setTodos(todos.filter((todo) => todo._id !== id));
        }
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'pending' ? 'completed' : 'pending';
        const response = await api.put(`/todos/${id}`, { status: newStatus });
        setTodos(todos.map((todo) => (todo._id === id ? response.data : todo)));
    };

    return (
        <>
            <Navbar />
            <div className="dashboard">
                <div className="container">
                    <div className="dashboard-header">
                        <h2>My Todos</h2>
                        <TodoStats todos={todos} />
                    </div>

                    <AddTodo onAdd={handleAddTodo} />

                    <FilterBar filter={filter} onFilterChange={setFilter} />

                    <TodoList
                        todos={filteredTodos}
                        loading={loading}
                        onUpdate={handleUpdateTodo}
                        onDelete={handleDeleteTodo}
                        onToggle={handleToggleStatus}
                    />
                </div>
            </div>
        </>
    );
};

export default Dashboard;
