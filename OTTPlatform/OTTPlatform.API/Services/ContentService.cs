using Microsoft.EntityFrameworkCore;
using OTTPlatform.API.Data;
using OTTPlatform.API.DTOs;
using OTTPlatform.API.Models;
using System.Text.Json;

namespace OTTPlatform.API.Services
{
    public interface IContentService
    {
        Task<IEnumerable<ContentListDto>> GetAllContentAsync(int? userId = null);
        Task<IEnumerable<ContentListDto>> GetFeaturedContentAsync(int? userId = null);
        Task<ContentDto?> GetContentByIdAsync(int id, int? userId = null);
        Task<IEnumerable<ContentListDto>> SearchContentAsync(string query, int? userId = null);
        Task<IEnumerable<WatchHistoryDto>> GetWatchHistoryAsync(int userId);
        Task<bool> UpdateWatchProgressAsync(int userId, UpdateWatchProgressDto dto);
        Task<bool> ToggleFavoriteAsync(int userId, int contentId);
        Task<IEnumerable<ContentListDto>> GetFavoritesAsync(int userId);
    }

    public class ContentService : IContentService
    {
        private readonly OTTDbContext _context;

        public ContentService(OTTDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ContentListDto>> GetAllContentAsync(int? userId = null)
        {
            var query = _context.Contents
                .Where(c => c.IsActive)
                .OrderByDescending(c => c.CreatedAt);

            return await MapToContentListDto(query, userId);
        }

        public async Task<IEnumerable<ContentListDto>> GetFeaturedContentAsync(int? userId = null)
        {
            var query = _context.Contents
                .Where(c => c.IsActive && c.IsFeatured)
                .OrderByDescending(c => c.ViewCount);

            return await MapToContentListDto(query, userId);
        }

        public async Task<ContentDto?> GetContentByIdAsync(int id, int? userId = null)
        {
            var content = await _context.Contents
                .FirstOrDefaultAsync(c => c.Id == id && c.IsActive);

            if (content == null) return null;

            var isFavorite = false;
            var watchProgress = 0;

            if (userId.HasValue)
            {
                isFavorite = await _context.UserFavorites
                    .AnyAsync(f => f.UserId == userId.Value && f.ContentId == id);

                var history = await _context.WatchHistories
                    .Where(h => h.UserId == userId.Value && h.ContentId == id)
                    .OrderByDescending(h => h.LastUpdated)
                    .FirstOrDefaultAsync();

                watchProgress = history?.ProgressSeconds ?? 0;
            }

            return new ContentDto
            {
                Id = content.Id,
                Title = content.Title,
                Description = content.Description,
                ThumbnailUrl = content.ThumbnailUrl,
                VideoUrl = content.VideoUrl,
                TrailerUrl = content.TrailerUrl,
                Type = content.Type,
                Rating = content.Rating,
                DurationMinutes = content.DurationMinutes,
                ReleaseDate = content.ReleaseDate,
                Director = content.Director,
                Cast = ParseJsonArray(content.Cast),
                Genres = ParseJsonArray(content.Genres),
                ImdbRating = content.ImdbRating,
                ViewCount = content.ViewCount,
                IsFeatured = content.IsFeatured,
                CreatedAt = content.CreatedAt,
                IsFavorite = isFavorite,
                WatchProgress = watchProgress
            };
        }

        public async Task<IEnumerable<ContentListDto>> SearchContentAsync(string query, int? userId = null)
        {
            var searchQuery = _context.Contents
                .Where(c => c.IsActive && (
                    c.Title.Contains(query) ||
                    c.Description.Contains(query) ||
                    c.Director.Contains(query) ||
                    c.Cast.Contains(query) ||
                    c.Genres.Contains(query)
                ));

            return await MapToContentListDto(searchQuery, userId);
        }

        public async Task<IEnumerable<WatchHistoryDto>> GetWatchHistoryAsync(int userId)
        {
            return await _context.WatchHistories
                .Include(h => h.Content)
                .Where(h => h.UserId == userId)
                .OrderByDescending(h => h.WatchedAt)
                .Select(h => new WatchHistoryDto
                {
                    Id = h.Id,
                    ContentId = h.ContentId,
                    ContentTitle = h.Content.Title,
                    ThumbnailUrl = h.Content.ThumbnailUrl,
                    ProgressSeconds = h.ProgressSeconds,
                    TotalDurationSeconds = h.TotalDurationSeconds,
                    IsCompleted = h.IsCompleted,
                    WatchedAt = h.WatchedAt,
                    SeasonNumber = h.SeasonNumber,
                    EpisodeNumber = h.EpisodeNumber
                })
                .ToListAsync();
        }

        public async Task<bool> UpdateWatchProgressAsync(int userId, UpdateWatchProgressDto dto)
        {
            var existingHistory = await _context.WatchHistories
                .FirstOrDefaultAsync(h => h.UserId == userId && h.ContentId == dto.ContentId);

            if (existingHistory != null)
            {
                existingHistory.ProgressSeconds = dto.ProgressSeconds;
                existingHistory.TotalDurationSeconds = dto.TotalDurationSeconds;
                existingHistory.IsCompleted = dto.ProgressSeconds >= dto.TotalDurationSeconds - 30; // Consider completed if within 30 seconds of end
                existingHistory.LastUpdated = DateTime.UtcNow;
                existingHistory.SeasonNumber = dto.SeasonNumber;
                existingHistory.EpisodeNumber = dto.EpisodeNumber;
            }
            else
            {
                var newHistory = new WatchHistory
                {
                    UserId = userId,
                    ContentId = dto.ContentId,
                    ProgressSeconds = dto.ProgressSeconds,
                    TotalDurationSeconds = dto.TotalDurationSeconds,
                    IsCompleted = dto.ProgressSeconds >= dto.TotalDurationSeconds - 30,
                    WatchedAt = DateTime.UtcNow,
                    LastUpdated = DateTime.UtcNow,
                    SeasonNumber = dto.SeasonNumber,
                    EpisodeNumber = dto.EpisodeNumber
                };

                _context.WatchHistories.Add(newHistory);
            }

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> ToggleFavoriteAsync(int userId, int contentId)
        {
            var existingFavorite = await _context.UserFavorites
                .FirstOrDefaultAsync(f => f.UserId == userId && f.ContentId == contentId);

            if (existingFavorite != null)
            {
                _context.UserFavorites.Remove(existingFavorite);
            }
            else
            {
                var newFavorite = new UserFavorite
                {
                    UserId = userId,
                    ContentId = contentId,
                    AddedAt = DateTime.UtcNow
                };

                _context.UserFavorites.Add(newFavorite);
            }

            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<IEnumerable<ContentListDto>> GetFavoritesAsync(int userId)
        {
            var query = _context.Contents
                .Join(_context.UserFavorites,
                    c => c.Id,
                    f => f.ContentId,
                    (c, f) => new { Content = c, Favorite = f })
                .Where(cf => cf.Favorite.UserId == userId && cf.Content.IsActive)
                .Select(cf => cf.Content)
                .OrderByDescending(c => c.CreatedAt);

            return await MapToContentListDto(query, userId);
        }

        private async Task<List<ContentListDto>> MapToContentListDto(IQueryable<Content> query, int? userId = null)
        {
            var contents = await query.ToListAsync();
            var result = new List<ContentListDto>();

            foreach (var content in contents)
            {
                var isFavorite = false;
                var watchProgress = 0;

                if (userId.HasValue)
                {
                    isFavorite = await _context.UserFavorites
                        .AnyAsync(f => f.UserId == userId.Value && f.ContentId == content.Id);

                    var history = await _context.WatchHistories
                        .Where(h => h.UserId == userId.Value && h.ContentId == content.Id)
                        .OrderByDescending(h => h.LastUpdated)
                        .FirstOrDefaultAsync();

                    watchProgress = history?.ProgressSeconds ?? 0;
                }

                result.Add(new ContentListDto
                {
                    Id = content.Id,
                    Title = content.Title,
                    Description = content.Description,
                    ThumbnailUrl = content.ThumbnailUrl,
                    Type = content.Type,
                    Rating = content.Rating,
                    DurationMinutes = content.DurationMinutes,
                    ReleaseDate = content.ReleaseDate,
                    Genres = ParseJsonArray(content.Genres),
                    ImdbRating = content.ImdbRating,
                    IsFeatured = content.IsFeatured,
                    IsFavorite = isFavorite,
                    WatchProgress = watchProgress
                });
            }

            return result;
        }

        private static List<string> ParseJsonArray(string jsonString)
        {
            try
            {
                return JsonSerializer.Deserialize<List<string>>(jsonString) ?? new List<string>();
            }
            catch
            {
                return new List<string>();
            }
        }
    }
}