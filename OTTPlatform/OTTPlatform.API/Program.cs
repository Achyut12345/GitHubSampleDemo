using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OTTPlatform.API.Data;
using OTTPlatform.API.Services;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllers();

// Configure Entity Framework with In-Memory Database
builder.Services.AddDbContext<OTTDbContext>(options =>
    options.UseInMemoryDatabase("OTTPlatformDb"));

// Configure JWT Authentication
var jwtSettings = builder.Configuration.GetSection("JwtSettings");
var secretKey = jwtSettings["SecretKey"] ?? "MyVeryLongSecretKeyForJWTAuthentication123456789";
var issuer = jwtSettings["Issuer"] ?? "OTTPlatform";
var audience = jwtSettings["Audience"] ?? "OTTPlatform";

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = issuer,
        ValidAudience = audience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey)),
        ClockSkew = TimeSpan.Zero
    };
});

builder.Services.AddAuthorization();

// Register services
builder.Services.AddScoped<IJwtService, JwtService>();
builder.Services.AddScoped<IAuthService, AuthService>();
builder.Services.AddScoped<IContentService, ContentService>();

// Configure CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
});

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

// Seed database with sample data
using (var scope = app.Services.CreateScope())
{
    var context = scope.ServiceProvider.GetRequiredService<OTTDbContext>();
    await SeedDatabase(context);
}

app.Run();

static async Task SeedDatabase(OTTDbContext context)
{
    // Add sample content
    if (!context.Contents.Any())
    {
        var contents = new[]
        {
            new OTTPlatform.API.Models.Content
            {
                Title = "The Matrix",
                Description = "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
                ThumbnailUrl = "https://via.placeholder.com/400x600/000000/FFFFFF?text=The+Matrix",
                VideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                TrailerUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
                Type = OTTPlatform.API.Models.ContentType.Movie,
                Rating = OTTPlatform.API.Models.ContentRating.R,
                DurationMinutes = 136,
                ReleaseDate = new DateTime(1999, 3, 31),
                Director = "The Wachowskis",
                Cast = "[\"Keanu Reeves\", \"Laurence Fishburne\", \"Carrie-Anne Moss\"]",
                Genres = "[\"Action\", \"Sci-Fi\"]",
                ImdbRating = 8.7,
                ViewCount = 1500000,
                IsActive = true,
                IsFeatured = true
            },
            new OTTPlatform.API.Models.Content
            {
                Title = "Stranger Things",
                Description = "When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.",
                ThumbnailUrl = "https://via.placeholder.com/400x600/FF0000/FFFFFF?text=Stranger+Things",
                VideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                TrailerUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                Type = OTTPlatform.API.Models.ContentType.TVShow,
                Rating = OTTPlatform.API.Models.ContentRating.PG13,
                DurationMinutes = 50,
                ReleaseDate = new DateTime(2016, 7, 15),
                Director = "The Duffer Brothers",
                Cast = "[\"Millie Bobby Brown\", \"Finn Wolfhard\", \"Winona Ryder\"]",
                Genres = "[\"Drama\", \"Fantasy\", \"Horror\"]",
                ImdbRating = 8.7,
                ViewCount = 2000000,
                IsActive = true,
                IsFeatured = true
            },
            new OTTPlatform.API.Models.Content
            {
                Title = "Breaking Bad",
                Description = "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
                ThumbnailUrl = "https://via.placeholder.com/400x600/00FF00/000000?text=Breaking+Bad",
                VideoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                TrailerUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                Type = OTTPlatform.API.Models.ContentType.Series,
                Rating = OTTPlatform.API.Models.ContentRating.R,
                DurationMinutes = 47,
                ReleaseDate = new DateTime(2008, 1, 20),
                Director = "Vince Gilligan",
                Cast = "[\"Bryan Cranston\", \"Aaron Paul\", \"Anna Gunn\"]",
                Genres = "[\"Crime\", \"Drama\", \"Thriller\"]",
                ImdbRating = 9.5,
                ViewCount = 3000000,
                IsActive = true,
                IsFeatured = false
            }
        };

        context.Contents.AddRange(contents);
        await context.SaveChangesAsync();
    }
}
