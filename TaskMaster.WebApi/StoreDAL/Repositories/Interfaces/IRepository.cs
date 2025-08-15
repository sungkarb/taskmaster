namespace backend.Repositories.Interfaces;
using backend.Entities;

/// <summary>
/// Represents base interface that repositories should implement.
/// Exposes sync and async methods to add, remove, get, and update entities
/// </summary>
public interface IRepository
{
    // Return new id of the entity if operation was successful and false otherwise
    public OperationResult<bool> Add(BaseEntity entity);
    public Task<OperationResult<bool>> AddAsync(BaseEntity entity);

    public OperationResult<bool> Remove(int id);
    public Task<OperationResult<bool>> RemoveAsync(int id);

    public OperationResult<BaseEntity> GetById(int id);
    public Task<OperationResult<BaseEntity>> GetByIdAsync(int id);

    public OperationResult<IEnumerable<BaseEntity>> GetAll();
    public Task<OperationResult<IEnumerable<BaseEntity>>> GetAllAsync();

    public OperationResult<bool> Update(BaseEntity entity);
    public Task<OperationResult<bool>> UpdateAsync(BaseEntity entity);
}