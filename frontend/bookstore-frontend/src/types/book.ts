export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  stock: number;
  createdAt: string;
}

export interface CreateBookDto {
  title: string;
  author: string;
  description: string;
  price: number;
  stock: number;
}

export interface UpdateBookDto {
  title: string;
  author: string;
  description: string;
  price: number;
  stock: number;
}