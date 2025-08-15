using backend.Entities;

public class ProjectEntity : BaseEntity
{
    public int UserId { get; set; }
    public int ProjectStatusId { get; set; }
    public string ProjectName { get; set; }

    public ProjectEntity(int id, int userId, int projectStatusId, string ProjectName)
        : base(id)
    {
        this.UserId = userId;
        this.ProjectStatusId = projectStatusId;
        this.ProjectName = ProjectName;
    }
}