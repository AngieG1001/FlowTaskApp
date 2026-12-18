
export default function TaskCard({ priority = "low", state = "pending" }) {

    return (
       <div className="task-card">
            <input  type="checkbox" className="task-checkbox" aria-label="Mark task as completed" defaultChecked={state === "completed"} />
            <div className="task-info">
                <h2>Update the onboarding guide</h2>
                <p>Add screenshots showing how to create a task and set its priority.</p>
                <div className={`priority ${priority}`}>
                    {priority.charAt(0).toUpperCase() + priority.slice(1)} Priority
                </div>
            </div>
            <div>
                <div>
                    <button className="edit-button" aria-label="Edit task">
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 21l1-5L16.5 3.5a2.83 2.83 0 0 1 4 4L8 20zM14 6l4 4"/>
                        </svg>
                    </button>
                    <button className="delete-button" aria-label="Delete task">
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
                        </svg>
                    </button>
                </div>
                <div className={`state ${state}`}>{state}</div>
            </div>
        </div>
    );
}
