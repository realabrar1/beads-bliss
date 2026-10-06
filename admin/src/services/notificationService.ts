import { apiClient } from './apiClient';

export interface StoreNotificationItem {
  id: string | number;
  type: 'order' | 'stock' | 'user' | 'payment';
  title: string;
  description: string;
  time: string;
  link?: string;
  isRead: boolean;
}

export interface NotificationsPayload {
  success: boolean;
  data: any[];
  unread_count: number;
}

export const notificationService = {
  async getNotifications(): Promise<StoreNotificationItem[]> {
    try {
      const res = await apiClient.get<NotificationsPayload>('/admin/notifications');
      const items = Array.isArray(res.data)
        ? res.data
        : (Array.isArray((res as any).data?.data) ? (res as any).data.data : []);

      if (items.length > 0) {
        return items.map((item: any) => ({
          id: item.id,
          type: item.type || 'order',
          title: item.title,
          description: item.message || item.description || '',
          time: item.created_at ? new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now',
          link: item.link || '/dashboard/orders',
          isRead: Boolean(item.is_read),
        }));
      }
      return [];
    } catch (err) {
      console.warn('notificationService.getNotifications failed:', err);
      return [];
    }
  },

  async markAllAsRead(): Promise<boolean> {
    try {
      await apiClient.post('/admin/notifications/mark-all-read');
      return true;
    } catch (err) {
      return false;
    }
  },

  async markAsRead(id: string | number): Promise<boolean> {
    try {
      await apiClient.post(`/admin/notifications/${id}/mark-read`);
      return true;
    } catch (err) {
      return false;
    }
  },

  async clearAll(): Promise<boolean> {
    try {
      await apiClient.delete('/admin/notifications');
      return true;
    } catch (err) {
      return false;
    }
  }
};
