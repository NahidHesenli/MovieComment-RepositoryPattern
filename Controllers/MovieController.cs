using Microsoft.AspNetCore.Mvc;
using MovieReview.Dtos.MovieDtos;
using MovieReview.Interfaces;
using MovieReview.Mappers;
using MovieReview.Models;

namespace MovieReview.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MovieController : ControllerBase
    {
        private readonly IMovieRepository _movieRepo;
        public MovieController(IMovieRepository movieRepo)
        {
            _movieRepo = movieRepo;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var movies = (await _movieRepo.GetAllMoviesAsync()).Select(x=>x.toMovieResponseDto());
            return Ok(movies);
        }
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            var movie = await _movieRepo.GetMovieByIdAsync(id);
            if(movie == null)
            {
                return NotFound("Movie Not Found");
            }
            else
            {
                return Ok(movie.toMovieResponseDto());
            }
        }
        [HttpPost]
        public async Task<IActionResult> MovieCreate([FromBody]MovieRequestDto movieRequestDto)
        {
            var createdmovie = movieRequestDto.toMovieRequestDto();
            var moviecheck = await _movieRepo.GetMovieByNameAsync(movieRequestDto.Name);
            if(moviecheck != null)
            {
                return BadRequest("Movie Already Exist");
            }
            else
            {
                await _movieRepo.AddMovieAsync(createdmovie);
                await _movieRepo.Savechangesasync();
                return CreatedAtAction(nameof(GetById), new { Id = createdmovie.Id }, createdmovie.toMovieResponseDto());
            }
        }
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateMovie([FromRoute]Guid id, [FromBody]MovieUpdateDto updated)
        {
            Movie movie = await _movieRepo.GetMovieByIdAsync(id);
            var moviecheck = await _movieRepo.GetMovieByNameAsync(updated.Name);
            if(movie == null)
            {
                return BadRequest("Movie Not Found");
            }
            else if (moviecheck != null)
            {
                return BadRequest("Movie Already Exist");
            }
            else
            {
                movie.Name= updated.Name;
                movie.Description= updated.Description;
                movie.Author= updated.Author;
                movie.MainCharacter= updated.MainCharacter;
                movie.Imdb = updated.Imdb;
                await _movieRepo.Savechangesasync();
                return Ok(movie.toMovieResponseDto());
            }
        }
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete([FromRoute]Guid id)
        {
            var delete = await _movieRepo.RemoveAsync(id);
            if(delete == null)
            {
                return BadRequest("Movie Not Found");
            }
            else
            {
                await _movieRepo.Savechangesasync();
                return NoContent();
            }
        }
    }
}
