using MovieReview.Models;

namespace MovieReview.Dtos.CommentDtos
{
    public class CommentRequestDto
    {
        public string Title { get; set; }=string.Empty;
        public string Text { get; set; } = string.Empty;

        public Guid MovieId { get; set; }
    }
}
