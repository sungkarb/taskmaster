using TaskMaster.WebApi.StoreBLL.Adapters.Interfaces;
using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

namespace TaskMaster.WebApi.StoreBLL.Services;

/// <summary>
/// Provides functionality to manage users
/// </summary>
public class UserService : BaseService, IUserService
{
    public UserService(IUserRepository userRepository, IUserModelAdapter modelAdapter)
        : base(userRepository, modelAdapter)
    {
    }

    /// <summary>
    /// Asynchronous function to login user into the system
    /// </summary>
    /// <param name="email">user input email</param>
    /// <param name="password">user input password</param>
    /// <returns></returns>
    public async Task<OperationResult<UserModel>> LoginUserAsync(string email, string password)
    {
        // Search entire repository for correct user pairing
        var operationResult = await this.GetAllAsync();
        IEnumerable<UserModel>? users = operationResult.Data?
                                            .ToArray()
                                            .Select((model) => { return (UserModel)model; });
        if (users is null)
        {
            return new OperationResult<UserModel>
            {
                Success = false,
                DbIssue = operationResult.DbIssue,
                ErrorMessage = "Fetching all users failed"
            };
        }

        foreach (UserModel user in users)
            {
                if (user.Email == email && user.Password == password)
                {
                    return new OperationResult<UserModel>
                    {
                        Success = true,
                        Data = user,
                    };
                }
            }

        return new OperationResult<UserModel>
        {
            Success = false,
            ErrorMessage = $"No user with email '{email}' and password '{password}'"
        };
    }

    /// <summary>
    /// Creates new user in a system and creates a new row with user image information
    /// </summary>
    /// <param name="email">user email</param>
    /// <param name="password">user password</param>
    /// <param name="firstName">user first name</param>
    /// <param name="lastName">user last name</param>
    /// <param name="userImageService">service to retrieve, create, and update user profile image</param>
    /// <returns></returns>
    public async Task<OperationResult<UserModel>> RegisterUserAsync(string email, string password, string firstName, string lastName)
    {
        var operationResult = await this.GetAllAsync();
        IEnumerable<UserModel>? users = operationResult.Data?
                                            .Select((model) => { return (UserModel)model; })
                                            .ToList();
        if (users is null)
        {
            return new OperationResult<UserModel>
            {
                Success = false,
                DbIssue = operationResult.DbIssue,
                ErrorMessage = "Fetching all users failed"
            };
        }

        // Check that there is no user with the same email
        foreach (UserModel user in users)
        {
            if (user.Email == email)
            {
                return new OperationResult<UserModel>
                {
                    Success = false,
                    ErrorMessage = $"User with email '{email}' already exists"
                };
            }
        }

        // Create new user in the system
        UserModel newUser = new UserModel(0, email, password, firstName, lastName, null, null);
        var addOperationResult = await this.AddAsync(newUser);
        return new OperationResult<UserModel>
        {
            Success = addOperationResult.Success,
            Data = addOperationResult.Success ? newUser : null,
            DbIssue = addOperationResult.DbIssue,
            ErrorMessage = addOperationResult.ErrorMessage
        };
    }
}