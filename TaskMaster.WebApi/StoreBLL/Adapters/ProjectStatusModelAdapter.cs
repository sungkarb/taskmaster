using backend.Entities;
using TaskMaster.WebApi.StoreBLL.Models;

public class ProjectStatusModelAdapter : IProjectStatusModelAdapter
{
    public BaseEntity ConvertToEntity(BaseModel model)
    {
        ProjectStatusModel projectStatusModel = (ProjectStatusModel)model;
        return new ProjectStatusEntity(
            projectStatusModel.Id,
            projectStatusModel.StatusName
        );
    }

    public BaseModel ConvertToModel(BaseEntity entity)
    {
        ProjectStatusEntity projectStatusEntity = (ProjectStatusEntity)entity;
        return new ProjectStatusModel(
            projectStatusEntity.Id,
            projectStatusEntity.StatusName
        );
    }
}