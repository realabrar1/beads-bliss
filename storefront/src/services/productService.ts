import { apiClient } from './apiClient';
import { ApiResponse, Product } from '@/types';
import { getDemoProducts, getDemoProductBySlug, DEMO_PRODUCTS } from '@/data/demoCatalog';

export interface SearchSuggestion {
  id: number;
  name: string;
  slug: string;
  price: number;
  mrp: number;
  category_name: string;
  image_url?: string | null;
}

export interface ProductReviewItem {
  id: number;
  product_id: number;
  reviewer_name: string;
  rating: number;
  title?: string;
  comment: string;
  is_verified_purchase: boolean;
  created_at: string;
  images?: string[];
}

export interface ProductReviewsData {
  average_rating: number;
  total_reviews: number;
  rating_breakdown: {
    '5': number;
    '4': number;
    '3': number;
    '2': number;
    '1': number;
  };
  reviews: ProductReviewItem[];
}

export interface ReviewEligibilityData {
  can_review: boolean;
  reason?: string;
  message?: string;
  order_id?: number;
  already_reviewed?: boolean;
}

export const productService = {
  async getProducts(params?: {
    page?: number;
    search?: string;
    category_slug?: string;
    sort?: string;
    min_price?: number;
    max_price?: number;
    gender?: string;
    is_featured?: boolean;
  }): Promise<ApiResponse<Product[]> & { related_products?: Product[] }> {
    let query = `?page=${params?.page || 1}`;
    if (params?.search) query += `&search=${encodeURIComponent(params.search)}`;
    if (params?.category_slug) query += `&category_slug=${encodeURIComponent(params.category_slug)}`;
    if (params?.sort) query += `&sort=${encodeURIComponent(params.sort)}`;
    if (params?.min_price) query += `&min_price=${params.min_price}`;
    if (params?.max_price) query += `&max_price=${params.max_price}`;
    if (params?.gender) query += `&gender=${encodeURIComponent(params.gender)}`;
    if (params?.is_featured) query += `&is_featured=1`;

    try {
      const res = await apiClient<Product[]>(`/products${query}`);
      if (res?.success && Array.isArray(res.data)) {
        return res;
      }
    } catch {
      // Fallback to demo products when backend is unreachable
    }
    return {
      success: true,
      data: getDemoProducts(params),
      related_products: DEMO_PRODUCTS.slice(0, 4),
    };
  },

  async getSearchSuggestions(query: string): Promise<ApiResponse<SearchSuggestion[]>> {
    if (!query.trim()) return { success: true, data: [] };
    try {
      const res = await apiClient<SearchSuggestion[]>(`/products/suggestions?q=${encodeURIComponent(query)}`);
      if (res?.success && Array.isArray(res.data)) {
        return res;
      }
    } catch {
      // Fallback to demo search suggestions
    }
    const matches = getDemoProducts({ search: query }).slice(0, 5).map((p) => ({
      id: p.id,
      name: p.name,
      slug: p.slug,
      price: p.price || 0,
      mrp: p.mrp || p.price || 0,
      category_name: p.category?.name || 'Jewellery',
      image_url: p.images?.[0]?.image_url || null,
    }));
    return { success: true, data: matches };
  },

  async getProductBySlug(slug: string): Promise<ApiResponse<Product>> {
    try {
      const res = await apiClient<Product>(`/products/${encodeURIComponent(slug)}`);
      if (res?.success && res.data) {
        return res;
      }
    } catch {
      // Fallback to demo product when backend is unreachable
    }
    const demo = getDemoProductBySlug(slug);
    if (demo) {
      return { success: true, data: demo };
    }
    return {
      success: false,
      message: 'Product not found.',
      data: undefined as any,
    };
  },

  async getProductReviews(productId: number, page = 1): Promise<ApiResponse<ProductReviewsData>> {
    return apiClient<ProductReviewsData>(`/products/${productId}/reviews?page=${page}`);
  },

  async checkReviewEligibility(productId: number): Promise<ApiResponse<ReviewEligibilityData>> {
    return apiClient<ReviewEligibilityData>(`/products/${productId}/review-eligibility`);
  },

  async submitProductReview(formData: FormData): Promise<ApiResponse<any>> {
    const token = typeof window !== 'undefined' ? (localStorage.getItem('beadsbliss_customer_token') || localStorage.getItem('femmeera_customer_token')) : null;
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api/v1';

    const res = await fetch(`${API_BASE_URL}/customer/reviews`, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: formData,
    });

    const data = await res.json();
    return data;
  },
};
