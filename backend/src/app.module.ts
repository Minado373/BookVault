import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { BooksModule } from './books/books.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [BooksModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
