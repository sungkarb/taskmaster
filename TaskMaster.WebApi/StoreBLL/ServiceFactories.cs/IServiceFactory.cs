using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

public interface IServiceFactory
{
    public IUserService CreateUserService();
    public IProjectStatusService CreateProjectStatusService();
    public IProjectService CreateProjectService();
    public ITaskService CreateTaskService();
}