using MovieReview.Dtos.CommentDtos;
using MovieReview.Models;

namespace MovieReview.Mappers
{
    public static class CommentMapper
    {
        public static Comment toCommentRequestDto(this CommentRequestDto comment)
        {
            return new Comment
            {
                Title= comment.Title,
                Text= comment.Text,
                MovieId= comment.MovieId,
            };
        }
        public static CommentResponseDto toCommentResponseDto(this Comment comment)
        {
            return new CommentResponseDto
            {
                Id = comment.Id,
                Title = comment.Title,
                Text = comment.Text,
                MovieId= comment.MovieId,
            };
        }
        public static void toCommentUpdateDto(this CommentUpdateDto comment,Comment comuent)
        {
            comuent.Title= comment.Title;
            comuent.Text= comment.Text;
            comuent.MovieId= comment.MovieId;
        }
    }
}
