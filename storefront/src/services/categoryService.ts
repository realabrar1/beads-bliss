import { apiClient } from './apiClient';
import { ApiResponse, Category } from '@/types';
import { DEMO_CATEGORIES } from '@/data/demoCatalog';

export const categoryService = {
  async getCategories(): Promise<ApiResponse<Category[]>> {
    try {
      const res = await apiClient<Category[]>('/categories');
      if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
        return res;
      }
    } catch {
      // Fallback to demo categories when backend is unreachable
    }
    return { success: true, data: DEMO_CATEGORIES };
  }
};
