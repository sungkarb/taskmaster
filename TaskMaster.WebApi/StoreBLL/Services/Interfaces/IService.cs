using TaskMaster.WebApi.StoreBLL.Models;

namespace TaskMaster.WebApi.StoreBLL.Services.Interfaces;

/// <summary>
/// Interface for basic service handling
/// </summary>
public interface IService
{
    public OperationResult<bool> Add(BaseModel model);
    public Task<OperationResult<bool>> AddAsync(BaseModel model);

    public OperationResult<bool> Remove(int id);
    public Task<OperationResult<bool>> RemoveAsync(int id);

    public OperationResult<BaseModel> GetById(int id);
    public Task<OperationResult<BaseModel>> GetByIdAsync(int id);

    public OperationResult<IEnumerable<BaseModel>> GetAll();
    public Task<OperationResult<IEnumerable<BaseModel>>> GetAllAsync();

    public OperationResult<bool> Update(BaseModel model);
    public Task<OperationResult<bool>> UpdateAsync(BaseModel model);
}