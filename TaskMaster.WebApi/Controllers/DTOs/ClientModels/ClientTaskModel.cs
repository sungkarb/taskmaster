using System.Text.Json.Serialization;

public class ClientTaskModel
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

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

    public ClientTaskModel(int id, int? projectId, string taskTitle, string? taskDescription, DateTime deadline, bool completed)
    {
        this.Id = id;
        this.ProjectId = projectId;
        this.TaskTitle = taskTitle;
        this.TaskDescription = taskDescription;
        this.Deadline = deadline;
        this.Completed = completed;
    }
}