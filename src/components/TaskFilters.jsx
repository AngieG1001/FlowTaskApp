export default function TaskFilters() {
    return (
        <section className="task-filters">
            <div className="search-container">
                <input aria-label="Search tasks" type="text" placeholder="Search tasks..." className="search-input" />
                <button className="search-button" type="button" aria-label="Search button">
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"
                        fill="none" stroke="var(--primary-color)"
                        strokeWidth="2" strokeLinecap="round">
                        <circle cx="10.5" cy="10.5" r="7.5" />
                        <path d="M15.8 15.8 21 21" />
                    </svg>
                </button>
            </div>
            <button className="filter-button active">All</button>
            <button className="filter-button">Pending</button>
            <button className="filter-button">Completed</button>
        </section>
    );
}