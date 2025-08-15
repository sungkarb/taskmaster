public class NewTaskRequest
{
    public string TaskTitle { get; set; }
    public string? TaskDescription { get; set; }
    public int? ProjectId { get; set; }
    public string Deadline { get; set; }

    public NewTaskRequest(string taskTitle, string taskDescription, int? projectId, string deadline)
    {
        this.TaskTitle = taskTitle;
        this.TaskDescription = taskDescription;
        this.ProjectId = projectId;
        this.Deadline = deadline;
    }
}