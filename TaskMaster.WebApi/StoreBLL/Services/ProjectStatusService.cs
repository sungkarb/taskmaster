using TaskMaster.WebApi.StoreBLL.Services;

public class ProjectStatusService : BaseService, IProjectStatusService
{
    public ProjectStatusService(IProjectStatusRepository projectStatusRepository, IProjectStatusModelAdapter adapter)
        : base(projectStatusRepository, adapter)
    {
    }
}