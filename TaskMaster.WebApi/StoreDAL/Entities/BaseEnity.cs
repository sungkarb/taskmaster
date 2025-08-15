namespace backend.Entities;

/// <summary>
/// Base entity for all entity classes
/// </summary>
public abstract class BaseEntity
{
    public int Id { get; set; }

    protected BaseEntity(int id)
    {
        this.Id = id;
    }
}