using System.Text.Json.Serialization;

namespace TaskMaster.WebApi.StoreBLL.Models;

/// <summary>
/// User Model for business logic
/// </summary>
public class UserModel : BaseModel
{
    [JsonPropertyName("email")]
    public string Email { get; set; }

    [JsonPropertyName("password")]
    public string Password { get; set; }

    [JsonPropertyName("firstName")]
    public string FirstName { get; set; }

    [JsonPropertyName("lastName")]
    public string LastName { get; set; }

    [JsonPropertyName("userBio")]
    public string? UserBio { get; set; }

    [JsonPropertyName("imgUrl")]
    public string? ImgUrl { get; set; }

    public UserModel(int id, string email, string password, string firstName, string lastName, string? userBio, string? imgUrl)
        : base(id)
    {
        this.Email = email;
        this.Password = password;
        this.FirstName = firstName;
        this.LastName = lastName;
        this.UserBio = userBio;
        this.ImgUrl = imgUrl;
    }
}