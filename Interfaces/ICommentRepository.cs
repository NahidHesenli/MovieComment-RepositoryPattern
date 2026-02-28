using MovieReview.Models;

namespace MovieReview.Interfaces
{
    public interface ICommentRepository
    {
        Task<List<Comment>> GetCommentsAsync();
        Task<Comment?> GetCommentById(Guid id);
        Task AdCommentAsync(Comment comment);
        Task Savechangesasync();
        Task<Comment?> DeleteAsync(Guid id);
        Task<Movie?> GetMovieAsync(Guid id);
    }
}
