public class PostgreProjectStatusRepository : PostgreBaseRepository, IProjectStatusRepository
{
    public PostgreProjectStatusRepository(string dbConnectionString, IProjectStatusTableSchema projectStatusTableSchema)
        : base(dbConnectionString, projectStatusTableSchema)
    {
    }
}