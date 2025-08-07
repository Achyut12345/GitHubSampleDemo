using System.ComponentModel.DataAnnotations;

namespace OTTPlatform.API.Models
{
    public enum SubscriptionStatus
    {
        Active,
        Expired,
        Cancelled,
        Pending
    }

    public enum SubscriptionPlan
    {
        Basic,
        Standard,
        Premium
    }

    public class Subscription
    {
        public int Id { get; set; }
        
        [Required]
        public int UserId { get; set; }
        
        public SubscriptionPlan Plan { get; set; } = SubscriptionPlan.Basic;
        public SubscriptionStatus Status { get; set; } = SubscriptionStatus.Active;
        
        public DateTime StartDate { get; set; } = DateTime.UtcNow;
        public DateTime EndDate { get; set; }
        
        public decimal Price { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public string TransactionId { get; set; } = string.Empty;
        
        public bool AutoRenew { get; set; } = true;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        // Navigation properties
        public User User { get; set; } = null!;
    }
}