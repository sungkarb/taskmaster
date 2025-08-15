using backend.Entities;
using TaskMaster.WebApi.StoreBLL.Models;

namespace TaskMaster.WebApi.StoreBLL.Adapters.Interfaces
{
    /// <summary>
    /// Adapter interface to convert from entity to model and vice versa
    /// </summary>
    public interface IModelAdapter
    {
        public BaseModel ConvertToModel(BaseEntity entity);
        public BaseEntity ConvertToEntity(BaseModel model);
    }
}