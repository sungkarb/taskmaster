using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Threading.Tasks;
using TaskMaster.WebApi.StoreBLL.Models;
using TaskMaster.WebApi.StoreBLL.Services;

namespace TaskMaster.WebApi.Controllers
{
    [Route("api/[controller]s")]
    [ApiController]
    public class TaskController : ControllerBase
    {
        private readonly ILogger<TaskController> logger;
        private readonly ITaskService taskService;

        public TaskController(ILogger<TaskController> logger, ITaskService taskService)
        {
            this.logger = logger;
            this.taskService = taskService;
        }

        [Authorize]
        [HttpGet("getUserTask/{taskId}")]
        public async Task<ActionResult<TaskModel>> GetTask(int taskId)
        {
            int? userId = this.GetUserIdFromToken();
            if (userId == null)
            {
                return Unauthorized("Invalid token structure");
            }

            var operationResult = await this.taskService.GetByIdAsync(taskId);
            if (!operationResult.Success || operationResult.Data == null)
            {
                this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        NotFound();
            }

            TaskModel taskModel = (TaskModel)operationResult.Data;
            if (taskModel.UserId != userId)
            {
                return Unauthorized("Task doesn't belong to user");
            }
            else
            {
                return Ok(new ClientTaskModel(
                    taskModel.Id,
                    taskModel.ProjectId,
                    taskModel.TaskTitle,
                    taskModel.TaskDescription,
                    taskModel.Deadline,
                    taskModel.Completed
                ));
            }
        }

        /// <summary>
        /// Api endpoint for getting all tasks from user using authentification
        /// token
        /// </summary>
        /// <returns>operation result</returns>
        [Authorize]
        [HttpGet("getUserTasks")]
        public async Task<ActionResult> GetUserTasks()
        {
            int? userId = this.GetUserIdFromToken();
            if (userId == null)
            {
                return Unauthorized("Invalid token structure");
            }

            // Fetch all user tasks
            var operationResult = await this.taskService.GetAllUserTasksAsync((int)userId);
            if (!operationResult.Success)
            {
                this.logger.Log(LogLevel.Error, operationResult.ErrorMessage);
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        Unauthorized();
            }

            return Ok(operationResult.Data?.Select((model) =>
            {
                TaskModel taskModel = (TaskModel)model;
                ClientTaskModel clientTaskModel = new ClientTaskModel(
                    taskModel.Id,
                    taskModel.ProjectId,
                    taskModel.TaskTitle,
                    taskModel.TaskDescription,
                    taskModel.Deadline,
                    taskModel.Completed
                );
                return clientTaskModel;
            }));
        }

        [Authorize]
        [HttpGet("getUserTasksByProjectId/{projectId}")]
        public async Task<ActionResult> GetUserTasksByProjectId(int projectId)
        {
            int? userId = this.GetUserIdFromToken();
            if (userId == null)
            {
                return Unauthorized("Invalid token structure");
            }

            var operationResult = await this.taskService.GetProjectTasksAsync(projectId);
            if (operationResult.Data is null)
            {
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        BadRequest();
            }

            // Check that all tasks belong to user
            IEnumerable<BaseModel> projectTasks = operationResult.Data;
            if (projectTasks.Any((model) =>
            {
                TaskModel taskModel = (TaskModel)model;
                return taskModel.UserId != userId;
            }))
            {
                return Unauthorized("Project doesn't belong to user");
            }

            return Ok(projectTasks.Select((model) =>
            {
                TaskModel taskModel = (TaskModel)model;
                ClientTaskModel clientTaskModel = new ClientTaskModel(
                    taskModel.Id,
                    taskModel.ProjectId,
                    taskModel.TaskTitle,
                    taskModel.TaskDescription,
                    taskModel.Deadline,
                    taskModel.Completed
                );
                return clientTaskModel;
            }));
        }

        /// <summary>
        /// Api endpoint for creating new user task
        /// </summary>
        /// <param name="newTaskRequest">New task request parsed from http body</param>
        /// <returns>operation result</returns>
        [Authorize]
        [HttpPost("createNewUserTask")]
        public async Task<ActionResult> AddUserTask([FromBody] NewTaskRequest newTaskRequest)
        {
            int? userId = this.GetUserIdFromToken();
            if (userId == null)
            {
                return Unauthorized("Invalid token structure");
            }

            // Create new task model to add to database
            Console.WriteLine(Convert.ToDateTime(newTaskRequest.Deadline));
            TaskModel taskModel = new TaskModel(
                0,
                (int)userId,
                newTaskRequest.ProjectId,
                newTaskRequest.TaskTitle,
                newTaskRequest.TaskDescription,
                Convert.ToDateTime(newTaskRequest.Deadline),
                false
            );

            var operationResult = await this.taskService.AddAsync(taskModel);
            if (!operationResult.Success)
            {
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        BadRequest();
            }

            return Ok();
        }

        [Authorize]
        [HttpPut("updateUserTask")]
        public async Task<ActionResult> UpdateUserTask([FromBody] ClientTaskModel clientTaskModel)
        {
            int? userId = GetUserIdFromToken();
            if (userId is null)
            {
                return Unauthorized("Invalid token structure");
            }
            TaskModel taskModel = new TaskModel(
                clientTaskModel.Id,
                (int)userId,
                clientTaskModel.ProjectId,
                clientTaskModel.TaskTitle,
                clientTaskModel.TaskDescription,
                clientTaskModel.Deadline.ToUniversalTime(),
                clientTaskModel.Completed
            );

            var operationResult = await this.taskService.UpdateAsync(taskModel);
            if (!operationResult.Success)
            {
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        BadRequest();
            }

            return Ok();
        }

        /// <summary>
        /// Removes task from the system
        /// </summary>
        /// <param name="taskId">id of the task</param>
        /// <returns></returns>
        [Authorize]
        [HttpDelete("removeUserTask/{taskId}")]
        public async Task<ActionResult> RemoveUserTask(int taskId)
        {
            int? userId = GetUserIdFromToken();
            if (userId is null)
            {
                return Unauthorized("Invalid token structure");
            }

            var operationResult = await this.taskService.RemoveAsync(taskId);
            if (!operationResult.Success)
            {
                return operationResult.DbIssue ?
                        StatusCode(StatusCodes.Status500InternalServerError) :
                        BadRequest();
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
}