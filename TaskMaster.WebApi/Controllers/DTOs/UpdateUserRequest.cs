/// <summary>
/// Represents single update user request. If profile picture was provided,
/// </summary>
public class UpdateUserRequest
{
    public string Email { get; set; }
    public string Password { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string? UserBio { get; set; }
    public string? ImgBase64 { get; set; }

    public UpdateUserRequest(string email, string password, string firstName, string lastName, string? userBio, string? ImgBase64)
    {
        this.Email = email;
        this.Password = password;
        this.FirstName = firstName;
        this.LastName = lastName;
        this.UserBio = userBio;
        this.ImgBase64 = ImgBase64;
    }
}