using MovieReview.Models;

namespace MovieReview.Interfaces
{
    public interface IMovieRepository
    {
        Task<List<Movie>> GetAllMoviesAsync();
        Task<Movie?> GetMovieByIdAsync(Guid id);
        Task<Movie?> GetMovieByNameAsync(string Name);
        Task AddMovieAsync(Movie movie);
        Task Savechangesasync();
        Task<Movie?> RemoveAsync(Guid id);

    }
}
