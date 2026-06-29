export type TableActionColor = 'primary' | 'accent' | 'warn';

export interface TableAction<T> {
  id: string;
  label: string;
  icon: string;
  color?: TableActionColor;
  handler?: (row: T) => void;
}
