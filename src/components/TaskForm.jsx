export default function TaskForm({
    title = "",
    description = "",
    priority = "medium",
    buttonText = "Create Task"
}) {
    return (
        <form>
            <label htmlFor="taskName">Task Name:</label>
            <input id="taskName" name="title" type="text" placeholder="Task name" defaultValue={title} required/>

            <label htmlFor="taskDescription"> Task Description:</label>
            <textarea id="taskDescription" name="description" rows={6} placeholder="Add details..." defaultValue={description} />

            <label htmlFor="priority">Priority:</label>
            <select id="priority" name="priority" defaultValue={priority}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <div>
                <button type="button" className="secondary">Cancel</button>
                <button type="submit" className="primary">{buttonText}</button>
            </div>
        </form>
    );
}