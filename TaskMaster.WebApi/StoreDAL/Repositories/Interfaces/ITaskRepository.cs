using backend.Entities;
using backend.Repositories.Interfaces;

public interface ITaskRepository : IRepository
{
    public Task<OperationResult<IEnumerable<BaseEntity>>> GetAllUserTasksAsync(int userId);
    public Task<OperationResult<IEnumerable<BaseEntity>>> GetProjectTasksAsync(int projectId);
}