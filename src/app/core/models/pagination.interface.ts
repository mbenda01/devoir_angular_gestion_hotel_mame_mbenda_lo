export interface Pagination<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  pageArray: number[];
  size: number;
  number: number;
  numberOfElements: number;
  first: boolean;
  last: boolean;
}
