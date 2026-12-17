export default function TaskForm() {
    return (
        <form>
            <label htmlFor="taskName">Task Name:</label>
            <input id="taskName" name="title" type="text" placeholder="Task name" required/>

            <label htmlFor="taskDescription"> Task Description:</label>
            <textarea id="taskDescription" name="description" rows={6} placeholder="Add details..."/>

            <label htmlFor="priority">Priority:</label>
            <select id="priority" name="priority" defaultValue="medium">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <div>
                <button type="button" className="secondary">Cancel</button>
                <button type="submit" className="primary">Create Task</button>
            </div>
        </form>
    );
}