using System.IdentityModel.Tokens.Jwt;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]s")]
public class ProjectController : ControllerBase
{
    private readonly ILogger<ProjectController> logger;
    private readonly IProjectService projectService;

    public ProjectController(ILogger<ProjectController> logger, IProjectService projectService)
    {
        this.logger = logger;
        this.projectService = projectService;
    }

    /// <summary>
    /// Gets all projects belonging to user
    /// </summary>
    /// <returns></returns>
    [Authorize]
    [HttpGet("getUserProjects")]
    public async Task<ActionResult> GetAllUserProjects()
    {
        int? userId = GetUserIdFromToken();
        if (userId is null)
        {
            return Unauthorized("Invalid token structure");
        }

        var operationResult = await projectService.GetAllUserProjectsAsync((int)userId);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    Unauthorized();
        }

        return Ok(operationResult.Data?.Select((model) =>
        {
            ProjectModel projectModel = (ProjectModel)model;
            return new ClientProjectModel(
                projectModel.Id,
                projectModel.ProjectStatusId,
                projectModel.ProjectName
            );
        }));
    }

    /// <summary>
    /// Gets user project by its id
    /// </summary>
    /// <param name="projectId">project id to search for</param>
    /// <returns></returns>
    [Authorize]
    [HttpGet("getUserProject/{projectId}")]
    public async Task<ActionResult> GetUserProjectById(int projectId)
    {
        int? userId = GetUserIdFromToken();
        if (userId is null)
        {
            return Unauthorized("Invalid token structure");
        }

        var operationResult = await projectService.GetByIdAsync(projectId);
        if (operationResult.Data is null) 
        {
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    NotFound();
        }

        // Check that project belongs to the user
        ProjectModel projectModel = (ProjectModel)operationResult.Data;
        if (projectModel.UserId != userId)
        {
            return Unauthorized("Project doesn't belong to user");
        }

        ClientProjectModel clientProjectModel = new ClientProjectModel(
            projectModel.Id,
            projectModel.ProjectStatusId,
            projectModel.ProjectName
        );
        return Ok(clientProjectModel);
    }

    [Authorize]
    [HttpPost("createNewUserProject")]
    public async Task<ActionResult> AddNewProject([FromBody] NewProjectRequest newProjectRequest)
    {
        Console.WriteLine("I am here");
        int? userId = GetUserIdFromToken();
        if (userId is null)
        {
            return Unauthorized("Invalid token structure");
        }

        ProjectModel projectModel = new ProjectModel(
            0,
            (int)userId,
            newProjectRequest.ProjectStatusId,
            newProjectRequest.ProjectName
        );

        var operationResult = await this.projectService.AddAsync(projectModel);
        if (!operationResult.Success)
        {
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    BadRequest();
        }

        return Ok();
    }

    /// <summary>
    /// Updates user project in the system
    /// </summary>
    /// <param name="projectModel"></param>
    /// <returns></returns>
    [Authorize]
    [HttpPut("updateUserProject")]
    public async Task<ActionResult> UpdateUserProject([FromBody] ClientProjectModel clientProjectModel)
    {
        int? userId = GetUserIdFromToken();
        if (userId is null)
        {
            return Unauthorized("Invalid token structure");
        }
        ProjectModel projectModel = new ProjectModel(
            clientProjectModel.Id,
            (int)userId,
            clientProjectModel.ProjectStatusId,
            clientProjectModel.ProjectName
        );

        var operationResult = await projectService.UpdateAsync(projectModel);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    Unauthorized();
        }

        return Ok();
    }

    /// <summary>
    /// Deletes project from this database
    /// </summary>
    /// <param name="projectId">project id to delete</param>
    /// <returns></returns>
    [Authorize]
    [HttpDelete("removeUserProject/{projectId}")]
    public async Task<ActionResult> RemoveUserProject(int projectId)
    {
        int? userId = GetUserIdFromToken();
        if (userId is null)
        {
            return Unauthorized("Invalid token structure");
        }

        var operationResult = await this.projectService.RemoveAsync(projectId);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    Unauthorized();
        }

        return Ok();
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