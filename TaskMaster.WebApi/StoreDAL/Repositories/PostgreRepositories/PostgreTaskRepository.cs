using System.Data.Common;
using backend.Entities;
using Npgsql;

public class PostgreTaskRepository : PostgreBaseRepository, ITaskRepository
{
    public PostgreTaskRepository(string dbConnection, ITaskTableSchema taskTableSchema)
        : base(dbConnection, taskTableSchema)
    {
    }

    public async Task<OperationResult<IEnumerable<BaseEntity>>> GetAllUserTasksAsync(int userId)
    {
        return await CrudOperationAsyncWrapper(userId, async (dbConnection, userId) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetAllUserTasksCommand(userId), dbConnection);
            var reader = await cmd.ExecuteReaderAsync();

            IEnumerable<BaseEntity> result = [];
            while (await reader.ReadAsync())
            {
                IEnumerable<object?> tableRowElements = from columnName in this.tableSchema.GetColumnNames()
                                                        select reader[columnName];
                result = result.Append(this.tableSchema.ConstructEntityFromTableRow(tableRowElements));
            }

            return new OperationResult<IEnumerable<BaseEntity>>
            {
                Success = true,
                Data = result
            };
        });
    }

    public async Task<OperationResult<IEnumerable<BaseEntity>>> GetProjectTasksAsync(int projectId)
    {
        return await CrudOperationAsyncWrapper(projectId, async (dbConnection, projectId) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetProjectTasksCommand(projectId), dbConnection);
            var reader = await cmd.ExecuteReaderAsync();

            IEnumerable<BaseEntity> result = [];
            while (await reader.ReadAsync())
            {
                IEnumerable<object?> tableRowElements = from columnName in this.tableSchema.GetColumnNames()
                                                        select reader[columnName];
                result = result.Append(this.tableSchema.ConstructEntityFromTableRow(tableRowElements));
            }

            return new OperationResult<IEnumerable<BaseEntity>>
            {
                Success = true,
                Data = result
            };
        });
    }

    private string ConstructGetAllUserTasksCommand(int userId)
    {
        ITaskTableSchema taskTableSchema = (ITaskTableSchema)this.tableSchema;
        string result = "SELECT * FROM "
                        + "\"" + this.tableSchema.GetTableName() + "\""
                        + " WHERE "
                        + taskTableSchema.GetUserIdField()
                        + " = "
                        + userId;
        return result;
    }

    private string ConstructGetProjectTasksCommand(int projectId)
    {
        ITaskTableSchema taskTableSchema = (ITaskTableSchema)this.tableSchema;
        string result = "SELECT * FROM "
                        + "\"" + this.tableSchema.GetTableName() + "\""
                        + " WHERE "
                        + taskTableSchema.GetProjectIdField()
                        + " = "
                        + projectId;
        return result;
    }
}