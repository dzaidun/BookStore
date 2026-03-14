import { useEffect, useState } from "react";
import type { Book, CreateBookDto, UpdateBookDto } from "../types/book";
import { booksApi } from "../api/booksApi";
import BookDialog from "./BookDialog";
import { Button } from "./ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export default function BooksTable() {
  const [books, setBooks] = useState<Book[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    const data = await booksApi.getAll();
    setBooks(data);
  };

  const handleCreate = () => {
    setSelectedBook(null);
    setDialogOpen(true);
  };

  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    await booksApi.delete(id);
    await loadBooks();
  };

  const handleSave = async (dto: CreateBookDto | UpdateBookDto) => {
    if (selectedBook) {
      await booksApi.update(selectedBook.id, dto);
    } else {
      await booksApi.create(dto);
    }
    setDialogOpen(false);
    await loadBooks();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Книги</h1>
        <Button onClick={handleCreate}>+ Створити</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Назва</TableHead>
            <TableHead>Автор</TableHead>
            <TableHead>Опис</TableHead>
            <TableHead>Ціна</TableHead>
            <TableHead>Кількість</TableHead>
            <TableHead>Дії</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {books.map((book) => (
            <TableRow key={book.id}>
              <TableCell>{book.title}</TableCell>
              <TableCell>{book.author}</TableCell>
              <TableCell>{book.description}</TableCell>
              <TableCell>{book.price}</TableCell>
              <TableCell>{book.stock}</TableCell>
              <TableCell className="flex gap-2">
                <Button variant="outline" onClick={() => handleEdit(book)}>
                  Редагувати
                </Button>
                <Button variant="destructive" onClick={() => handleDelete(book.id)}>
                  Видалити
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <BookDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        book={selectedBook}
      />
    </div>
  );
}