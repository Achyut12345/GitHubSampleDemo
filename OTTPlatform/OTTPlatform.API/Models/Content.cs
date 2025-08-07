using System.ComponentModel.DataAnnotations;

namespace OTTPlatform.API.Models
{
    public enum ContentType
    {
        Movie,
        TVShow,
        Documentary,
        Series
    }

    public enum ContentRating
    {
        G,    // General audiences
        PG,   // Parental guidance
        PG13, // Parents strongly cautioned
        R,    // Restricted
        NC17  // Adults only
    }

    public class Content
    {
        public int Id { get; set; }
        
        [Required]
        public string Title { get; set; } = string.Empty;
        
        public string Description { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        public string VideoUrl { get; set; } = string.Empty;
        public string TrailerUrl { get; set; } = string.Empty;
        
        public ContentType Type { get; set; } = ContentType.Movie;
        public ContentRating Rating { get; set; } = ContentRating.PG;
        
        public int DurationMinutes { get; set; }
        public DateTime ReleaseDate { get; set; }
        public string Director { get; set; } = string.Empty;
        public string Cast { get; set; } = string.Empty; // JSON string of cast members
        public string Genres { get; set; } = string.Empty; // JSON string of genres
        
        public double ImdbRating { get; set; }
        public int ViewCount { get; set; } = 0;
        public bool IsActive { get; set; } = true;
        public bool IsFeatured { get; set; } = false;
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public ICollection<WatchHistory> WatchHistories { get; set; } = new List<WatchHistory>();
        public ICollection<UserFavorite> Favorites { get; set; } = new List<UserFavorite>();
        public ICollection<ContentSeason> Seasons { get; set; } = new List<ContentSeason>();
    }
}