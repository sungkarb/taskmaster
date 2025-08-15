using TaskMaster.WebApi.StoreBLL.Adapters.Interfaces;
using TaskMaster.WebApi.StoreBLL.Services;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

public class PostgreServiceFactory : IServiceFactory
{
    private readonly string dbConnection;

    public PostgreServiceFactory(string dbConnection)
    {
        this.dbConnection = dbConnection;
    }

    public IUserService CreateUserService()
    {
        IUserRepository userRepository = new PostgreUserRepository(dbConnection, new UserTableSchema());
        IUserModelAdapter userModelAdapter = new UserModelAdapter();
        return new UserService(userRepository, userModelAdapter);
    }

    public IProjectStatusService CreateProjectStatusService()
    {
        IProjectStatusRepository projectStatusRepository = new PostgreProjectStatusRepository(dbConnection, new ProjectStatusTableSchema());
        IProjectStatusModelAdapter projectStatusModelAdapter = new ProjectStatusModelAdapter();
        return new ProjectStatusService(projectStatusRepository, projectStatusModelAdapter);
    }

    public IProjectService CreateProjectService()
    {
        IProjectRepository projectRepository = new PostgreProjectRepository(dbConnection, new ProjectTableSchema());
        IProjectModelAdapter projectModelAdapter = new ProjectModelAdapter();
        return new ProjectService(projectRepository, projectModelAdapter);
    }

    public ITaskService CreateTaskService()
    {
        ITaskRepository taskRepository = new PostgreTaskRepository(dbConnection, new TaskTableSchema());
        ITaskModelAdapter taskModelAdapter = new TaskModelAdapter();
        return new TaskService(taskRepository, taskModelAdapter);
    }
}