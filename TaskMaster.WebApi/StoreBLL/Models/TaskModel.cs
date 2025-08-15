using System.Text.Json.Serialization;
using TaskMaster.WebApi.StoreBLL.Models;

public class TaskModel : BaseModel
{
    [JsonPropertyName("userId")]
    public int UserId { get; set; }

    [JsonPropertyName("projectId")]
    public int? ProjectId { get; set; }

    [JsonPropertyName("taskTitle")]
    public string TaskTitle { get; set; }

    [JsonPropertyName("taskDescription")]
    public string? TaskDescription { get; set; }

    [JsonPropertyName("deadline")]
    public DateTime Deadline { get; set; }

    [JsonPropertyName("completed")]
    public bool Completed { get; set; }

    public TaskModel(int id, int userId, int? projectId, string taskTitle, string? taskDescription, DateTime deadline, bool completed)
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