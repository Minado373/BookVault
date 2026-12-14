import {
  BadRequestException,
  Controller,
  Get,
  Param,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service.js';
import { BookDetailedDto, BookDto } from './dto/search-book.dto.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  getBooks(@Query('q') query: string): Promise<BookDto[]> {
    if (!query) {
      throw new BadRequestException('Query parameter q is required!');
    }
    return this.booksService.getBooks(query);
  }

  @Get(':bookId')
  getBook(@Param('bookId') id: string): Promise<BookDetailedDto> {
    return this.booksService.getBook(id);
  }
}
