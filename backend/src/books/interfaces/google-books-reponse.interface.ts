export interface GoogleBooksReponse {
  totalItems: number;
  items?: GoogleBook[];
}

export interface GoogleBook {
  id: string;
  volumeInfo: {
    title: string;
    subtitle?: string;
    description?: string;
    authors: string[];
    pageCount?: number;
    publishedDate?: string;
    imageLinks?: {
      thumbnail?: string;
      small?: string;
      medium?: string;
    };
    industryIdentifiers?: GoogleBookIdentifier[];
  };
}

export interface GoogleBookIdentifier {
  type: string;
  identifier: string;
}
