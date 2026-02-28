using MovieReview.Models;

namespace MovieReview.Dtos.MovieDtos
{
    public class MovieRequestDto
    {
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Author { get; set; } = string.Empty;
        public string MainCharacter { get; set; } = string.Empty;
        public decimal? Imdb { get; set; }
    }
}
