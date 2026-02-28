namespace MovieReview.Models
{
    public class Comment
    {
        public Guid Id { get; set; }= Guid.NewGuid();
        public string Title { get; set; } = string.Empty;
        public string Text { get; set; } = string.Empty;

        public Guid MovieId { get; set; }
        public Movie Movie { get; set; } = null!;
    }
}
