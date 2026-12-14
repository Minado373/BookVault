import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { BookDetailedDto, BookDto } from './dto/search-book.dto.js';
import {
  GoogleBook,
  GoogleBooksReponse,
} from './interfaces/google-books-reponse.interface.js';
import { LoggerService } from '../utils/logger.service.js';

@Injectable()
export class BooksService {
  constructor(private readonly logger: LoggerService) {}
  async getBooks(query: string): Promise<BookDto[]> {
    const url = new URL(`${process.env.GOOGLE_API_URL}/volumes`);

    url.searchParams.set('q', query);
    url.searchParams.set('key', process.env.GOOGLE_BOOKS_API_KEY!);

    this.logger.log(`BOOKS: ${url}`);
    const response = await fetch(url);

    if (!response.ok) {
      throw new InternalServerErrorException(
        'Failed to fetch books from Google Books API',
      );
    }

    const books: GoogleBooksReponse = await response.json();

    return (books.items ?? []).map((book) => this.buildBookDto(book));
  }

  async getBook(bookId: string): Promise<BookDetailedDto> {
    const url = new URL(`${process.env.GOOGLE_API_URL}/volumes/${bookId}`);
    url.searchParams.set('key', process.env.GOOGLE_BOOKS_API_KEY!);
    this.logger.log(`BOOK: ${url}`);
    const response = await fetch(url);

    if (!response.ok) {
      throw new InternalServerErrorException(
        `Failed to fetch a book with given ID: ${bookId}`,
      );
    }

    const book: GoogleBook = await response.json();

    return this.buildBookDto(book, true);
  }

  private buildBookDto(
    book: GoogleBook,
    isDetailed: boolean = false,
  ): BookDto | BookDetailedDto {
    const bookDto = {
      googleBookId: book.id,
      title: book.volumeInfo.title,
      authors: book.volumeInfo.authors,
      pageCount: book.volumeInfo.pageCount ?? 0,
      publishedDate: book.volumeInfo.publishedDate ?? 'Unknown',
      imageLinks: book.volumeInfo.imageLinks ?? {},
    };

    if (isDetailed) {
      return {
        ...bookDto,
        subtitle: book.volumeInfo.subtitle ?? 'No subtitle',
        description: book.volumeInfo.description ?? 'No description',
        industryIdentifiers: book.volumeInfo.industryIdentifiers ?? [],
      };
    }
    return bookDto;
  }
}
