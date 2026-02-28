using MovieReview.Dtos.CommentDtos;
using MovieReview.Models;

namespace MovieReview.Dtos.MovieDtos
{
    public class MovieResponseDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string MainCharacter { get; set; } = string.Empty;
        public decimal? Imdb { get; set; }
        public List<CommentResponseDto> Comments { get; set; } = new();
    }
}
