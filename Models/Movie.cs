namespace MovieReview.Models
{
    public class Movie
    {
        public Guid Id { get; set; }= Guid.NewGuid();
        public string Name { get; set; }=string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Author {  get; set; } = string.Empty;
        public string MainCharacter {  get; set; } = string.Empty;
        public decimal? Imdb { get; set; }
        public List<Comment> Comments { get; set; }=new List<Comment>();
    }
}
