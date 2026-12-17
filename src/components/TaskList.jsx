import TaskCard from './TaskCard.jsx';

export default function TaskList() {
    return (
        <section className="task-list" aria-label="Tasks">
            <TaskCard priority="high" state="pending" />
            <TaskCard priority="medium" state="completed" />
            <TaskCard priority="low" state="completed" />
        </section>
    );
}