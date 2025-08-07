using System.ComponentModel.DataAnnotations;

namespace OTTPlatform.API.Models
{
    public class WatchHistory
    {
        public int Id { get; set; }
        
        [Required]
        public int UserId { get; set; }
        
        [Required]
        public int ContentId { get; set; }
        
        public int ProgressSeconds { get; set; } = 0;
        public int TotalDurationSeconds { get; set; }
        public bool IsCompleted { get; set; } = false;
        
        public DateTime WatchedAt { get; set; } = DateTime.UtcNow;
        public DateTime LastUpdated { get; set; } = DateTime.UtcNow;
        
        // For series/episodes
        public int? SeasonNumber { get; set; }
        public int? EpisodeNumber { get; set; }
        
        // Navigation properties
        public User User { get; set; } = null!;
        public Content Content { get; set; } = null!;
    }
}