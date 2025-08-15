namespace backend.Entities;

/// <summary>
/// User entity to represent single user in a system
/// </summary>
public class UserEntity : BaseEntity
{
    public string Email { get; set; }
    public string Password { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string? UserBio { get; set; }
    public string? ImgUrl { get; set; }

    public UserEntity(int id, string email, string password, string firstName, string lastName, string? userBio, string? imgUrl)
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