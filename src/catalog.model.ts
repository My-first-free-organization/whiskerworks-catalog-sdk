export interface Catalog {
  id: string;
  createdAt: Date;
  status: 'active' | 'archived';
}
