using System.ComponentModel.DataAnnotations;

namespace OTTPlatform.API.Models
{
    public class UserFavorite
    {
        public int Id { get; set; }
        
        [Required]
        public int UserId { get; set; }
        
        [Required]
        public int ContentId { get; set; }
        
        public DateTime AddedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public User User { get; set; } = null!;
        public Content Content { get; set; } = null!;
    }
}