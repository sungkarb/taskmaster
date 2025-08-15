/// <summary>
/// Class that represents result of the operation
/// </summary>
/// <typeparam name="T">type of the data</typeparam>
public class OperationResult<T>
{
    public bool Success { get; set; }
    public bool DbIssue { get; set; } = false;
    public string? ErrorMessage { get; set; }
    public T? Data { get; set; }
}