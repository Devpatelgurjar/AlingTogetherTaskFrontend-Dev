const FilterBar = ({ filter, onFilterChange }) => {
    const filters = ['all', 'pending', 'completed'];

    return (
        <div className="filter-bar">
            {filters.map((f) => (
                <button
                    key={f}
                    onClick={() => onFilterChange(f)}
                    className={`filter-btn ${filter === f ? 'active' : ''}`}
                >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
