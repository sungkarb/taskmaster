using System.Text.Json.Serialization;

public class ClientUserModel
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

    public ClientUserModel(string email, string password, string firstName, string lastName, string? userBio, string? imgUrl)
    {
        this.Email = email;
        this.Password = password;
        this.FirstName = firstName;
        this.LastName = lastName;
        this.UserBio = userBio;
        this.ImgUrl = imgUrl;
    }
}