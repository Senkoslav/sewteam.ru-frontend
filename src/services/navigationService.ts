import api from '@/api/axios'

export interface AdminNavItem {
  id: number
  title: string
  route: string
  enabled: boolean
}

const API_BASE_URL = '/api/admin/navigation'

export const navigationService = {
  async getItems(): Promise<AdminNavItem[]> {
    const { data } = await api.get<AdminNavItem[]>(API_BASE_URL)
    return data
  },

  async updateItem(item: AdminNavItem): Promise<AdminNavItem> {
    const { data } = await api.put<AdminNavItem>(`${API_BASE_URL}/${item.id}`, item)
    return data
  },

  async updateOrder(routes: string[]): Promise<void> {
    await api.put(`${API_BASE_URL}/order`, routes)
  },
}
