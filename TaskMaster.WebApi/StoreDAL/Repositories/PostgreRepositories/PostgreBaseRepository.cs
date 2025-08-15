using Npgsql;
using backend.Entities;
using backend.Repositories.Interfaces;
using System.Threading.Tasks;
using System.Data.Common;
using Polly;
using System.Net.Sockets;

/// <summary>
/// Basic abstract class for all repositories that are based on PostgreSQL DBMS
/// </summary>
public abstract class PostgreBaseRepository
{
    protected string dbConnectionString;
    protected ITableSchema tableSchema;

    /// <summary>
    /// Initializes new instance of postgre repository
    /// </summary>
    /// <param name="dbConnection">DB connection to postgre sql database</param>
    /// <param name="tableSchema">Information about specific postgre sql table</param>
    protected PostgreBaseRepository(string dbConnectionString, ITableSchema tableSchema)
    {
        this.dbConnectionString = dbConnectionString;
        this.tableSchema = tableSchema;
    }

    /// <summary>
    /// Adds new entity to the table. Stores newly assigned id inside of
    /// provided entity
    /// </summary>
    /// <param name="entity"></param>
    /// <returns>operation result</returns>
    public OperationResult<bool> Add(BaseEntity entity)
    {
        return CrudOperationWrapper(entity, (dbConnection, entity) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructInsertCommand(entity), dbConnection);
            int newId = Convert.ToInt32(cmd.ExecuteScalar());
            entity.Id = newId;
            return new OperationResult<bool>
            {
                Success = newId > 0 ? true : false,
            };
        });
    }

    /// <summary>
    /// Adds new entity asynchronously to the table. Stores newly assigned id inside of
    /// provided entity
    /// </summary>
    /// <param name="entity"></param>
    /// <returns>operation result</returns>
    public async Task<OperationResult<bool>> AddAsync(BaseEntity entity)
    {
        return await CrudOperationAsyncWrapper(entity, async (dbConnection, entity) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructInsertCommand(entity), dbConnection);
            int newId = Convert.ToInt32(await cmd.ExecuteScalarAsync());
            entity.Id = newId;
            return new OperationResult<bool>
            {
                Success = newId > 0 ? true : false,
            };
        });
    }

    public OperationResult<bool> Remove(int id)
    {
        return CrudOperationWrapper(id, (dbConnection, id) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructRemoveCommand(id), dbConnection);
            int numRowsAffected = cmd.ExecuteNonQuery();

            return new OperationResult<bool>
            {
                Success = numRowsAffected == 1 ? true : false,
                ErrorMessage = null
            };
        });
    }

    public async Task<OperationResult<bool>> RemoveAsync(int id)
    {
        return await CrudOperationAsyncWrapper(id, async (dbConnection, id) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructRemoveCommand(id), dbConnection);
            int numRowsAffected = await cmd.ExecuteNonQueryAsync();

            return new OperationResult<bool>
            {
                Success = numRowsAffected == 1 ? true : false,
                ErrorMessage = null
            };
        });
    }

    public OperationResult<BaseEntity> GetById(int id)
    {
        return CrudOperationWrapper(id, (dbConnection, id) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetByIdCommand(id), dbConnection);
            NpgsqlDataReader reader = cmd.ExecuteReader();
            if (!reader.Read())
            {
                return new OperationResult<BaseEntity>
                {
                    Success = false,
                };
            }

            IEnumerable<object?> columnValues = [];
            foreach (var columnName in this.tableSchema.GetColumnNames())
            {
                columnValues = columnValues.Append(reader[columnName]);
            }
            BaseEntity entity = this.tableSchema.ConstructEntityFromTableRow(columnValues);
            return new OperationResult<BaseEntity>
            {
                Success = true,
                Data = entity
            };
        });
    }

    public async Task<OperationResult<BaseEntity>> GetByIdAsync(int id)
    {
        return await CrudOperationAsyncWrapper(id, async (dbConnection, id) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetByIdCommand(id), dbConnection);
            NpgsqlDataReader reader = await cmd.ExecuteReaderAsync();
            if (!await reader.ReadAsync())
            {
                return new OperationResult<BaseEntity>
                {
                    Success = false,
                };
            }

            IEnumerable<object?> columnValues = [];
            foreach (var columnName in this.tableSchema.GetColumnNames())
            {
                columnValues = columnValues.Append(reader[columnName]);
            }
            BaseEntity entity = this.tableSchema.ConstructEntityFromTableRow(columnValues);
            return new OperationResult<BaseEntity>
            {
                Success = true,
                Data = entity
            };
        });
    }

    public OperationResult<IEnumerable<BaseEntity>> GetAll()
    {
        return CrudOperationWrapper((dbConnection) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetAllCommand(), dbConnection);
            NpgsqlDataReader reader = cmd.ExecuteReader();

            IEnumerable<BaseEntity> entityList = [];
            while (reader.Read())
            {
                IEnumerable<object?> columnValues = [];
                foreach (var columnName in this.tableSchema.GetColumnNames())
                {
                    columnValues = columnValues.Append(reader[columnName]);
                }
                BaseEntity entity = this.tableSchema.ConstructEntityFromTableRow(columnValues);
                entityList = entityList.Append(entity);
            }

            return new OperationResult<IEnumerable<BaseEntity>>
            {
                Success = true,
                Data = entityList
            };
        });
    }

    public async Task<OperationResult<IEnumerable<BaseEntity>>> GetAllAsync()
    {
        return await CrudOperationAsyncWrapper(async (dbConnection) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructGetAllCommand(), dbConnection);
            NpgsqlDataReader reader = await cmd.ExecuteReaderAsync();

            IEnumerable<BaseEntity> entityList = [];
            while (await reader.ReadAsync())
            {
                IEnumerable<object?> columnValues = [];
                foreach (var columnName in this.tableSchema.GetColumnNames())
                {
                    columnValues = columnValues.Append(reader[columnName]);
                }
                BaseEntity entity = this.tableSchema.ConstructEntityFromTableRow(columnValues);
                entityList = entityList.Append(entity);
            }

            return new OperationResult<IEnumerable<BaseEntity>>
            {
                Success = true,
                Data = entityList
            };
        });
    }

    public OperationResult<bool> Update(BaseEntity entity)
    {
        return CrudOperationWrapper(entity, (dbConnection, entity) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructUpdateCommand(entity), dbConnection);
            int numRowsAffected = cmd.ExecuteNonQuery();
            return new OperationResult<bool>
            {
                Success = numRowsAffected == 1 ? true : false,
            };
        });
    }

    public async Task<OperationResult<bool>> UpdateAsync(BaseEntity entity)
    {
        return await CrudOperationAsyncWrapper(entity, async (dbConnection, entity) =>
        {
            using NpgsqlCommand cmd = new NpgsqlCommand(this.ConstructUpdateCommand(entity), dbConnection);
            int numRowsAffected = await cmd.ExecuteNonQueryAsync();
            return new OperationResult<bool>
            {
                Success = numRowsAffected == 1 ? true : false,
            };
        });
    }

    
    /// <summary>
    /// Helper function which wraps up code for opening connection if necessary and handling
    /// errors
    /// </summary>
    /// <typeparam name="R">Type of the argument be it entity or id</typeparam>
    /// <typeparam name="T">data type of operation result</typeparam>
    /// <param name="arg">Argument that is needed for delegate</param>
    /// <param name="operationDelegate">Delegate that performs ICRUD operation</param>
    /// <returns>Operation result</returns>
    protected OperationResult<T> CrudOperationWrapper<R, T>(R arg, Func<NpgsqlConnection,R, OperationResult<T>> operationDelegate)
    {
        using (var connection = new NpgsqlConnection(this.dbConnectionString))
        {
            try
            {
                connection.Open();
                return operationDelegate(connection, arg);
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                return new OperationResult<T>
                {
                    Success = false,
                    DbIssue = true,
                };
            }
        }
    }

    protected OperationResult<T> CrudOperationWrapper<T>(Func<NpgsqlConnection, OperationResult<T>> operationDelegate)
    {
        using (var connection = new NpgsqlConnection(this.dbConnectionString))
        {
            try
            {
                connection.Open();
                return operationDelegate(connection);
            }
            catch (Exception e)
            {
                Console.WriteLine(e);
                return new OperationResult<T>
                {
                    Success = false,
                    DbIssue = true,
                };
            }
        }
    }

    /// <summary>
    /// Helper function that performs async operation on the database
    /// errors
    /// </summary>
    /// <typeparam name="R">Type of the argument be it entity or id</typeparam>
    /// <typeparam name="T">data type of operation result</typeparam>
    /// <param name="arg">Argument that is needed for delegate</param>
    /// <param name="operationDelegate">Delegate that performs ICRUD operation</param>
    /// <returns>Operation result</returns>
    protected async Task<OperationResult<T>> CrudOperationAsyncWrapper<R, T>(R arg, Func<NpgsqlConnection, R, Task<OperationResult<T>>> operationDelegate)
    {
        var retryPolicy = Policy
            .Handle<NpgsqlException>()
            .Or<SocketException>()
            .WaitAndRetryAsync(
                3, // Number of retries
                retryAttempt => TimeSpan.FromSeconds(Math.Pow(2, retryAttempt)), // Exponential backoff
                (exception, timeSpan, retryCount, context) => {
                    Console.WriteLine($"Retry {retryCount} after {timeSpan.TotalSeconds}s due to: {exception.Message}");
                }
            );
            
        return await retryPolicy.ExecuteAsync(async () => {
            using (var connection = new NpgsqlConnection(this.dbConnectionString))
            {
                try
                {
                    // Set longer command timeout
                    await connection.OpenAsync();
                    return await operationDelegate(connection, arg);
                }
                catch (Exception e)
                {
                    Console.WriteLine($"Database error: {e.Message}");
                    return new OperationResult<T>
                    {
                        Success = false,
                        DbIssue = true,
                        ErrorMessage = e.Message
                    };
                }
            }
        });
    }

    protected async Task<OperationResult<T>> CrudOperationAsyncWrapper<T>(Func<NpgsqlConnection, Task<OperationResult<T>>> operationDelegate)
    {
        var retryPolicy = Policy
            .Handle<NpgsqlException>()
            .Or<SocketException>()
            .WaitAndRetryAsync(
                3, // Number of retries
                retryAttempt => TimeSpan.FromSeconds(Math.Pow(2, retryAttempt)), // Exponential backoff
                (exception, timeSpan, retryCount, context) => {
                    Console.WriteLine($"Retry {retryCount} after {timeSpan.TotalSeconds}s due to: {exception.Message}");
                }
            );
            
        return await retryPolicy.ExecuteAsync(async () => {
            using (var connection = new NpgsqlConnection(this.dbConnectionString))
            {
                try
                {
                    // Set longer command timeout
                    await connection.OpenAsync();
                    return await operationDelegate(connection);
                }
                catch (Exception e)
                {
                    Console.WriteLine($"Database error: {e.Message}");
                    return new OperationResult<T>
                    {
                        Success = false,
                        DbIssue = true,
                        ErrorMessage = e.Message
                    };
                }
            }
        });
    }

    /// <summary>
    /// Helper function that allows to construct insert statement based on the schema
    /// an inserted values
    /// </summary>
    /// <param name="entity">Contains all fields that are needed to be inserted into the table</param>
    /// <returns>Insert command</returns>
    protected string ConstructInsertCommand(BaseEntity entity)
    {
        string idColumnName = this.tableSchema.GetIdColumnnName();
        string tableName = this.tableSchema.GetTableName();

        // Skip first element which should always be an id
        IEnumerable<string> columnNames = this.tableSchema.GetColumnNames().Skip(1);
        IEnumerable<object?> values = this.tableSchema.GetEntityPropertiesOrder(entity).Skip(1);

        string cmd = "INSERT INTO "
                        + "\"" + tableName + "\""
                        + " "
                        + $"({string.Join(",", columnNames)})"
                        + " VALUES "
                        + $"({string.Join(",", values.Select((value) => value is null ? "NULL" : $"'{value}'"))})"
                        + " RETURNING "
                        + idColumnName;
        return cmd;
    }

    /// <summary>
    /// Helper function that constructs remove command based on schema
    /// </summary>
    /// <param name="id">id of the entity to remove</param>
    /// <returns>Remove command</returns>
    protected string ConstructRemoveCommand(int id)
    {
        string tableName = this.tableSchema.GetTableName();
        string idColumnName = this.tableSchema.GetIdColumnnName();

        string cmd = "DELETE FROM "
                        + "\"" + tableName + "\""
                        + " WHERE "
                        + idColumnName
                        + " = "
                        + id;

        return cmd;
    }

    /// <summary>
    /// Helper function that constructs get by id command based on schema
    /// </summary>
    /// <param name="id">Id of the object that m</param>
    /// <returns>Get command</returns>
    protected string ConstructGetByIdCommand(int id)
    {
        string tableName = this.tableSchema.GetTableName();
        string idColumnName = this.tableSchema.GetIdColumnnName();

        string cmd = "SELECT * FROM "
                        + "\"" + tableName + "\""
                        + " WHERE "
                        + idColumnName
                        + " = "
                        + id;

        return cmd;
    }

    /// <summary>
    /// Helper function to construct a command to get all
    /// entities out of the table
    /// </summary>
    /// <returns>Get all command</returns>
    protected string ConstructGetAllCommand()
    {
        string tableName = this.tableSchema.GetTableName();
        string cmd = "SELECT * FROM "
                        + "\"" + tableName + "\"";
        return cmd;
    }

    /// <summary>
    /// Helper function that constructs update command
    /// </summary>
    /// <param name="entity">Contains all fields we need to update</param>
    /// <returns>Update command</returns>
    protected string ConstructUpdateCommand(BaseEntity entity)
    {
        int id = entity.Id;
        string tableName = this.tableSchema.GetTableName();
        string idColumnName = this.tableSchema.GetIdColumnnName();

        // Produce column-value mappings 
        IEnumerable<string> keyMappings = this.tableSchema.GetColumnNames().Zip(
            this.tableSchema.GetEntityPropertiesOrder(entity),
            (columnName, columnValue) =>
            {
                return columnName
                        + " = "
                        + (columnValue is null ? "NULL" : $"'{columnValue}'");
            }
        );

        string cmd = "UPDATE "
                        + "\"" + tableName + "\""
                        + " SET "
                        + string.Join(",", keyMappings)
                        + " WHERE "
                        + idColumnName
                        + " = "
                        + id;

        return cmd;
    }

    protected static string ListElementAsTuple(IEnumerable<string?> elements)
    {
        string result = "("
                        + string.Join(",", elements.Select((element) => element is null ? "NULL" : $"'{element}'"))
                        + ")";

        return result;
    }
}