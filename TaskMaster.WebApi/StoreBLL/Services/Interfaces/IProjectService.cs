using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

public interface IProjectService : IService
{
    public Task<OperationResult<IEnumerable<BaseModel>>> GetAllUserProjectsAsync(int userId);
}