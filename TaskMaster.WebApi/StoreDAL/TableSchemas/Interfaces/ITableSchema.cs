using backend.Entities;


/// <summary>
/// Basic interface to hold information about the table and the mapping
/// between core entities and table columns.
/// </summary>
public interface ITableSchema
{
    /// <summary>
    /// Returns table name
    /// </summary>
    /// <returns></returns>
    public string GetTableName();

    /// <summary>
    /// Gets column names of the table
    /// </summary>
    /// <returns>column names</returns>
    public IEnumerable<string> GetColumnNames();

    /// <summary>
    /// Gets id column name of this table
    /// </summary>
    /// <returns>id column name</returns>
    public string GetIdColumnnName();

    /// <summary>
    /// Gets property names of the entity in valid order of insertion to the 
    /// table
    /// </summary>
    /// <returns></returns>
    public IEnumerable<object?> GetEntityPropertiesOrder(BaseEntity entity);

    /// <summary>
    /// Constructs entity from a single row of the table
    /// </summary>
    /// <param name="tableRow">Collection of string values for each column of a single row</param>
    /// <returns>Entity representing this row</returns>
    public BaseEntity ConstructEntityFromTableRow(IEnumerable<object?> tableRow);
}