using System.Text.Json.Serialization;

namespace TaskMaster.WebApi.StoreBLL.Models
{
    /// <summary>
    /// Base model for all model classes
    /// </summary>
    public abstract class BaseModel
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }

        protected BaseModel(int id)
        {
            this.Id = id;
        }
    }
}
