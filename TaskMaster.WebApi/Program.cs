
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Npgsql;
using TaskMaster.WebApi.StoreBLL.Adapters.Interfaces;
using TaskMaster.WebApi.StoreBLL.Services;
using TaskMaster.WebApi.StoreBLL.Services.Interfaces;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        // Disable CORS for same localhost
        builder.Services.AddCors(options =>
        {
            options.AddPolicy("AllowFrontend", (builder) =>
            {
                builder.AllowAnyOrigin()
                        .AllowAnyMethod()
                        .AllowAnyHeader();
            });
        });
        builder.Services.AddControllers();

        // Get connection string and create all services
        string? dbConnectionString = builder.Configuration["ConnectionStrings:DefaultConnection"];
        ArgumentNullException.ThrowIfNull(dbConnectionString, nameof(dbConnectionString));
        IServiceFactory serviceFactory = new PostgreServiceFactory(dbConnectionString);
        builder.Services.AddSingleton<IUserService>((service) => serviceFactory.CreateUserService());
        builder.Services.AddSingleton<IProjectStatusService>((service) => serviceFactory.CreateProjectStatusService());
        builder.Services.AddSingleton<IProjectService>((service) => serviceFactory.CreateProjectService());
        builder.Services.AddSingleton<ITaskService>((service) => serviceFactory.CreateTaskService());

        // Setup JWT tokens
        var jwtKey = builder.Configuration["Jwt:Key"];
        ArgumentNullException.ThrowIfNull(jwtKey, nameof(jwtKey));
        builder.Services.AddAuthentication(options =>
        {
            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        })
        .AddJwtBearer(options =>
        {
            options.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuer = false,
                ValidateAudience = false,
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
            };
        });
        builder.Services.AddSingleton<IJwtKeyProvider>((service) => { return new JwtKeyProvider(jwtKey); });

        // Setup Imgbb sender
        var imgbbApiKey = builder.Configuration["Imgbb:Key"];
        ArgumentNullException.ThrowIfNull(imgbbApiKey, nameof(imgbbApiKey));
        builder.Services.AddSingleton<ImgBBSender>((service) => { return new ImgBBSender(imgbbApiKey); });

        // Configure the HTTP request pipeline.
        var app = builder.Build();
        if (!app.Environment.IsDevelopment())
        {
            app.UseExceptionHandler("/Error");
            app.UseHsts();
        }
        else
        {
            app.UseCors("AllowFrontend");
        }

        app.UseHttpsRedirection();
        app.UseAuthentication();
        app.UseAuthorization();
        app.MapControllers();
        app.Run();
    }
}
