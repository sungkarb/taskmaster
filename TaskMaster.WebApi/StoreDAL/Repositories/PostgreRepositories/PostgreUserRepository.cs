using System.Data.Common;
using System.Threading.Tasks;
using backend.Entities;
using Npgsql;

/// <summary>
/// Class that performs CRUD operations to the user table
/// </summary>
public class PostgreUserRepository : PostgreBaseRepository, IUserRepository
{
    public PostgreUserRepository(string dbConnectionString, IUserTableSchema userTableSchema)
        : base(dbConnectionString, userTableSchema)
    {
    }

}