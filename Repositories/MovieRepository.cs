using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;
using MovieReview.Data;
using MovieReview.Interfaces;
using MovieReview.Models;

namespace MovieReview.Repositories
{
    public class MovieRepository:IMovieRepository
    {
        private readonly ApplicationDBContext _context;
        public MovieRepository(ApplicationDBContext context)
        {
            _context = context;
        }

        public async Task AddMovieAsync(Movie movie)
        {
            await _context.Movies.AddAsync(movie);
        }

        public async Task<Movie?> GetMovieByIdAsync(Guid id)
        {
            var movie =await _context.Movies.Include(x=>x.Comments).FirstOrDefaultAsync(x=>x.Id==id);
            return movie;
        }

        public async Task<Movie?> GetMovieByNameAsync(string Name)
        {
            var movie = await _context.Movies.FirstOrDefaultAsync(x => EF.Functions.ILike(x.Name, Name));
            return movie;
        }

        public async Task<Movie?> RemoveAsync(Guid id)
        {
            var deleted = await _context.Movies.FindAsync(id);
            if(deleted == null)
            {
                return null;
            }
            else
            {
                _context.Movies.Remove(deleted);
                return deleted;
            }
        }

        public async Task Savechangesasync()
        {
            await _context.SaveChangesAsync();
        }

        public async Task<List<Movie>>  GetAllMoviesAsync()
        {
            var movies =await _context.Movies.Include(x=>x.Comments).AsNoTracking().ToListAsync();
            return movies;
        }
    }
}
