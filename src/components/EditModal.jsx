import TaskForm from './TaskForm';

export default function EditModal() {
    return (
        <dialog className="modal" open>
            <button type="button" className="close-button" aria-label="Close modal" >
                <svg width="20" height="20" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round">
                    <path d="M6 6L18 18M6 18L18 6" />
                </svg>
            </button>
            <h2>Edit Task</h2>
            <TaskForm />
        </dialog>
    );
}