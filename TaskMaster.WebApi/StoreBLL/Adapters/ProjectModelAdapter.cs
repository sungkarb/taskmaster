using backend.Entities;
using TaskMaster.WebApi.StoreBLL.Models;

public class ProjectModelAdapter : IProjectModelAdapter
{
    public BaseEntity ConvertToEntity(BaseModel model)
    {
        ProjectModel projectModel = (ProjectModel)model;
        return new ProjectEntity(
            projectModel.Id,
            projectModel.UserId,
            projectModel.ProjectStatusId,
            projectModel.ProjectName
        );
    }

    public BaseModel ConvertToModel(BaseEntity entity)
    {
        ProjectEntity projectEntity = (ProjectEntity)entity;
        return new ProjectModel(
            projectEntity.Id,
            projectEntity.UserId,
            projectEntity.ProjectStatusId,
            projectEntity.ProjectName
        );
    }
}