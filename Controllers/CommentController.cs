using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MovieReview.Data;
using MovieReview.Dtos.CommentDtos;
using MovieReview.Interfaces;
using MovieReview.Mappers;

namespace MovieReview.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentController : ControllerBase
    {
        private readonly ICommentRepository _commentRepo;
        public CommentController(ICommentRepository commentRepo)
        {
            _commentRepo = commentRepo;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var comments = (await _commentRepo.GetCommentsAsync()).Select(x=>x.toCommentResponseDto()).ToList();
            return Ok(comments);
        }
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById([FromRoute]Guid id)
        {
            var comment = await _commentRepo.GetCommentById(id);
            if (comment == null)
            {
                return NotFound("Comment Not Found");
            }
            else
            {
                return Ok(comment.toCommentResponseDto());
            }
        }
        [HttpPost]
        public async Task<IActionResult> CommentCreate([FromBody] CommentRequestDto comment)
        {
            var moviecheck = await _commentRepo.GetMovieAsync(comment.MovieId);
            if (moviecheck == null)
            {
                return BadRequest("Movie Not Found");
            }
            else
            {
                var created = comment.toCommentRequestDto();
                await _commentRepo.AdCommentAsync(created);
                await _commentRepo.Savechangesasync();
                return CreatedAtAction(nameof(GetById), new { id = created.Id }, created.toCommentResponseDto());
            }
        }
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateComment([FromRoute]Guid id, [FromBody] CommentUpdateDto updatedcomment)
        {
            var change = await _commentRepo.GetCommentById(id);
            var moviecheck = await _commentRepo.GetMovieAsync(updatedcomment.MovieId);
            if (change == null)
            {
                return BadRequest("Comment Not Found");
            }
            else if (moviecheck == null)
            {
                return BadRequest("Movie Not Found");
            }
            else
            {
                change.Title = updatedcomment.Title;
                change.Text = updatedcomment.Text;
                change.MovieId = updatedcomment.MovieId;
                await _commentRepo.Savechangesasync();
                return Ok(change.toCommentResponseDto());
            }
        }
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete([FromRoute]Guid id)
        {
            var deleted = await _commentRepo.DeleteAsync(id);
            if (deleted == null)
            {
                return NotFound("Comment Doesn't Exist");
            }
            else
            {
                await _commentRepo.Savechangesasync();
                return NoContent();
            }
        }
    }
}
