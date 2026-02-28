using MovieReview.Dtos.MovieDtos;
using MovieReview.Models;

namespace MovieReview.Mappers
{
    public static class MovieMapper
    {
        public static Movie toMovieRequestDto(this MovieRequestDto movie)
        {
            return new Movie
            {
                Name = movie.Name,
                Description = movie.Description,
                Author = movie.Author,
                MainCharacter = movie.MainCharacter,
                Imdb = movie.Imdb,
            };
        }
        public static MovieResponseDto toMovieResponseDto(this Movie movie)
        {
            return new MovieResponseDto
            {
                Id = movie.Id,
                Name = movie.Name,
                Author = movie.Author,
                MainCharacter= movie.MainCharacter,
                Imdb = movie.Imdb,
                Comments = movie.Comments.Select(c => c.toCommentResponseDto()).ToList(),
            };
        }
        public static void toMovieUpdateDto(this Movie movie,MovieUpdateDto update)
        {
            movie.Name = update.Name;
            movie.Description = update.Description;
            movie.Author = update.Author;
            movie.MainCharacter = update.MainCharacter;
            movie.Imdb = update.Imdb;
        }
    }
}
