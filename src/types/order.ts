export interface Order {
  id: number
  clientId: number
  providerId: number | null
  company?: string
  serviceId: number
  service?: string
  status: string
  paymentStatus: string
  additionalInfo: string
  orderDate: string
}
