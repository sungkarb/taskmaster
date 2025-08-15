using System.Text.Json.Serialization;

public class ClientProjectModel
{
    [JsonPropertyName("id")]
    public int Id { get; set; }

    [JsonPropertyName("projectStatusId")]
    public int ProjectStatusId { get; set; }
    
    [JsonPropertyName("projectName")]
    public string ProjectName { get; set; }

    public ClientProjectModel(int id, int projectStatusId, string projectName)
    {
        this.Id = id;
        this.ProjectStatusId = projectStatusId;
        this.ProjectName = projectName;
    }
}