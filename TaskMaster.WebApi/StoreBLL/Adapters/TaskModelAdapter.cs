using backend.Entities;
using TaskMaster.WebApi.StoreBLL.Models;

public class TaskModelAdapter : ITaskModelAdapter
{
    public BaseEntity ConvertToEntity(BaseModel model)
    {
        TaskModel taskModel = (TaskModel)model;
        return new TaskEntity(
            taskModel.Id,
            taskModel.UserId,
            taskModel.ProjectId,
            taskModel.TaskTitle,
            taskModel.TaskDescription,
            taskModel.Deadline,
            taskModel.Completed
        );
    }

    public BaseModel ConvertToModel(BaseEntity entity)
    {
        TaskEntity taskEntity = (TaskEntity)entity;
        return new TaskModel(
            taskEntity.Id,
            taskEntity.UserId,
            taskEntity.ProjectId,
            taskEntity.TaskTitle,
            taskEntity.TaskDescription,
            taskEntity.Deadline,
            taskEntity.Completed
        );
    }
}