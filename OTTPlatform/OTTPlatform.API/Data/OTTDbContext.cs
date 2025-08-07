using Microsoft.EntityFrameworkCore;
using OTTPlatform.API.Models;

namespace OTTPlatform.API.Data
{
    public class OTTDbContext : DbContext
    {
        public OTTDbContext(DbContextOptions<OTTDbContext> options) : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
        public DbSet<Content> Contents { get; set; }
        public DbSet<Subscription> Subscriptions { get; set; }
        public DbSet<WatchHistory> WatchHistories { get; set; }
        public DbSet<UserFavorite> UserFavorites { get; set; }
        public DbSet<ContentSeason> ContentSeasons { get; set; }
        public DbSet<ContentEpisode> ContentEpisodes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User configurations
            modelBuilder.Entity<User>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasIndex(e => e.Email).IsUnique();
                entity.HasIndex(e => e.Username).IsUnique();
            });

            // Content configurations
            modelBuilder.Entity<Content>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.ImdbRating).HasPrecision(3, 1);
            });

            // Subscription configurations
            modelBuilder.Entity<Subscription>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.User)
                      .WithMany(e => e.Subscriptions)
                      .HasForeignKey(e => e.UserId);
                entity.Property(e => e.Price).HasPrecision(10, 2);
            });

            // Watch history configurations
            modelBuilder.Entity<WatchHistory>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.User)
                      .WithMany(e => e.WatchHistories)
                      .HasForeignKey(e => e.UserId);
                entity.HasOne(e => e.Content)
                      .WithMany(e => e.WatchHistories)
                      .HasForeignKey(e => e.ContentId);
            });

            // User favorites configurations
            modelBuilder.Entity<UserFavorite>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.User)
                      .WithMany(e => e.Favorites)
                      .HasForeignKey(e => e.UserId);
                entity.HasOne(e => e.Content)
                      .WithMany(e => e.Favorites)
                      .HasForeignKey(e => e.ContentId);
                entity.HasIndex(e => new { e.UserId, e.ContentId }).IsUnique();
            });

            // Content season configurations
            modelBuilder.Entity<ContentSeason>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.Content)
                      .WithMany(e => e.Seasons)
                      .HasForeignKey(e => e.ContentId);
                entity.HasIndex(e => new { e.ContentId, e.SeasonNumber }).IsUnique();
            });

            // Content episode configurations
            modelBuilder.Entity<ContentEpisode>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.HasOne(e => e.Season)
                      .WithMany(e => e.Episodes)
                      .HasForeignKey(e => e.SeasonId);
                entity.HasIndex(e => new { e.SeasonId, e.EpisodeNumber }).IsUnique();
            });
        }
    }
}