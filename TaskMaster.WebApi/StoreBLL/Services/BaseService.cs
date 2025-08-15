using backend.Entities;
using backend.Repositories.Interfaces;
using TaskMaster.WebApi.StoreBLL.Adapters.Interfaces;
using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;
namespace TaskMaster.WebApi.StoreBLL.Services;

public abstract class BaseService : IService
{
    protected IRepository repository;
    protected IModelAdapter modelAdapter;

    protected BaseService(IRepository repository, IModelAdapter modelAdapter)
    {
        this.repository = repository;
        this.modelAdapter = modelAdapter;
    }

    /// <summary>
    /// Adds model to the database
    /// </summary>
    /// <param name="model"></param>
    /// <returns>operation result</returns>
    public OperationResult<bool> Add(BaseModel model)
    {
        BaseEntity entity = this.modelAdapter.ConvertToEntity(model);
        OperationResult<bool> result = this.repository.Add(entity);
        model.Id = entity.Id;
        return result;
    }

    /// <summary>
    /// Adds model asynchronously to the database
    /// </summary>
    /// <param name="model"></param>
    /// <returns>operation result</returns>
    public async Task<OperationResult<bool>> AddAsync(BaseModel model)
    {
        BaseEntity entity = this.modelAdapter.ConvertToEntity(model);
        OperationResult<bool> result = await this.repository.AddAsync(entity);
        model.Id = entity.Id;
        return result;
    }

    /// <summary>
    /// Removes model from the database
    /// </summary>
    /// <param name="id">id of the model to remove</param>
    /// <returns>operation result</returns>
    public OperationResult<bool> Remove(int id)
    {
        OperationResult<bool> result = this.repository.Remove(id);
        return result;
    }

    /// <summary>
    /// Removes model asynchronously from the database
    /// </summary>
    /// <param name="id">id of the model to remove</param>
    /// <returns>operation result</returns>
    public async Task<OperationResult<bool>> RemoveAsync(int id)
    {
        OperationResult<bool> result = await this.repository.RemoveAsync(id);
        return result;
    }

    /// <summary>
    /// Gets the model by its id from the database
    /// </summary>
    /// <param name="id">Id of the model</param>
    /// <returns>operation result</returns>
    public OperationResult<BaseModel> GetById(int id)
    {
        OperationResult<BaseEntity> repositoryResult = this.repository.GetById(id);
        BaseEntity? entity = repositoryResult.Data;
        if (entity is null)
        {
            return new OperationResult<BaseModel>
            {
                Success = false,
                DbIssue = repositoryResult.DbIssue
            };
        }
        else
        {
            return new OperationResult<BaseModel>
            {
                Success = true,
                Data = this.modelAdapter.ConvertToModel(entity)
            };
        }
    }

    /// <summary>
    /// Gets the model by its id asynchronously from the database
    /// </summary>
    /// <param name="id">Id of the model</param>
    /// <returns>operation result</returns>
    public async Task<OperationResult<BaseModel>> GetByIdAsync(int id)
    {
        OperationResult<BaseEntity> repositoryResult = await this.repository.GetByIdAsync(id);
        BaseEntity? entity = repositoryResult.Data;
        if (entity is null)
        {
            return new OperationResult<BaseModel>
            {
                Success = false,
                DbIssue = repositoryResult.DbIssue,
            };
        }
        else
        {
            return new OperationResult<BaseModel>
            {
                Success = true,
                Data = this.modelAdapter.ConvertToModel(entity)
            };
        }
    }

    /// <summary>
    /// Gets all models from the database
    /// </summary>
    /// <returns>operation result</returns>
    public OperationResult<IEnumerable<BaseModel>> GetAll()
    {
        OperationResult<IEnumerable<BaseEntity>> repositoryResult = this.repository.GetAll();
        IEnumerable<BaseEntity>? entities = repositoryResult.Data;
        if (entities is null)
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = false,
                DbIssue = repositoryResult.DbIssue,
            };
        }
        else
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = true,
                Data = from entity in entities
                       select this.modelAdapter.ConvertToModel(entity)
            };
        }
    }

    /// <summary>
    /// Gets all models from the database asynchronously
    /// </summary>
    /// <returns>operation result</returns>
    public async Task<OperationResult<IEnumerable<BaseModel>>> GetAllAsync()
    {
        OperationResult<IEnumerable<BaseEntity>> repositoryResult = await this.repository.GetAllAsync();
        IEnumerable<BaseEntity>? entities = repositoryResult.Data;
        if (entities is null)
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = false,
                DbIssue = repositoryResult.DbIssue,
            };
        }
        else
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = true,
                Data = from entity in entities
                       select this.modelAdapter.ConvertToModel(entity)
            };
        }
    }

    /// <summary>
    /// Updates the model in database
    /// </summary>
    /// <param name="model">Model to update</param>
    /// <returns>operation result</returns>
    public OperationResult<bool> Update(BaseModel model)
    {
        return this.repository.Update(this.modelAdapter.ConvertToEntity(model));
    }

    /// <summary>
    /// Updates the model in database asynchronously
    /// </summary>
    /// <param name="model">Model to update</param>
    /// <returns>operation result</returns>
    public async Task<OperationResult<bool>> UpdateAsync(BaseModel model)
    {
        return await this.repository.UpdateAsync(this.modelAdapter.ConvertToEntity(model));
    }
}