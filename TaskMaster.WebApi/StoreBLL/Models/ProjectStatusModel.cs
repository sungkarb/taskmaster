using System.Text.Json.Serialization;
using TaskMaster.WebApi.StoreBLL.Models;

/// <summary>
/// Model representing status of the project
/// </summary>
public class ProjectStatusModel : BaseModel
{
    [JsonPropertyName("statusName")]
    public string StatusName { get; set; }

    public ProjectStatusModel(int id, string statusName)
        : base(id)
    {
        this.StatusName = statusName;
    }
}