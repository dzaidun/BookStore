using BookStore.Application.DTOs;
using BookStore.Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace BookStore.Application.Books.Handlers
{
    public class UpdateBookHandler
    {
        private readonly IBookRepository _repository;

        public UpdateBookHandler(IBookRepository repository)
        {
            _repository = repository;
        }

        public async Task<BookDto?> HandleAsync(Guid id, UpdateBookDto dto)
        {
            var book = await _repository.GetByIdAsync(id);

            if (book is null)
                return null;

            book.Title = dto.Title;
            book.Author = dto.Author;
            book.Description = dto.Description;
            book.Price = dto.Price;
            book.Stock = dto.Stock;

            await _repository.UpdateAsync(book);

            return new BookDto
            {
                Id = book.Id,
                Title = book.Title,
                Author = book.Author,
                Description = book.Description,
                Price = book.Price,
                Stock = book.Stock,
                CreatedAt = book.CreatedAt
            };
        }
    }
}
