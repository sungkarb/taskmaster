using backend.Entities;

public class TaskEntity : BaseEntity
{
    public int UserId { get; set; }
    public int? ProjectId { get; set; }
    public string TaskTitle { get; set; }
    public string? TaskDescription { get; set; }
    public DateTime Deadline { get; set; }
    public bool Completed { get; set; }

    public TaskEntity(int id, int userId, int? projectId, string taskTitle, string? taskDescription, DateTime deadline, bool completed)
        : base(id)
    {
        this.UserId = userId;
        this.ProjectId = projectId;
        this.TaskTitle = taskTitle;
        this.TaskDescription = taskDescription;
        this.Deadline = deadline;
        this.Completed = completed;
    }
}