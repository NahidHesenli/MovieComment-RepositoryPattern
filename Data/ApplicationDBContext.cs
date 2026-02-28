using Microsoft.EntityFrameworkCore;
using MovieReview.Models;
using System.Security.Cryptography.X509Certificates;

namespace MovieReview.Data
{
    public class ApplicationDBContext:DbContext
    {
        public ApplicationDBContext(DbContextOptions options):base(options)
        {
            
        }
        public DbSet<Movie> Movies { get; set; }
        public DbSet<Comment> Comments { get; set; }
        
    }
}
