public class NewProjectRequest
{
    public string ProjectName { get; set; }
    public int ProjectStatusId { get; set; }

    public NewProjectRequest(string projectName, int projectStatusId)
    {
        this.ProjectName = projectName;
        this.ProjectStatusId = projectStatusId;
    }
}