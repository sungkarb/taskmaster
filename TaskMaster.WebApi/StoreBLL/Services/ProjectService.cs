using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services;

public class ProjectService : BaseService, IProjectService
{
    public ProjectService(IProjectRepository projectRepository, IProjectModelAdapter projectModelAdapter)
        : base(projectRepository, projectModelAdapter)
    {
    }

    public async Task<OperationResult<IEnumerable<BaseModel>>> GetAllUserProjectsAsync(int userId)
    {
        IProjectRepository projectRepository = (IProjectRepository)this.repository;
        var operationResult = await projectRepository.GetAllUserProjectsAsync(userId);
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
                DbIssue = operationResult.DbIssue
            };
        }
    }
}