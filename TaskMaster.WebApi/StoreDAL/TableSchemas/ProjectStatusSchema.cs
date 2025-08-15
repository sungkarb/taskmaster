using backend.Entities;

public class ProjectStatusTableSchema : IProjectStatusTableSchema
{
    public string GetTableName()
    {
        return "project_status";
    }

    public IEnumerable<string> GetColumnNames()
    {
        return [
            "id",
            "status_name"
        ];
    }

    public string GetIdColumnnName()
    {
        return "id";
    }

    public IEnumerable<object?> GetEntityPropertiesOrder(BaseEntity entity)
    {
        ProjectStatusEntity projectStatusEntity = (ProjectStatusEntity)entity;
        return [
            projectStatusEntity.Id,
            projectStatusEntity.StatusName,
        ];
    }

    public BaseEntity ConstructEntityFromTableRow(IEnumerable<object?> tableRow)
    {
        Func<object?, string> getStrDefault = (str) => { return str == null || str == DBNull.Value ? string.Empty : (string)str; };
        Func<object?, int> getIntDefault = (val) => { return val == null || val == DBNull.Value ? 0 : Convert.ToInt32(val); };
        return new ProjectStatusEntity(
            getIntDefault(tableRow.ElementAt(0)),
            getStrDefault(tableRow.ElementAt(1))
        );
    }     
}