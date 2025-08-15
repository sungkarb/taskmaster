using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ProjectStatusController : ControllerBase
{
    private readonly ILogger<ProjectStatusController> logger;
    private readonly IProjectStatusService projectStatusService;

    public ProjectStatusController(ILogger<ProjectStatusController> logger, IProjectStatusService projectStatusService)
    {
        this.logger = logger;
        this.projectStatusService = projectStatusService;
    }

    [HttpGet(Name = "GetAllProjectStatuses")]
    public async Task<ActionResult> GetAll()
    {
        var operationResult = await this.projectStatusService.GetAllAsync();
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    BadRequest();
        }

        return Ok(operationResult.Data?.Select((model) => { return (ProjectStatusModel)model; }));
    }

    [HttpGet("{id}")]
    public async Task<ActionResult> GetById(int id)
    {
        var operationResult = await this.projectStatusService.GetByIdAsync(id);
        if (!operationResult.Success)
        {
            this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
            return operationResult.DbIssue ?
                    StatusCode(StatusCodes.Status500InternalServerError) :
                    NotFound();
        }

        return Ok((ProjectStatusModel?)operationResult.Data);
    }
}