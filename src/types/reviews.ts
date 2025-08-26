export interface Review {
  id?: number;
  authorId?: number;
  providerId?: number | null;
  serviceId?: number | null;
  orderId?: number | null;
  rating?: number | null;
  name: string,
  text: string | null;
  date?: string; // Or Date object, depending on your API response
}
