import type { Book, CreateBookDto, UpdateBookDto } from "../types/book";
import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface Props {
  open: boolean;
  onClose: () => void;
  onSave: (dto: CreateBookDto | UpdateBookDto) => void;
  book?: Book | null;
}

export default function BookDialog({ open, onClose, onSave, book }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  useEffect(() => {
    if (book) {
      setTitle(book.title);
      setAuthor(book.author);
      setDescription(book.description);
      setPrice(book.price.toString());
      setStock(book.stock.toString());
    } else {
      setTitle("");
      setAuthor("");
      setDescription("");
      setPrice("");
      setStock("");
    }
  }, [book, open]);

  const handleSave = () => {
    onSave({
      title,
      author,
      description,
      price: parseFloat(price),
      stock: parseInt(stock),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{book ? "Редагувати книгу" : "Створити книгу"}</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div>
            <Label>Назва</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <Label>Автор</Label>
            <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>
          <div>
            <Label>Опис</Label>
            <Input value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
          <div>
            <Label>Ціна</Label>
            <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
          <div>
            <Label>Кількість</Label>
            <Input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose}>Скасувати</Button>
            <Button onClick={handleSave}>Зберегти</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}