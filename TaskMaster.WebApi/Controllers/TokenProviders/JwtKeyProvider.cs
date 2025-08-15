public class JwtKeyProvider : IJwtKeyProvider
{
    private string jwtKey;

    public JwtKeyProvider(string jwtKey)
    {
        this.jwtKey = jwtKey;
    }

    public string GetJwtKey()
    {
        return this.jwtKey;
    }
}