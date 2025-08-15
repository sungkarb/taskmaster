using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services;

public class TaskService : BaseService, ITaskService
{
    public TaskService(ITaskRepository taskRepository, ITaskModelAdapter taskModelAdapter)
        : base(taskRepository, taskModelAdapter)
    {
    }

    public async Task<OperationResult<IEnumerable<BaseModel>>> GetAllUserTasksAsync(int userId)
    {
        ITaskRepository taskRepository = (ITaskRepository)this.repository;
        var operationResult = await taskRepository.GetAllUserTasksAsync(userId);
        if (operationResult.Success)
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = true,
                Data = operationResult.Data?.Select((entity) => this.modelAdapter.ConvertToModel(entity))
            };
        }
        else
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = false,
                DbIssue = operationResult.DbIssue,
            };
        }
    }

    public async Task<OperationResult<IEnumerable<BaseModel>>> GetProjectTasksAsync(int projectId)
    {
        ITaskRepository taskRepository = (ITaskRepository)this.repository;
        var operationResult = await taskRepository.GetProjectTasksAsync(projectId);
        if (operationResult.Success)
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = true,
                Data = operationResult.Data?.Select((entity) => this.modelAdapter.ConvertToModel(entity))
            };
        }
        else
        {
            return new OperationResult<IEnumerable<BaseModel>>
            {
                Success = false,
                DbIssue = operationResult.DbIssue,
            };
        }
    }
}