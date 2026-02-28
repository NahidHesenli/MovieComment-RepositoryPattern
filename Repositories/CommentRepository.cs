using Microsoft.EntityFrameworkCore;
using MovieReview.Data;
using MovieReview.Interfaces;
using MovieReview.Models;
namespace MovieReview.Repositories
{
    public class CommentRepository:ICommentRepository
    {
        private readonly ApplicationDBContext _context;
        public CommentRepository(ApplicationDBContext context)
        {
            _context = context;
        }
        public async Task<List<Comment>> GetCommentsAsync()
        {
            var comments=await _context.Comments.AsNoTracking().ToListAsync();
            return comments;
        }
        public async Task<Comment?> GetCommentById(Guid id)
        {
            var comment=await _context.Comments.FirstOrDefaultAsync(x=>x.Id==id);
            return comment;
        }
        public async Task AdCommentAsync(Comment comment)
        {
            await _context.Comments.AddAsync(comment);
        }
        public async Task<Comment?> DeleteAsync(Guid id)
        {
            var deleted = await _context.Comments.FindAsync(id);
            if (deleted == null)
            {
                return null;
            }
            else
            {
                _context.Comments.Remove(deleted);
                return deleted;
            }
        }
        public async Task Savechangesasync()
        {
            await _context.SaveChangesAsync();
        }
        public async Task<Movie?> GetMovieAsync(Guid id)
        {
            var movie=await _context.Movies.FindAsync(id);
            return movie;
        }
    }
}
