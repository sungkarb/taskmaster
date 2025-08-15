using backend.Entities;
using Npgsql;

public class PostgreProjectRepository : PostgreBaseRepository, IProjectRepository
{
    public PostgreProjectRepository(string dbConnection, IProjectTableSchema projectTableSchema)
        : base(dbConnection, projectTableSchema)
    {
    }

    public async Task<OperationResult<IEnumerable<BaseEntity>>> GetAllUserProjectsAsync(int userId)
    {
        return await this.CrudOperationAsyncWrapper(userId, async (dbConnection, userId) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetAllUserProjectsCommand(userId), dbConnection);
            NpgsqlDataReader reader = await cmd.ExecuteReaderAsync();

            IEnumerable<BaseEntity> result = [];
            while (await reader.ReadAsync())
            {
                IEnumerable<object?> rowValues = from columnName in this.tableSchema.GetColumnNames()
                                                 select reader[columnName];
                result = result.Append(this.tableSchema.ConstructEntityFromTableRow(rowValues));
            }

            return new OperationResult<IEnumerable<BaseEntity>>
            {
                Success = true,
                Data = result
            };
        });
    }

    private string ConstructGetAllUserProjectsCommand(int userId)
    {
        IProjectTableSchema projectTableSchema = (IProjectTableSchema)this.tableSchema;
        string cmd = "SELECT * FROM "
                        + "\"" + projectTableSchema.GetTableName() + "\""
                        + " WHERE "
                        + projectTableSchema.GetUserIdFieldName()
                        + " = "
                        + userId;
        return cmd;
    }
}