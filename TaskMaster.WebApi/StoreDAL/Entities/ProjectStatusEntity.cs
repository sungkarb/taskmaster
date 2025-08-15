using backend.Entities;

public class ProjectStatusEntity : BaseEntity
{
    public string StatusName { get; set; }

    public ProjectStatusEntity(int id, string statusName)
        : base(id)
    {
        this.StatusName = statusName;
    }
}