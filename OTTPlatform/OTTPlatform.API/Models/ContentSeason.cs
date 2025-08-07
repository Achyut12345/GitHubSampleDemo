using System.ComponentModel.DataAnnotations;

namespace OTTPlatform.API.Models
{
    public class ContentSeason
    {
        public int Id { get; set; }
        
        [Required]
        public int ContentId { get; set; }
        
        public int SeasonNumber { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        
        public DateTime ReleaseDate { get; set; }
        public bool IsActive { get; set; } = true;
        
        // Navigation properties
        public Content Content { get; set; } = null!;
        public ICollection<ContentEpisode> Episodes { get; set; } = new List<ContentEpisode>();
    }

    public class ContentEpisode
    {
        public int Id { get; set; }
        
        [Required]
        public int SeasonId { get; set; }
        
        public int EpisodeNumber { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string ThumbnailUrl { get; set; } = string.Empty;
        public string VideoUrl { get; set; } = string.Empty;
        
        public int DurationMinutes { get; set; }
        public DateTime ReleaseDate { get; set; }
        public bool IsActive { get; set; } = true;
        
        // Navigation properties
        public ContentSeason Season { get; set; } = null!;
    }
}