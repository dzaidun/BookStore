using BookStore.Application.DTOs;
using BookStore.Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace BookStore.Application.Books.Handlers
{
    public class GetBookByIdHandler
    {
        private readonly IBookRepository _repository;

        public GetBookByIdHandler(IBookRepository repository)
        {
            _repository = repository;
        }

        public async Task<BookDto?> HandleAsync(Guid id)
        {
            var book = await _repository.GetByIdAsync(id);

            if (book is null)
                return null;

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
