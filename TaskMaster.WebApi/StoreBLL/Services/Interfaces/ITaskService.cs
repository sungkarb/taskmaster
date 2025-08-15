using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

public interface ITaskService : IService
{
    public Task<OperationResult<IEnumerable<BaseModel>>> GetAllUserTasksAsync(int userId);
    public Task<OperationResult<IEnumerable<BaseModel>>> GetProjectTasksAsync(int projectId);
}