import type { Book, CreateBookDto, UpdateBookDto } from "../types/book";

const API_URL = "https://localhost:7075/api/Books";

export const booksApi = {
  getAll: async (): Promise<Book[]> => {
    const response = await fetch(API_URL);
    return response.json();
  },

  getById: async (id: string): Promise<Book> => {
    const response = await fetch(`${API_URL}/${id}`);
    return response.json();
  },

  create: async (dto: CreateBookDto): Promise<Book> => {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
    return response.json();
  },

  update: async (id: string, dto: UpdateBookDto): Promise<Book> => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
    return response.json();
  },

  delete: async (id: string): Promise<void> => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
  },
};