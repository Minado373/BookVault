import { Module } from '@nestjs/common';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';
import { LoggerService } from '../utils/logger.service.js';

@Module({
  controllers: [BooksController],
  providers: [BooksService, LoggerService],
})
export class BooksModule {}
