using BookStore.Domain.Interfaces;
using System;
using System.Collections.Generic;
using System.Text;

namespace BookStore.Application.Books.Handlers
{
    public class DeleteBookHandler
    {
        private readonly IBookRepository _repository;

        public DeleteBookHandler(IBookRepository repository)
        {
            _repository = repository;
        }

        public async Task<bool> HandleAsync(Guid id)
        {
            var book = await _repository.GetByIdAsync(id);

            if (book is null)
                return false;

            await _repository.DeleteAsync(id);
            return true;
        }
    }
}
