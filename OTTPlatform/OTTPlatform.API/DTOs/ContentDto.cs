using OTTPlatform.API.Models;

namespace OTTPlatform.API.DTOs
{
    public class ContentDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        public string VideoUrl { get; set; } = string.Empty;
        public string TrailerUrl { get; set; } = string.Empty;
        public ContentType Type { get; set; }
        public ContentRating Rating { get; set; }
        public int DurationMinutes { get; set; }
        public DateTime ReleaseDate { get; set; }
        public string Director { get; set; } = string.Empty;
        public List<string> Cast { get; set; } = new();
        public List<string> Genres { get; set; } = new();
        public double ImdbRating { get; set; }
        public int ViewCount { get; set; }
        public bool IsFeatured { get; set; }
        public DateTime CreatedAt { get; set; }
        public bool IsFavorite { get; set; } = false;
        public int? WatchProgress { get; set; } = 0; // in seconds
    }

    public class ContentListDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        public ContentType Type { get; set; }
        public ContentRating Rating { get; set; }
        public int DurationMinutes { get; set; }
        public DateTime ReleaseDate { get; set; }
        public List<string> Genres { get; set; } = new();
        public double ImdbRating { get; set; }
        public bool IsFeatured { get; set; }
        public bool IsFavorite { get; set; } = false;
        public int? WatchProgress { get; set; } = 0;
    }

    public class WatchHistoryDto
    {
        public int Id { get; set; }
        public int ContentId { get; set; }
        public string ContentTitle { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        public int ProgressSeconds { get; set; }
        public int TotalDurationSeconds { get; set; }
        public bool IsCompleted { get; set; }
        public DateTime WatchedAt { get; set; }
        public int? SeasonNumber { get; set; }
        public int? EpisodeNumber { get; set; }
    }

    public class UpdateWatchProgressDto
    {
        public int ContentId { get; set; }
        public int ProgressSeconds { get; set; }
        public int TotalDurationSeconds { get; set; }
        public int? SeasonNumber { get; set; }
        public int? EpisodeNumber { get; set; }
    }
}