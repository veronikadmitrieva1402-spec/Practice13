function TodoFilters({ filter, onFilterChange, activeCount, isDarkTheme }) {
    const filters = [
        { key: 'all', label: 'Все' },
        { key: 'active', label: 'Активные' },
        { key: 'completed', label: 'Выполненные' }
    ];

    const buttonStyle = (isActive) => ({
        margin: '0 5px',
        padding: '5px 10px',
        background: isActive ? '#007bff' : (isDarkTheme ? '#444' : '#f0f0f0'),
        color: isActive ? 'white' : (isDarkTheme ? '#fff' : '#333'),
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    });

    const containerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        paddingBottom: '10px',
        borderBottom: `2px solid ${isDarkTheme ? '#444' : '#eee'}`,
        color: isDarkTheme ? '#fff' : '#333'
    };

    return (
        <div style={containerStyle}>
            <span>Осталось задач: {activeCount}</span>
            <div>
                {filters.map(({ key, label }) => (
                    <button
                        key={key}
                        onClick={() => onFilterChange(key)}
                        style={buttonStyle(filter === key)}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default TodoFilters;