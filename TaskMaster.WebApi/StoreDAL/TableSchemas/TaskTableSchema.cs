using backend.Entities;

public class TaskTableSchema : ITaskTableSchema
{
    public string GetTableName()
    {
        return "tasks";
    }

    public IEnumerable<string> GetColumnNames()
    {
        return [
            "id",
            "user_id",
            "project_id",
            "task_title",
            "task_description",
            "deadline",
            "completed"
        ];
    }

    public string GetIdColumnnName()
    {
        return "id";
    }

    public IEnumerable<object?> GetEntityPropertiesOrder(BaseEntity entity)
    {
        TaskEntity taskEntity = (TaskEntity)entity;
        return [
            taskEntity.Id,
            taskEntity.UserId,
            taskEntity.ProjectId,
            taskEntity.TaskTitle,
            taskEntity.TaskDescription,
            taskEntity.Deadline.ToString("yyyy-MM-dd"),
            taskEntity.Completed
        ];
    }

    public BaseEntity ConstructEntityFromTableRow(IEnumerable<object?> tableRow)
    {
        // Special functions which allow to convert from object to string
        Func<object?, string> getStrDefault = (str) => { return str == null || str == DBNull.Value ? string.Empty : (string)str; };
        Func<object?, string?> getNullDefault = (str) => { return str == null || str == DBNull.Value ? null : (string)str; };
        Func<object?, int?> getIntOrNull = (id) => { return id == null || id == DBNull.Value ? null : Convert.ToInt32(id); };
        Func<object?, bool> getBoolOrDefault = (boolean) => { return boolean == null || boolean == DBNull.Value ? false : Convert.ToBoolean(boolean); };
        Func<object?, int> getIntDefault = (val) => { return val == null || val == DBNull.Value ? 0 : Convert.ToInt32(val); };
        Func<object?, DateTime> getDateDefault = (val) => { return val == null || val == DBNull.Value ? new DateTime() : Convert.ToDateTime(val); };
        return new TaskEntity(
            getIntDefault(tableRow.ElementAt(0)),
            getIntDefault(tableRow.ElementAt(1)),
            getIntOrNull(tableRow.ElementAt(2)),
            getStrDefault(tableRow.ElementAt(3)),
            getNullDefault(tableRow.ElementAt(4)),
            getDateDefault(tableRow.ElementAt(5)),
            getBoolOrDefault(tableRow.ElementAt(6))
        );
    }

    public string GetUserIdField()
    {
        return "user_id";
    }

    public string GetProjectIdField()
    {
        return "project_id";
    }
}