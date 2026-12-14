import { GoogleBookIdentifier } from '../interfaces/google-books-reponse.interface.js';

export class BookDto {
  googleBookId: string;
  title: string;
  authors: string[];
  publishedDate: string;
  pageCount?: number;
  imageLinks?: {
    thumbnail?: string;
  };
}

export class BookDetailedDto extends BookDto {
  subtitle?: string;
  description?: string;
  industryIdentifiers?: GoogleBookIdentifier[];
}
