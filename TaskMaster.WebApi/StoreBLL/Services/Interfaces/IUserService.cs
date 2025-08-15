using TaskMaster.WebApi.StoreBLL.Models;

namespace TaskMaster.WebApi.StoreBLL.Services.Interfaces;

/// <summary>
/// User service with extra functionality to login and register user into
/// the system
/// </summary>
public interface IUserService : IService
{
    public Task<OperationResult<UserModel>> LoginUserAsync(string email, string password);
    public Task<OperationResult<UserModel>> RegisterUserAsync(string email, string password,
                                                                string firstName, string lastName);
}