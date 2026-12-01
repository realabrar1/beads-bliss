'use client';

import React, { useEffect, useState } from 'react';
import {
  Gift,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  Sparkles,
  Save,
  PackageCheck,
  Settings,
  Eye,
  EyeOff,
  Upload,
  Lock,
  Globe,
  Loader2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { apiClient } from '@/services/apiClient';
import { mediaService } from '@/services/mediaService';

interface CampaignData {
  id: number;
  name: string;
  description?: string;
  min_order_amount: number;
  online_payment_eligible: boolean;
  cod_eligible_above_threshold: boolean;
  max_gifts_per_order: number;
  start_at?: string;
  end_at?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

interface AnalyticsData {
  total_gifts_claimed: number;
  remaining_stock: number;
  total_configured_gifts: number;
}

interface FreeGiftItemData {
  id: number;
  product_id: number;
  variant_id?: number;
  gift_title?: string;
  description?: string;
  display_image_url?: string;
  gift_stock: number;
  claimed_count: number;
  status: 'ACTIVE' | 'INACTIVE';
  product?: {
    id: number;
    name: string;
    sku?: string;
    base_price?: number;
    is_free_gift_only?: boolean;
    images?: { image_url: string; is_primary: boolean }[];
    variants?: { price: number; mrp: number }[];
  };
}

interface ProductOption {
  id: number;
  name: string;
  base_price?: number;
  price?: number;
  is_free_gift_only?: boolean;
}

export default function AdminFreeGiftsPage() {
  const [campaign, setCampaign] = useState<CampaignData | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [giftItems, setGiftItems] = useState<FreeGiftItemData[]>([]);
  const [allProducts, setAllProducts] = useState<ProductOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingCampaign, setSavingCampaign] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Add Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [creationMode, setCreationMode] = useState<'new' | 'existing'>('new');
  
  // Fields for New Product creation
  const [newGiftTitle, setNewGiftTitle] = useState('');
  const [newGiftDescription, setNewGiftDescription] = useState('');
  const [newGiftReferencePrice, setNewGiftReferencePrice] = useState(299);
  const [newGiftStock, setNewGiftStock] = useState(100);
  const [newGiftImageUrl, setNewGiftImageUrl] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Fields for Existing Product selection
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [existingGiftTitle, setExistingGiftTitle] = useState('');
  const [existingGiftStock, setExistingGiftStock] = useState(100);
  const [existingGiftImage, setExistingGiftImage] = useState('');
  const [isFreeGiftOnly, setIsFreeGiftOnly] = useState(true); // Default to hiding from store catalog!

  const [addingGift, setAddingGift] = useState(false);

  // Edit Item Modal State
  const [editingItem, setEditingItem] = useState<{
    id: number;
    gift_title: string;
    gift_stock: number;
    status: 'ACTIVE' | 'INACTIVE';
    is_free_gift_only: boolean;
    display_image_url?: string;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMsg({ text, type });
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const fetchFreeGiftsData = async () => {
    setLoading(true);
    try {
      const [campRes, itemsRes, prodRes] = await Promise.all([
        apiClient<{ campaign: CampaignData; analytics: AnalyticsData }>('/admin/free-gifts/campaign'),
        apiClient<FreeGiftItemData[]>('/admin/free-gifts/items'),
        apiClient<{ data: ProductOption[] }>('/admin/products?per_page=100').catch(() => ({ success: false, data: { data: [] } })),
      ]);

      if (campRes.success && campRes.data) {
        setCampaign(campRes.data.campaign);
        setAnalytics(campRes.data.analytics);
      }

      if (itemsRes.success && itemsRes.data) {
        setGiftItems(itemsRes.data);
      }

      if (prodRes.success && prodRes.data) {
        const list = Array.isArray(prodRes.data) ? prodRes.data : (prodRes.data.data || []);
        setAllProducts(list);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFreeGiftsData();
  }, []);

  const handleSaveCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campaign) return;

    setSavingCampaign(true);
    const res = await apiClient<CampaignData>('/admin/free-gifts/campaign', {
      method: 'PUT',
      body: JSON.stringify(campaign),
    });
    setSavingCampaign(false);

    if (res.success && res.data) {
      setCampaign(res.data);
      showNotification('Free gift campaign offer rules updated successfully.');
    } else {
      showNotification(res.message || 'Failed to update campaign rules.', 'error');
    }
  };

  const handleImageFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      const res = await mediaService.uploadImage(file, 'products');
      if (res.success && res.data?.url) {
        setNewGiftImageUrl(res.data.url);
        showNotification('Gift image uploaded successfully.');
      } else {
        showNotification(res.message || 'Image upload failed. Please try again.', 'error');
      }
    } catch {
      showNotification('An error occurred during image upload.', 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleAddFreeGift = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingGift(true);

    try {
      let payload: any = {};

      if (creationMode === 'new') {
        if (!newGiftTitle.trim()) {
          showNotification('Please enter a Free Gift title.', 'error');
          setAddingGift(false);
          return;
        }
        payload = {
          create_new_product: true,
          gift_title: newGiftTitle.trim(),
          description: newGiftDescription.trim(),
          gift_stock: newGiftStock,
          reference_price: newGiftReferencePrice,
          display_image_url: newGiftImageUrl.trim(),
          is_free_gift_only: true, // Guarantees this is strictly exclusive to the Free Gift section
        };
      } else {
        if (!selectedProductId) {
          showNotification('Please choose an existing product from the catalog.', 'error');
          setAddingGift(false);
          return;
        }
        payload = {
          create_new_product: false,
          product_id: selectedProductId,
          gift_title: existingGiftTitle.trim() || undefined,
          gift_stock: existingGiftStock,
          display_image_url: existingGiftImage.trim() || undefined,
          is_free_gift_only: isFreeGiftOnly,
        };
      }

      const res = await apiClient('/admin/free-gifts/items', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (res.success) {
        showNotification(
          creationMode === 'new'
            ? 'Free Gift product created and set as Exclusive (hidden from website store & arrivals).'
            : 'Catalog product assigned to Free Gifts successfully.'
        );
        setShowAddModal(false);
        // Reset form
        setNewGiftTitle('');
        setNewGiftDescription('');
        setNewGiftReferencePrice(299);
        setNewGiftStock(100);
        setNewGiftImageUrl('');
        setSelectedProductId(null);
        setExistingGiftTitle('');
        setExistingGiftStock(100);
        setExistingGiftImage('');
        setIsFreeGiftOnly(true);
        fetchFreeGiftsData();
      } else {
        showNotification(res.message || 'Failed to add free gift.', 'error');
      }
    } catch (err: any) {
      showNotification(err?.message || 'Error occurred while saving free gift.', 'error');
    } finally {
      setAddingGift(false);
    }
  };

  const handleToggleExclusivity = async (item: FreeGiftItemData) => {
    setTogglingId(item.id);
    try {
      const res = await apiClient<FreeGiftItemData>(`/admin/free-gifts/items/${item.id}/toggle-exclusivity`, {
        method: 'POST',
      });

      if (res.success && res.data) {
        const isNowExclusive = Boolean(res.data.product?.is_free_gift_only);
        showNotification(
          isNowExclusive
            ? `"${item.gift_title || item.product?.name}" is now EXCLUSIVE to Free Gifts (Hidden from website store & arrivals).`
            : `"${item.gift_title || item.product?.name}" is now visible in both website catalog and Free Gifts.`
        );
        fetchFreeGiftsData();
      } else {
        showNotification(res.message || 'Failed to toggle visibility status.', 'error');
      }
    } catch (err: any) {
      showNotification(err?.message || 'Failed to toggle visibility status.', 'error');
    } finally {
      setTogglingId(null);
    }
  };

  const handleUpdateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSavingEdit(true);
    try {
      const res = await apiClient(`/admin/free-gifts/items/${editingItem.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          gift_title: editingItem.gift_title,
          gift_stock: editingItem.gift_stock,
          status: editingItem.status,
          is_free_gift_only: editingItem.is_free_gift_only,
          display_image_url: editingItem.display_image_url,
        }),
      });

      if (res.success) {
        showNotification('Free gift item settings updated successfully.');
        setEditingItem(null);
        fetchFreeGiftsData();
      } else {
        showNotification(res.message || 'Failed to update item.', 'error');
      }
    } catch (err: any) {
      showNotification(err?.message || 'Failed to update item.', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteItem = async (id: number) => {
    if (confirm('Are you sure you want to remove this product from Free Gifts?')) {
      try {
        const res = await apiClient(`/admin/free-gifts/items/${id}`, { method: 'DELETE' });
        if (res.success) {
          showNotification('Free gift product removed successfully.');
          fetchFreeGiftsData();
        } else {
          showNotification(res.message || 'Failed to delete item.', 'error');
        }
      } catch (err: any) {
        showNotification(err?.message || 'Failed to remove free gift item.', 'error');
      }
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      
      {/* Toast Feedback Notification Banner */}
      {feedbackMsg && (
        <div
          className={`flex items-center justify-between p-4 rounded-2xl border shadow-sm transition-all animate-in fade-in slide-in-from-top-2 text-xs font-semibold ${
            feedbackMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center space-x-2">
            {feedbackMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{feedbackMsg.text}</span>
          </div>
          <button
            onClick={() => setFeedbackMsg(null)}
            className="text-gray-400 hover:text-gray-600 font-bold ml-4"
          >
            ✕
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-[#B38548] flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Free Gift & Promotional Products CMS</h1>
          </div>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Configure free gift products that customers receive at checkout. You can add exclusive free gifts that{' '}
            <strong className="text-gray-900 font-semibold">only appear in the Free Gift selection</strong> and are{' '}
            <strong className="text-gray-900 font-semibold">hidden from main website arrivals, shop & search</strong>.
          </p>
        </div>
        <button
          onClick={() => {
            setCreationMode('new');
            setShowAddModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#B38548] hover:bg-[#966C32] text-white font-bold text-xs rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Free Gift Product</span>
        </button>
      </div>

      {/* Analytics Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Gifts Claimed</span>
            <span className="text-2xl font-black text-gray-900">{analytics?.total_gifts_claimed || 0}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Orders with free gift reward</span>
          </div>
          <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
            <Gift className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Remaining Gift Stock</span>
            <span className="text-2xl font-black text-emerald-600">{analytics?.remaining_stock || 0}</span>
            <span className="text-[10px] text-gray-400 block mt-0.5">Units available across all gifts</span>
          </div>
          <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
            <PackageCheck className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Active Gift Options</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-2xl font-black text-blue-600">{giftItems.filter(i => i.status === 'ACTIVE').length}</span>
              <span className="text-[11px] px-2 py-0.5 bg-purple-50 text-purple-700 font-bold rounded-md">
                {giftItems.filter(i => i.product?.is_free_gift_only).length} Exclusive
              </span>
            </div>
            <span className="text-[10px] text-gray-400 block mt-0.5">Eligible at checkout</span>
          </div>
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Campaign Settings Form */}
      {campaign && (
        <form onSubmit={handleSaveCampaign} className="bg-white rounded-2xl border border-gray-100 shadow-xs p-6 space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center space-x-2">
              <Settings className="w-4 h-4 text-[#B38548]" />
              <h2 className="font-bold text-sm text-gray-900">Campaign Rules & Threshold Configuration</h2>
            </div>
            <span className="text-[11px] text-gray-400">Controls when free gifts unlock in customer cart/checkout</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-gray-700 mb-1">Campaign Title</label>
              <input
                type="text"
                value={campaign.name}
                onChange={(e) => setCampaign({ ...campaign, name: e.target.value })}
                required
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Minimum Order Value Threshold (₹)</label>
              <input
                type="number"
                value={campaign.min_order_amount}
                onChange={(e) => setCampaign({ ...campaign, min_order_amount: Number(e.target.value) })}
                required
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-[#B38548]"
              />
            </div>

            <div>
              <label className="block font-bold text-gray-700 mb-1">Campaign Status</label>
              <select
                value={campaign.status}
                onChange={(e) => setCampaign({ ...campaign, status: e.target.value as any })}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold"
              >
                <option value="ACTIVE">ACTIVE (Offer Live)</option>
                <option value="INACTIVE">INACTIVE (Offer Disabled)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <label className="flex items-center space-x-3 p-3 bg-amber-50/60 border border-amber-200/80 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={campaign.online_payment_eligible}
                onChange={(e) => setCampaign({ ...campaign, online_payment_eligible: e.target.checked })}
                className="rounded text-[#B38548] focus:ring-[#B38548]"
              />
              <div>
                <span className="font-bold text-amber-900 block">UPI & Card Online Payments (Prepaid)</span>
                <span className="text-[11px] text-amber-700">Eligible for free gift on all orders regardless of threshold</span>
              </div>
            </label>

            <label className="flex items-center space-x-3 p-3 bg-gray-50 border border-gray-200 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={campaign.cod_eligible_above_threshold}
                onChange={(e) => setCampaign({ ...campaign, cod_eligible_above_threshold: e.target.checked })}
                className="rounded text-[#B38548] focus:ring-[#B38548]"
              />
              <div>
                <span className="font-bold text-gray-900 block">Cash on Delivery (COD)</span>
                <span className="text-[11px] text-gray-500">Eligible ONLY when merchandise subtotal ≥ ₹{campaign.min_order_amount}</span>
              </div>
            </label>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingCampaign}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#B38548] hover:bg-[#966C32] text-white font-bold rounded-xl shadow-md cursor-pointer disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{savingCampaign ? 'Saving Rules...' : 'Save Campaign Rules'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Free Gift Products List Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-bold text-sm text-gray-900">Configured Free Gift Products ({giftItems.length})</h2>
            <p className="text-[11px] text-gray-500">
              Items configured here are offered to customers at checkout when their cart meets eligibility.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-purple-50 text-purple-700 font-semibold rounded-lg text-[11px]">
              <Lock className="w-3 h-3" /> Free Gift Only = Hidden from website shop
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 font-semibold rounded-lg text-[11px]">
              <Globe className="w-3 h-3" /> Public = Visible in both store & free gift
            </span>
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-xs text-gray-500">
            <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#B38548] mb-2" />
            Loading free gift items...
          </div>
        ) : giftItems.length === 0 ? (
          <div className="p-12 text-center text-xs text-gray-500 space-y-3">
            <div className="w-12 h-12 bg-amber-50 text-[#B38548] rounded-2xl flex items-center justify-center mx-auto">
              <Gift className="w-6 h-6" />
            </div>
            <p className="font-semibold text-gray-700">No specific free gift products configured yet.</p>
            <p className="text-gray-400 max-w-md mx-auto">
              Click &quot;Add Free Gift Product&quot; above to create a dedicated free gift item that only appears in checkout and remains hidden from the main store catalog.
            </p>
            <button
              onClick={() => {
                setCreationMode('new');
                setShowAddModal(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#B38548] text-white rounded-xl font-bold hover:bg-[#966C32]"
            >
              <Plus className="w-4 h-4" />
              <span>Create First Free Gift Product</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                  <th className="py-3.5 px-6">Product Image</th>
                  <th className="py-3.5 px-4">Gift Title / SKU</th>
                  <th className="py-3.5 px-4">Website Visibility</th>
                  <th className="py-3.5 px-4">Gift Stock</th>
                  <th className="py-3.5 px-4">Claimed Count</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {giftItems.map((item) => {
                  const isExclusive = Boolean(item.product?.is_free_gift_only);
                  const isToggling = togglingId === item.id;
                  const img = item.display_image_url || (item.product?.images?.[0]?.image_url ?? '/images/placeholder.jpg');

                  return (
                    <tr key={item.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-6">
                        <div className="w-12 h-14 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 relative">
                          <img src={img} alt="" className="w-full h-full object-cover" />
                          {isExclusive && (
                            <span className="absolute bottom-0 inset-x-0 bg-purple-700/90 text-[8px] text-white text-center font-bold py-0.5">
                              FREE ONLY
                            </span>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-bold text-gray-900">{item.gift_title || item.product?.name}</div>
                        <div className="text-[11px] text-gray-400">
                          Product #{item.product_id} {item.product?.sku ? `• SKU: ${item.product.sku}` : ''}
                        </div>
                        {item.description && (
                          <div className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{item.description}</div>
                        )}
                      </td>

                      {/* Storefront Exclusivity Column */}
                      <td className="py-3 px-4">
                        {isExclusive ? (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-700 bg-purple-50 border border-purple-200/60 px-2 py-0.5 rounded-md">
                              <Lock className="w-3 h-3 text-purple-600" />
                              <span>Free Gift Only</span>
                            </span>
                            <span className="block text-[10px] text-purple-600 font-medium">
                              Hidden from Arrivals, Shop & Search
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200/60 px-2 py-0.5 rounded-md">
                              <Globe className="w-3 h-3 text-blue-600" />
                              <span>Public Catalog + Gift</span>
                            </span>
                            <span className="block text-[10px] text-gray-400">
                              Visible in shop catalog
                            </span>
                          </div>
                        )}
                      </td>

                      <td className="py-3 px-4 font-bold text-emerald-700">{item.gift_stock} units</td>
                      <td className="py-3 px-4 font-bold text-amber-700">{item.claimed_count} claimed</td>

                      <td className="py-3 px-4">
                        {item.status === 'ACTIVE' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" /> Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                            <XCircle className="w-3 h-3" /> Inactive
                          </span>
                        )}
                      </td>

                      <td className="py-3 px-6 text-right space-x-1.5 whitespace-nowrap">
                        {/* Toggle Exclusivity Button */}
                        <button
                          onClick={() => handleToggleExclusivity(item)}
                          disabled={isToggling}
                          title={isExclusive ? 'Make Public (Show in Website Shop)' : 'Make Exclusive (Hide from Website Shop)'}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border transition-all cursor-pointer ${
                            isExclusive
                              ? 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100 hover:text-gray-900'
                          }`}
                        >
                          {isToggling ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : isExclusive ? (
                            <>
                              <EyeOff className="w-3 h-3 text-purple-600" />
                              <span>Hidden from Shop</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3 text-gray-500" />
                              <span>Hide from Shop</span>
                            </>
                          )}
                        </button>

                        {/* Edit Button */}
                        <button
                          onClick={() =>
                            setEditingItem({
                              id: item.id,
                              gift_title: item.gift_title || item.product?.name || '',
                              gift_stock: item.gift_stock,
                              status: item.status,
                              is_free_gift_only: Boolean(item.product?.is_free_gift_only),
                              display_image_url: item.display_image_url || '',
                            })
                          }
                          className="p-1.5 text-gray-500 hover:text-[#B38548] hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Edit Free Gift Item"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        {/* Delete Button */}
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="p-1.5 text-gray-500 hover:text-rose-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Remove from Free Gifts"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Product as Free Gift Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-xs max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-gray-900">Add Free Gift Product</h2>
                <p className="text-[11px] text-gray-500">
                  Configure products offered to customers as a reward when unlocking free gift eligibility.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 text-lg font-bold p-1"
              >
                ✕
              </button>
            </div>

            {/* Creation Mode Tabs */}
            <div className="grid grid-cols-2 p-1 bg-gray-100 rounded-xl text-center font-bold text-xs">
              <button
                type="button"
                onClick={() => setCreationMode('new')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  creationMode === 'new'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                ✨ Create Dedicated Free Gift Product
              </button>
              <button
                type="button"
                onClick={() => setCreationMode('existing')}
                className={`py-2 rounded-lg transition-all cursor-pointer ${
                  creationMode === 'existing'
                    ? 'bg-white text-gray-900 shadow-xs'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                🔗 Select from Catalog
              </button>
            </div>

            <form onSubmit={handleAddFreeGift} className="space-y-4">
              {creationMode === 'new' ? (
                /* Mode 1: Create Dedicated Free Gift Product */
                <>
                  {/* Exclusive Guarantee Notice */}
                  <div className="p-3 bg-purple-50/70 border border-purple-200/80 rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-purple-900 font-bold">
                      <Lock className="w-3.5 h-3.5 text-purple-700" />
                      <span>100% Exclusive to Free Gift Section</span>
                    </div>
                    <p className="text-[11px] text-purple-700 leading-relaxed">
                      This product will be created strictly as a Free Gift. It is guaranteed{' '}
                      <strong className="font-bold underline">HIDDEN from the main website</strong> (not shown in New
                      Arrivals, Trending, Shop, Categories, Search, or Google feeds). It will{' '}
                      <strong>only appear at checkout/cart</strong> for eligible customers.
                    </p>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Free Gift Product Name / Title <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Free Kundan Pearl Earrings, Velvet Jewelry Box"
                      value={newGiftTitle}
                      onChange={(e) => setNewGiftTitle(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-900 placeholder:text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">
                        Stock Inventory Limit <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="number"
                        required
                        min={1}
                        value={newGiftStock}
                        onChange={(e) => setNewGiftStock(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-emerald-700"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-gray-700 mb-1">
                        Displayed Value / MRP (₹)
                      </label>
                      <input
                        type="number"
                        min={0}
                        placeholder="e.g. 299"
                        value={newGiftReferencePrice}
                        onChange={(e) => setNewGiftReferencePrice(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-amber-700"
                      />
                      <span className="text-[10px] text-gray-400 mt-0.5 block">
                        Shows customer the free value they receive
                      </span>
                    </div>
                  </div>

                  {/* Image Upload / URL */}
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Gift Product Photo</label>
                    
                    <div className="flex items-center gap-3">
                      {newGiftImageUrl ? (
                        <div className="w-14 h-16 bg-gray-100 rounded-xl overflow-hidden border border-gray-200 relative shrink-0">
                          <img src={newGiftImageUrl} alt="Preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => setNewGiftImageUrl('')}
                            className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 text-[10px]"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div className="w-14 h-16 bg-gray-100 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-gray-400 shrink-0">
                          <Gift className="w-5 h-5" />
                        </div>
                      )}

                      <div className="flex-1 space-y-2">
                        <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg cursor-pointer transition-all">
                          {isUploadingImage ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Upload className="w-3.5 h-3.5" />
                          )}
                          <span>{isUploadingImage ? 'Uploading Image...' : 'Upload Image File'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={isUploadingImage}
                            onChange={handleImageFileUpload}
                            className="hidden"
                          />
                        </label>
                        <input
                          type="text"
                          placeholder="Or paste image URL (https://...)"
                          value={newGiftImageUrl}
                          onChange={(e) => setNewGiftImageUrl(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Gift Description (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Elegant gold-plated stud earrings complimentary with orders above ₹899."
                      value={newGiftDescription}
                      onChange={(e) => setNewGiftDescription(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                    />
                  </div>
                </>
              ) : (
                /* Mode 2: Select Existing Catalog Product */
                <>
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Select Catalog Product <span className="text-rose-500">*</span>
                    </label>
                    <select
                      required
                      value={selectedProductId || ''}
                      onChange={(e) => {
                        const id = Number(e.target.value);
                        setSelectedProductId(id);
                        const found = allProducts.find((p) => p.id === id);
                        if (found) {
                          setExistingGiftTitle(found.name);
                        }
                      }}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                    >
                      <option value="">-- Choose Existing Product from Catalog --</option>
                      {allProducts.map((p) => (
                        <option key={p.id} value={p.id}>
                          #{p.id} - {p.name} (₹{p.base_price || p.price || 0}) {p.is_free_gift_only ? '• [Already Free-Only]' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Gift Display Title / Label</label>
                    <input
                      type="text"
                      value={existingGiftTitle}
                      onChange={(e) => setExistingGiftTitle(e.target.value)}
                      placeholder="e.g. Free Gift: Gold Hoops"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Gift Inventory Stock Limit <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={existingGiftStock}
                      onChange={(e) => setExistingGiftStock(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-emerald-700"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 mb-1">Custom Image URL (Optional)</label>
                    <input
                      type="text"
                      value={existingGiftImage}
                      onChange={(e) => setExistingGiftImage(e.target.value)}
                      placeholder="Leave blank to use product's primary catalog image"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                    />
                  </div>

                  {/* Exclusivity Toggle Checkbox */}
                  <label className="flex items-start space-x-3 p-3.5 bg-purple-50/70 border border-purple-200/80 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFreeGiftOnly}
                      onChange={(e) => setIsFreeGiftOnly(e.target.checked)}
                      className="rounded text-purple-600 focus:ring-purple-600 mt-0.5"
                    />
                    <div>
                      <span className="font-bold text-purple-900 block flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-purple-700" />
                        <span>Exclusive Free Gift Product (Hide from main website store)</span>
                      </span>
                      <span className="text-[11px] text-purple-700 block mt-0.5 leading-relaxed">
                        When checked, this product will <strong className="underline">NOT be displayed in website arrivals, shop, or search</strong>. It will strictly be offered only as a free reward in checkout.
                      </span>
                    </div>
                  </label>
                </>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addingGift}
                  className="px-5 py-2 bg-[#B38548] text-white font-bold rounded-xl hover:bg-[#966C32] shadow-md flex items-center gap-2 disabled:opacity-50"
                >
                  {addingGift ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Free Gift...</span>
                    </>
                  ) : (
                    <span>{creationMode === 'new' ? 'Create Exclusive Free Gift' : 'Assign Product as Free Gift'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Item Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl text-xs">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="text-base font-bold text-gray-900">Edit Free Gift Product</h2>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="text-gray-400 hover:text-gray-600 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleUpdateItem} className="space-y-4">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Gift Display Title</label>
                <input
                  type="text"
                  value={editingItem.gift_title}
                  onChange={(e) => setEditingItem({ ...editingItem, gift_title: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-semibold"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Gift Stock Quantity</label>
                <input
                  type="number"
                  min={0}
                  value={editingItem.gift_stock}
                  onChange={(e) => setEditingItem({ ...editingItem, gift_stock: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold text-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Status</label>
                <select
                  value={editingItem.status}
                  onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl font-bold"
                >
                  <option value="ACTIVE">ACTIVE (Available as Gift)</option>
                  <option value="INACTIVE">INACTIVE (Hidden / Disabled)</option>
                </select>
              </div>

              {/* Exclusivity Toggle in Edit */}
              <label className="flex items-start space-x-3 p-3 bg-purple-50/70 border border-purple-200/80 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingItem.is_free_gift_only}
                  onChange={(e) => setEditingItem({ ...editingItem, is_free_gift_only: e.target.checked })}
                  className="rounded text-purple-600 focus:ring-purple-600 mt-0.5"
                />
                <div>
                  <span className="font-bold text-purple-900 block flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-purple-700" />
                    <span>Exclusive to Free Gifts (Hidden from Main Website)</span>
                  </span>
                  <span className="text-[11px] text-purple-700 block mt-0.5 leading-relaxed">
                    Check this to hide this item from the website store catalog, new arrivals, search & feeds.
                  </span>
                </div>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-4 py-2 bg-[#B38548] text-white font-bold rounded-xl hover:bg-[#966C32] disabled:opacity-50 flex items-center gap-1.5"
                >
                  {savingEdit ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
