using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly ILogger<AuthController> logger;

    public AuthController(ILogger<AuthController> logger)
    {
        this.logger = logger;
    }

    /// <summary>
    /// Validates user token
    /// </summary>
    /// <returns>operation result</returns>
    [HttpGet("validate", Name = "Validate")]
    [Authorize]
    public ActionResult Validate()
    {
        return Ok();
    }
}