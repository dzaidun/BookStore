using BookStore.Application.Books.Handlers;
using BookStore.Application.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace BookStore.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BooksController : ControllerBase
    {
        private readonly GetAllBooksHandler _getAllBooksHandler;
        private readonly GetBookByIdHandler _getBookByIdHandler;
        private readonly CreateBookHandler _createBookHandler;
        private readonly UpdateBookHandler _updateBookHandler;
        private readonly DeleteBookHandler _deleteBookHandler;

        public BooksController(
            GetAllBooksHandler getAllBooksHandler,
            GetBookByIdHandler getBookByIdHandler,
            CreateBookHandler createBookHandler,
            UpdateBookHandler updateBookHandler,
            DeleteBookHandler deleteBookHandler)
        {
            _getAllBooksHandler = getAllBooksHandler;
            _getBookByIdHandler = getBookByIdHandler;
            _createBookHandler = createBookHandler;
            _updateBookHandler = updateBookHandler;
            _deleteBookHandler = deleteBookHandler;
        }

        [HttpGet]
        public async Task<ActionResult<List<BookDto>>> GetAll()
        {
            var books = await _getAllBooksHandler.HandleAsync();
            return Ok(books);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<BookDto>> GetById(Guid id)
        {
            var book = await _getBookByIdHandler.HandleAsync(id);

            if (book is null)
                return NotFound();

            return Ok(book);
        }

        [HttpPost]
        public async Task<ActionResult<BookDto>> Create([FromBody] CreateBookDto dto)
        {
            var book = await _createBookHandler.HandleAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = book.Id }, book);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<BookDto>> Update(Guid id, [FromBody] UpdateBookDto dto)
        {
            var book = await _updateBookHandler.HandleAsync(id, dto);

            if (book is null)
                return NotFound();

            return Ok(book);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var result = await _deleteBookHandler.HandleAsync(id);

            if (!result)
                return NotFound();

            return NoContent();
        }
    }
}
