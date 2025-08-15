using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;
namespace TaskMaster.WebApi.Controllers;

[ApiController]
[Route("api/[controller]s")]
public class UserController : ControllerBase
{
    private readonly ILogger<UserController> logger;
    private readonly IUserService userService;
    private readonly IJwtKeyProvider jwtKeyProvider;

    public UserController(ILogger<UserController> logger, IUserService userService, IJwtKeyProvider jwtKeyProvider)
    {
        this.logger = logger;
        this.userService = userService;
        this.jwtKeyProvider = jwtKeyProvider;
    }

    /// <summary>
    /// Logins user into the system and creates a validation token
    /// </summary>
    /// <param name="loginRequest">login request consisting of email and password</param>
    /// <returns>authentification token on success and failure status on failure</returns>
    [HttpPost("login", Name = "LoginUser")]
    public async Task<ActionResult> LoginUser([FromBody] LoginRequest loginRequest)
    {
        string email = loginRequest.Email;
        string password = loginRequest.Password;
        var operationResult = await this.userService.LoginUserAsync(email, password);
        if (!operationResult.Success || operationResult.Data == null)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    NotFound();
        }

        string token = this.GenerateJwtToken(operationResult.Data.Id);
        return Ok(new { token });
    }

    /// <summary>
    /// Registers new user into the system
    /// </summary>
    /// <param name="registerRequest">register request from client side</param>
    /// <returns>Ok status on success and failure status on failure</returns>
    [HttpPost("register", Name = "RegisterUser")]
    public async Task<ActionResult> RegisterUser([FromBody] RegisterRequest registerRequest)
    {
        string email = registerRequest.Email;
        string password = registerRequest.Password;
        string firstName = registerRequest.FirstName;
        string lastName = registerRequest.LastName;

        var operationResult = await this.userService.RegisterUserAsync(email, password, firstName, lastName);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    BadRequest();
        }

        return Ok();
    }

    /// <summary>
    /// Updates user information in the system with an option of uploading image
    /// </summary>
    /// <param name="clientUserModel">user model as seen by client</param>
    /// <param name="imgBBSender">allows to send base 64 strings to the file server</param>
    /// <returns></returns>
    [Authorize]
    [HttpPut("updateUser")]
    public async Task<ActionResult> UpdateUser([FromBody] UpdateUserRequest updateUserRequest, ImgBBSender imgBBSender)
    {
        int? userId = this.GetUserIdFromToken();
        if (userId == null)
        {
            return Unauthorized("Invalid token structure");
        }

        // Send user image if image is not empty
        string? imgBase64 = updateUserRequest.ImgBase64;
        string? imgUrl = null;
        if (imgBase64 is not null)
        {
            imgUrl = await imgBBSender.UploadUserImage(imgBase64);
            if (imgUrl is null)
            {
                return BadRequest("Could not send image onto the server");
            }
        }

        // Update user information
        UserModel userModel = new UserModel(
            (int)userId,
            updateUserRequest.Email,
            updateUserRequest.Password,
            updateUserRequest.FirstName,
            updateUserRequest.LastName,
            updateUserRequest.UserBio,
            imgUrl
        );

        // Send request to database
        var operationResult = await this.userService.UpdateAsync(userModel);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    BadRequest();
        }

        return Ok();
    }

    [Authorize]
    [HttpGet("getUser")]
    public async Task<ActionResult> GetUser()
    {
        int? userId = this.GetUserIdFromToken();
        if (userId == null)
        {
            return Unauthorized("Invalid token structure");
        }

        var operationResult = await this.userService.GetByIdAsync((int)userId);
        UserModel? userModel = (UserModel?)operationResult.Data;
        if (!operationResult.Success || userModel is null)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    Unauthorized("Invalid user token");
        }

        ClientUserModel result = new ClientUserModel(
            userModel.Email,
            userModel.Password,
            userModel.FirstName,
            userModel.LastName,
            userModel.UserBio,
            userModel.ImgUrl
        );
        return Ok(result);
    }

    /// <summary>
    /// Generates a valid jwt token for authentificated user
    /// </summary>
    /// <param name="userId">id of the user</param>
    /// <returns>stringified jwt token</returns>
    private string GenerateJwtToken(int userId)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(this.jwtKeyProvider.GetJwtKey()));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.NameId, userId.ToString()),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(60),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private int? GetUserIdFromToken()
    {
        // Get raw token for debugging
        string rawToken = HttpContext.Request.Headers["Authorization"].ToString().Replace("Bearer ", "");

        // Try multiple ways to find the user ID claim
        var handler = new JwtSecurityTokenHandler();
        var jsonToken = handler.ReadToken(rawToken) as JwtSecurityToken;
        if (jsonToken is null)
        {
            return null;
        }

        // Try to find the correct claim using the exact same type used during token creation
        var userIdClaim = jsonToken.Claims.FirstOrDefault(c => c.Type == "nameid") ??
                        jsonToken.Claims.FirstOrDefault(c => c.Type == JwtRegisteredClaimNames.NameId);

        return userIdClaim is null ? null : Convert.ToInt32(userIdClaim.Value);
    }
}
