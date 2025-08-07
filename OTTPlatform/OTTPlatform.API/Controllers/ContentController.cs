using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OTTPlatform.API.DTOs;
using OTTPlatform.API.Services;
using System.Security.Claims;

namespace OTTPlatform.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContentController : ControllerBase
    {
        private readonly IContentService _contentService;

        public ContentController(IContentService contentService)
        {
            _contentService = contentService;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ContentListDto>>> GetAllContent()
        {
            var userId = GetCurrentUserId();
            var content = await _contentService.GetAllContentAsync(userId);
            return Ok(content);
        }

        [HttpGet("featured")]
        public async Task<ActionResult<IEnumerable<ContentListDto>>> GetFeaturedContent()
        {
            var userId = GetCurrentUserId();
            var content = await _contentService.GetFeaturedContentAsync(userId);
            return Ok(content);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ContentDto>> GetContentById(int id)
        {
            var userId = GetCurrentUserId();
            var content = await _contentService.GetContentByIdAsync(id, userId);
            
            if (content == null)
            {
                return NotFound();
            }

            return Ok(content);
        }

        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<ContentListDto>>> SearchContent([FromQuery] string q)
        {
            if (string.IsNullOrWhiteSpace(q))
            {
                return BadRequest("Search query is required");
            }

            var userId = GetCurrentUserId();
            var content = await _contentService.SearchContentAsync(q, userId);
            return Ok(content);
        }

        [HttpGet("history")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<WatchHistoryDto>>> GetWatchHistory()
        {
            var userId = GetCurrentUserId();
            if (!userId.HasValue)
            {
                return Unauthorized();
            }

            var history = await _contentService.GetWatchHistoryAsync(userId.Value);
            return Ok(history);
        }

        [HttpPost("watch-progress")]
        [Authorize]
        public async Task<IActionResult> UpdateWatchProgress([FromBody] UpdateWatchProgressDto dto)
        {
            var userId = GetCurrentUserId();
            if (!userId.HasValue)
            {
                return Unauthorized();
            }

            var success = await _contentService.UpdateWatchProgressAsync(userId.Value, dto);
            if (!success)
            {
                return BadRequest("Failed to update watch progress");
            }

            return Ok(new { message = "Watch progress updated successfully" });
        }

        [HttpPost("{id}/favorite")]
        [Authorize]
        public async Task<IActionResult> ToggleFavorite(int id)
        {
            var userId = GetCurrentUserId();
            if (!userId.HasValue)
            {
                return Unauthorized();
            }

            var success = await _contentService.ToggleFavoriteAsync(userId.Value, id);
            if (!success)
            {
                return BadRequest("Failed to toggle favorite");
            }

            return Ok(new { message = "Favorite status updated successfully" });
        }

        [HttpGet("favorites")]
        [Authorize]
        public async Task<ActionResult<IEnumerable<ContentListDto>>> GetFavorites()
        {
            var userId = GetCurrentUserId();
            if (!userId.HasValue)
            {
                return Unauthorized();
            }

            var favorites = await _contentService.GetFavoritesAsync(userId.Value);
            return Ok(favorites);
        }

        private int? GetCurrentUserId()
        {
            var userIdClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (userIdClaim != null && int.TryParse(userIdClaim, out var userId))
            {
                return userId;
            }
            return null;
        }
    }
}