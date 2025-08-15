using backend.Entities;
using backend.Repositories.Interfaces;

public interface IProjectRepository : IRepository
{
    public Task<OperationResult<IEnumerable<BaseEntity>>> GetAllUserProjectsAsync(int userId);
}