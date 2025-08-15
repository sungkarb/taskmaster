public interface ITaskTableSchema : ITableSchema
{
    /// <summary>
    /// Gets user id field. Necessary to fetch tasks for the user
    /// </summary>
    /// <returns></returns>
    public string GetUserIdField();

    /// <summary>
    /// Gets project id field. Necessary to get all tasks assigned to 
    /// specific project
    /// </summary>
    /// <returns></returns>
    public string GetProjectIdField();
}