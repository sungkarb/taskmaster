using backend.Entities;

public class ProjectTableSchema : IProjectTableSchema
{
    public string GetTableName()
    {
        return "projects";
    }

    public IEnumerable<string> GetColumnNames()
    {
        return [
            "id",
            "user_id",
            "project_status_id",
            "project_name"
        ];
    }

    public string GetIdColumnnName()
    {
        return "id";
    }

    public IEnumerable<object?> GetEntityPropertiesOrder(BaseEntity entity)
    {
        ProjectEntity projectEntity = (ProjectEntity)entity;
        return [
            projectEntity.Id,
            projectEntity.UserId,
            projectEntity.ProjectStatusId,
            projectEntity.ProjectName
        ];
    }

    public BaseEntity ConstructEntityFromTableRow(IEnumerable<object?> tableRow)
    {
        Func<object?, string> getStrDefault = (str) => { return str == null || str == DBNull.Value ? string.Empty : (string)str; };
        Func<object?, int> getIntDefault = (val) => { return val == null || val == DBNull.Value ? 0 : Convert.ToInt32(val); };
        return new ProjectEntity(
            getIntDefault(tableRow.ElementAt(0)),
            getIntDefault(tableRow.ElementAt(1)),
            getIntDefault(tableRow.ElementAt(2)),
            getStrDefault(tableRow.ElementAt(3))
        );
    }

    public string GetUserIdFieldName()
    {
        return "user_id";
    }
}