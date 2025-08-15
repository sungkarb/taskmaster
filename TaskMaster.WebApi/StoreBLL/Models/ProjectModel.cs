using System.Text.Json.Serialization;
using TaskMaster.WebApi.StoreBLL.Models;

public class ProjectModel : BaseModel
{
    [JsonPropertyName("userId")]
    public int UserId { get; set; }

    [JsonPropertyName("projectStatusId")]
    public int ProjectStatusId { get; set; }

    [JsonPropertyName("projectName")]
    public string ProjectName { get; set; }

    public ProjectModel(int id, int userId, int projectStatusId, string projectName)
        : base(id)
    {
        this.UserId = userId;
        this.ProjectStatusId = projectStatusId;
        this.ProjectName = projectName;
    }
}