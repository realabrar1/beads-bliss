'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { productService } from '@/services/productService';
import { categoryService } from '@/services/categoryService';
import { collectionService, Collection } from '@/services/collectionService';
import { mediaService } from '@/services/mediaService';
import { Category } from '@/types';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { useToast } from '@/components/ui/Toast';
import { ChevronDown, ChevronUp, ImagePlus, Trash2, ArrowLeft, Plus, Sparkles, Palette, Layers } from 'lucide-react';
import Link from 'next/link';
import { JEWELLERY_PRODUCT_TYPES, getProductTypeConfig } from '@/utils/jewellerySizes';

export interface ColorGroup {
  id: string;
  name: string;
  code: string;
  images: { url: string; file?: File }[];
}

export interface SizeStockItem {
  color_name: string;
  color_code: string;
  size: string;
  sku: string;
  price: number;
  mrp: number;
  stock: number;
}

const PRESET_COLORS = [
  { name: 'Royal Gold', code: '#D4AF37' },
  { name: 'Rose Gold', code: '#B76E79' },
  { name: 'Silver / Rhodium', code: '#C0C0C0' },
  { name: 'Antique Gold', code: '#996515' },
  { name: 'Kundan Green', code: '#2E7D32' },
  { name: 'Ruby Red', code: '#E0115F' },
  { name: 'Pearl White', code: '#F8F6F0' },
  { name: 'Midnight Black', code: '#000000' },
];

export default function AddProductPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [categories, setCategories] = useState<Category[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [selectedCollectionIds, setSelectedCollectionIds] = useState<number[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Accordion Section Toggle States
  const [openSections, setOpenSections] = useState({
    basic: true,
    pricing: true,
    colors: true,
    matrix: true,
    seo: false,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    short_description: '',
    category_id: '',
    brand: 'BEADSBLISS',
    gender: 'WOMEN',
    status: 'ACTIVE',
    is_featured: false,
    is_new: true,
    is_best_seller: false,
    mrp: '1999',
    price: '1499',
    seo_title: '',
    seo_description: '',
  });

  // Jewellery Product Type & Size State
  const [productType, setProductType] = useState<string>('ring');
  const [sizes, setSizes] = useState<string[]>(['6', '7', '8']);
  const [customSizeInput, setCustomSizeInput] = useState('');

  // Colors & Images State
  const [colorGroups, setColorGroups] = useState<ColorGroup[]>([
    { id: '1', name: 'Royal Gold', code: '#D4AF37', images: [] },
  ]);

  // New Custom Color Inputs
  const [customColorName, setCustomColorName] = useState('');
  const [customColorCode, setCustomColorCode] = useState('#B38548');

  // Matrix Stock Data
  const [matrixData, setMatrixData] = useState<{ [key: string]: { price: number; mrp: number; stock: number; sku: string } }>({});

  const typeConfig = getProductTypeConfig(productType);

  useEffect(() => {
    categoryService
      .getCategories()
      .then((res) => {
        if (res.success && res.data) {
          setCategories(res.data);
          if (res.data.length > 0) {
            setFormData((prev) => ({ ...prev, category_id: String(res.data![0].id) }));
          }
        }
      })
      .finally(() => setIsLoadingCategories(false));

    collectionService
      .getCollections()
      .then((res) => {
        if (res.success && res.data) {
          setCollections(res.data);
        }
      });
  }, []);

  const handleProductTypeChange = (newType: string) => {
    setProductType(newType);
    const cfg = getProductTypeConfig(newType);
    if (cfg.sizeType === 'one_size') {
      setSizes(['One Size']);
    } else if (cfg.sizeType === 'ring_size') {
      setSizes(['6', '7', '8']);
    } else if (cfg.sizeType === 'bracelet_size') {
      setSizes(['7"', '7.5"']);
    } else if (cfg.sizeType === 'necklace_length' || cfg.sizeType === 'chain_length') {
      setSizes(['16"', '18"']);
    } else if (cfg.sizeType === 'choker_length') {
      setSizes(['14"', '16"']);
    } else if (cfg.sizeType === 'anklet_size') {
      setSizes(['8"', '9"']);
    } else {
      setSizes(cfg.defaultSizes);
    }
  };

  // Update Matrix Data when colors or sizes change
  useEffect(() => {
    const newMatrix: { [key: string]: { price: number; mrp: number; stock: number; sku: string } } = { ...matrixData };
    const basePrice = Number(formData.price) || 1499;
    const baseMrp = Number(formData.mrp) || 1999;

    colorGroups.forEach((c) => {
      sizes.forEach((sz) => {
        const key = `${c.name}_${sz}`;
        if (!newMatrix[key]) {
          const colorClean = c.name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
          const sizeClean = sz.toUpperCase().replace(/[^A-Z0-9]/g, '');
          const sku = `ARL-${colorClean}-${sizeClean || 'ONE'}-${Math.floor(100 + Math.random() * 900)}`;
          newMatrix[key] = {
            price: basePrice,
            mrp: baseMrp,
            stock: 20,
            sku,
          };
        }
      });
    });

    setMatrixData(newMatrix);
  }, [colorGroups, sizes, formData.price, formData.mrp]);

  const buildCategoryOptions = () => {
    const options: { value: string; label: string }[] = [{ value: '', label: '-- Select Category --' }];
    categories.forEach((cat) => {
      options.push({ value: String(cat.id), label: cat.name });
      if (cat.children && cat.children.length > 0) {
        cat.children.forEach((child) => {
          options.push({ value: String(child.id), label: `${cat.name} > ${child.name}` });
        });
      }
    });
    return options;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    setFormData((prev) => ({ ...prev, name, slug }));

    // Auto-detect product type from name if possible
    const lower = name.toLowerCase();
    if (lower.includes('ring')) handleProductTypeChange('ring');
    else if (lower.includes('bracelet') || lower.includes('bangle')) handleProductTypeChange('bracelet');
    else if (lower.includes('necklace')) handleProductTypeChange('necklace');
    else if (lower.includes('chain')) handleProductTypeChange('chain');
    else if (lower.includes('anklet')) handleProductTypeChange('anklet');
    else if (lower.includes('choker')) handleProductTypeChange('choker');
    else if (lower.includes('earring') || lower.includes('jhumka') || lower.includes('stud') || lower.includes('hoop')) handleProductTypeChange('earrings');
  };

  // Color Group Handlers
  const addColorGroup = (name: string, code: string) => {
    const cleanName = name.trim();
    if (!cleanName) return;

    if (colorGroups.some((cg) => cg.name.toLowerCase() === cleanName.toLowerCase())) {
      showToast(`Color "${cleanName}" is already added.`, 'error');
      return;
    }

    const newGroup: ColorGroup = {
      id: Date.now().toString(),
      name: cleanName,
      code: code || '#000000',
      images: [],
    };

    setColorGroups((prev) => [...prev, newGroup]);
    setCustomColorName('');
    showToast(`Added color "${cleanName}".`, 'success');
  };

  const removeColorGroup = (id: string) => {
    if (colorGroups.length <= 1) {
      showToast('Product must have at least 1 color option.', 'error');
      return;
    }
    setColorGroups((prev) => prev.filter((cg) => cg.id !== id));
  };

  const handleColorImageSelect = async (colorId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);

    for (const file of files) {
      const localPreviewUrl = URL.createObjectURL(file);

      setColorGroups((prev) =>
        prev.map((cg) => (cg.id === colorId ? { ...cg, images: [...cg.images, { url: localPreviewUrl, file }] } : cg))
      );

      try {
        const res = await mediaService.uploadImage(file, 'products');
        if (res.success && res.data) {
          const uploadedUrl = res.data.url;
          setColorGroups((prev) =>
            prev.map((cg) =>
              cg.id === colorId
                ? {
                    ...cg,
                    images: cg.images.map((img) => (img.url === localPreviewUrl ? { ...img, url: uploadedUrl } : img)),
                  }
                : cg
            )
          );
        } else {
          showToast(res.message || 'Image upload failed.', 'error');
          setColorGroups((prev) =>
            prev.map((cg) => (cg.id === colorId ? { ...cg, images: cg.images.filter((img) => img.url !== localPreviewUrl) } : cg))
          );
        }
      } catch {
        showToast('Image upload failed.', 'error');
        setColorGroups((prev) =>
          prev.map((cg) => (cg.id === colorId ? { ...cg, images: cg.images.filter((img) => img.url !== localPreviewUrl) } : cg))
        );
      }
    }
  };

  const removeColorImage = (colorId: string, imageIndex: number) => {
    setColorGroups((prev) =>
      prev.map((cg) => (cg.id === colorId ? { ...cg, images: cg.images.filter((_, i) => i !== imageIndex) } : cg))
    );
  };

  // Size Handlers
  const addCustomSize = () => {
    const sz = customSizeInput.trim();
    if (!sz) return;
    if (sizes.includes(sz)) {
      showToast(`Size "${sz}" already exists.`, 'error');
      return;
    }
    setSizes((prev) => [...prev, sz]);
    setCustomSizeInput('');
    showToast(`Added size "${sz}".`, 'success');
  };

  const toggleSizeCheckbox = (sz: string) => {
    if (sizes.includes(sz)) {
      if (sizes.length <= 1) {
        showToast('At least 1 size option must be selected.', 'error');
        return;
      }
      setSizes((prev) => prev.filter((s) => s !== sz));
    } else {
      setSizes((prev) => [...prev, sz]);
    }
  };

  const handleMatrixChange = (key: string, field: 'price' | 'mrp' | 'stock' | 'sku', value: any) => {
    setMatrixData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const applyStockToAll = (stockQty: number) => {
    setMatrixData((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((k) => {
        updated[k].stock = stockQty;
      });
      return updated;
    });
    showToast(`Set stock quantity of ${stockQty} for all combinations.`, 'success');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category_id) {
      showToast('Please provide a product name and select a category.', 'error');
      return;
    }

    if (colorGroups.length === 0) {
      showToast('Please add at least 1 color option.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const uniqueSuffix = Date.now().toString().slice(-6);
      const mainSku = `ARL-${formData.slug ? formData.slug.toUpperCase().slice(0, 10) : 'PROD'}-${uniqueSuffix}`;

      // Build compiled images payload
      const allImagesPayload: { image_url: string; color_name: string; is_primary: boolean; sort_order: number }[] = [];
      let sortCounter = 1;

      colorGroups.forEach((cg) => {
        cg.images.forEach((img) => {
          allImagesPayload.push({
            image_url: img.url,
            color_name: cg.name,
            is_primary: sortCounter === 1,
            sort_order: sortCounter++,
          });
        });
      });

      // Build compiled variants payload (Color + Jewellery Size matrix)
      const allVariantsPayload: any[] = [];
      colorGroups.forEach((cg) => {
        sizes.forEach((sz) => {
          const key = `${cg.name}_${sz}`;
          const item = matrixData[key] || {
            price: Number(formData.price) || 1499,
            mrp: Number(formData.mrp) || 1999,
            stock: 20,
            sku: `${mainSku}-${cg.name.toUpperCase().slice(0, 3)}-${sz.toUpperCase().replace(/[^A-Z0-9]/g, '')}`,
          };

          allVariantsPayload.push({
            sku: item.sku || `${mainSku}-${cg.name.toUpperCase().slice(0, 3)}-${sz.toUpperCase().replace(/[^A-Z0-9]/g, '')}`,
            color: cg.name,
            color_code: cg.code,
            size: sz,
            price: Number(item.price) || Number(formData.price) || 1499,
            mrp: Number(item.mrp) || Number(formData.mrp) || 1999,
            stock: Number(item.stock) || 0,
            low_stock_threshold: 5,
          });
        });
      });

      const payload = {
        name: formData.name,
        slug: formData.slug || `product-${uniqueSuffix}`,
        category_id: Number(formData.category_id),
        product_type: productType,
        size_type: typeConfig.sizeType,
        collection_ids: selectedCollectionIds,
        description: formData.description,
        short_description: formData.short_description,
        brand: formData.brand || 'BEADSBLISS',
        gender: formData.gender as 'WOMEN',
        status: formData.status as 'ACTIVE',
        is_featured: formData.is_featured,
        is_new: formData.is_new,
        is_best_seller: formData.is_best_seller,
        sku: mainSku,
        seo_title: formData.seo_title,
        seo_description: formData.seo_description,
        variants: allVariantsPayload,
        images: allImagesPayload,
      };

      const res = await productService.createProduct(payload);
      if (res.success) {
        showToast('Jewellery product created successfully!', 'success');
        router.push('/dashboard/products');
      } else {
        const errorMsg = res.errors
          ? Object.values(res.errors).flat().join(' | ')
          : res.message || 'Failed to save product.';
        showToast(errorMsg, 'error');
      }
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Error saving product.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header Bar */}
      <div className="flex items-center space-x-3">
        <Link href="/dashboard/products">
          <Button variant="outline" size="sm" className="!p-2">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-black text-neutral-900 tracking-tight">Add New Jewellery Product</h1>
          <p className="text-xs text-neutral-500">Configure jewellery type, sizing rules &amp; color variant photos</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-4xl">
        {/* 1. Basic Information Section */}
        <Card className="!p-4 sm:!p-6">
          <button
            type="button"
            onClick={() => toggleSection('basic')}
            className="w-full flex items-center justify-between font-bold text-base text-neutral-900 border-b border-neutral-100 pb-3"
          >
            <span>1. Basic Product &amp; Jewellery Type</span>
            {openSections.basic ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {openSections.basic && (
            <div className="space-y-4 pt-4">
              <Input
                label="Product Name"
                placeholder="e.g. Royal Kundan Choker Set, Solitaire Diamond Ring"
                value={formData.name}
                onChange={handleNameChange}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="URL Slug"
                  value={formData.slug}
                  onChange={(e) => setFormData((p) => ({ ...p, slug: e.target.value }))}
                  required
                />

                <Select
                  label="Category"
                  options={buildCategoryOptions()}
                  value={formData.category_id}
                  onChange={(e) => setFormData((p) => ({ ...p, category_id: e.target.value }))}
                  required
                />
              </div>

              {/* Product Type (Jewellery Sizing System) Dropdown */}
              <div className="p-3.5 bg-[#FAF6F0] rounded-xl border border-[#B38548]/30 space-y-1.5">
                <Select
                  label="Product Type / Sizing System"
                  options={JEWELLERY_PRODUCT_TYPES.map((pt) => ({
                    value: pt.id,
                    label: `${pt.name} — (${pt.sizeTypeName})`,
                  }))}
                  value={productType}
                  onChange={(e) => handleProductTypeChange(e.target.value)}
                  required
                />
                <p className="text-[11px] text-neutral-500">
                  Selecting <strong className="text-[#B38548]">{typeConfig.name}</strong> will dynamically show only {typeConfig.sizeTypeName} options in the store.
                </p>
              </div>

              {/* Collections Multi-Select Checklist */}
              <div className="space-y-2 p-3 bg-neutral-50 rounded-xl border border-neutral-200">
                <label className="font-bold text-xs text-neutral-900 flex items-center space-x-1.5">
                  <Layers className="w-4 h-4 text-[#B38548]" />
                  <span>Assigned Collections</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                  {collections.map((col) => {
                    const isChecked = selectedCollectionIds.includes(col.id);
                    return (
                      <label
                        key={col.id}
                        className={`flex items-center space-x-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                          isChecked
                            ? 'bg-amber-100/80 border-amber-400 font-bold text-neutral-900'
                            : 'bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {
                            setSelectedCollectionIds((prev) =>
                              prev.includes(col.id) ? prev.filter((id) => id !== col.id) : [...prev, col.id]
                            );
                          }}
                          className="rounded border-neutral-300 text-[#B38548] focus:ring-[#B38548] w-4 h-4"
                        />
                        <span className="truncate">{col.name}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Brand Name"
                  value={formData.brand}
                  onChange={(e) => setFormData((p) => ({ ...p, brand: e.target.value }))}
                />

                <Select
                  label="Gender Category"
                  options={[
                    { value: 'WOMEN', label: 'Women' },
                    { value: 'UNISEX', label: 'Unisex' },
                    { value: 'MEN', label: 'Men' },
                  ]}
                  value={formData.gender}
                  onChange={(e) => setFormData((p) => ({ ...p, gender: e.target.value }))}
                />
              </div>

              <Textarea
                label="Short Description"
                rows={2}
                placeholder="Brief summary shown on product cards..."
                value={formData.short_description}
                onChange={(e) => setFormData((p) => ({ ...p, short_description: e.target.value }))}
              />

              <Textarea
                label="Full Product Description &amp; Care Details"
                rows={4}
                placeholder="Metals, gemstones, plating details, and jewellery care guidance..."
                value={formData.description}
                onChange={(e) => setFormData((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
          )}
        </Card>

        {/* 2. Base Pricing & Badges */}
        <Card className="!p-4 sm:!p-6">
          <button
            type="button"
            onClick={() => toggleSection('pricing')}
            className="w-full flex items-center justify-between font-bold text-base text-neutral-900 border-b border-neutral-100 pb-3"
          >
            <span>2. Pricing &amp; Visibility Badges</span>
            {openSections.pricing ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {openSections.pricing && (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Base Selling Price (₹)"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData((p) => ({ ...p, price: e.target.value }))}
                  required
                />

                <Input
                  label="Base MRP (₹)"
                  type="number"
                  value={formData.mrp}
                  onChange={(e) => setFormData((p) => ({ ...p, mrp: e.target.value }))}
                  required
                />
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <label className="flex items-center space-x-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_new}
                    onChange={(e) => setFormData((p) => ({ ...p, is_new: e.target.checked }))}
                    className="w-4 h-4 rounded text-black focus:ring-black"
                  />
                  <span>New Arrival Badge</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-semibold text-neutral-800 cursor-pointer p-2 rounded-lg border border-neutral-200 bg-neutral-50 hover:bg-neutral-100 transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.is_featured}
                    onChange={(e) => setFormData((p) => ({ ...p, is_featured: e.target.checked }))}
                    className="w-4 h-4 rounded text-[#B38548] focus:ring-[#B38548]"
                  />
                  <span>Show in Featured Products Section (Homepage)</span>
                </label>

                <label className="flex items-center space-x-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.is_best_seller}
                    onChange={(e) => setFormData((p) => ({ ...p, is_best_seller: e.target.checked }))}
                    className="w-4 h-4 rounded text-black focus:ring-black"
                  />
                  <span>Best Seller Badge</span>
                </label>
              </div>
            </div>
          )}
        </Card>

        {/* 3. Color Variants & Dedicated Images Section */}
        <Card className="!p-4 sm:!p-6 border-2 border-[#B38548]/30">
          <button
            type="button"
            onClick={() => toggleSection('colors')}
            className="w-full flex items-center justify-between font-bold text-base text-neutral-900 border-b border-neutral-100 pb-3"
          >
            <div className="flex items-center space-x-2">
              <Palette className="w-5 h-5 text-[#B38548]" />
              <span>3. Color Variants &amp; Product Photos</span>
              <span className="text-xs bg-[#B38548] text-white px-2 py-0.5 rounded-full font-bold">
                {colorGroups.length} {colorGroups.length === 1 ? 'Color' : 'Colors'}
              </span>
            </div>
            {openSections.colors ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {openSections.colors && (
            <div className="space-y-6 pt-4">
              {/* Quick Preset Colors Palette */}
              <div className="p-3.5 bg-neutral-50 rounded-2xl border border-neutral-200 space-y-2 text-xs">
                <span className="font-bold text-neutral-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#B38548]" />
                  Click to Add Jewellery Color Option:
                </span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {PRESET_COLORS.map((pc) => (
                    <button
                      key={pc.name}
                      type="button"
                      onClick={() => addColorGroup(pc.name, pc.code)}
                      className="px-2.5 py-1 rounded-xl bg-white border border-neutral-300 hover:border-[#B38548] flex items-center space-x-1.5 text-[11px] font-bold shadow-2xs transition-transform hover:scale-105"
                    >
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: pc.code }} />
                      <span>{pc.name}</span>
                    </button>
                  ))}
                </div>

                {/* Custom Color Creator */}
                <div className="flex items-center gap-2 pt-3 border-t border-neutral-200">
                  <input
                    type="color"
                    value={customColorCode}
                    onChange={(e) => setCustomColorCode(e.target.value)}
                    className="w-9 h-9 rounded-xl border border-neutral-300 cursor-pointer p-0.5"
                    title="Choose Hex Color Code"
                  />
                  <input
                    type="text"
                    placeholder="Enter color name (e.g. Peacock Blue, Rose Gold)..."
                    value={customColorName}
                    onChange={(e) => setCustomColorName(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white border border-neutral-300 rounded-xl font-bold text-xs"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addColorGroup(customColorName, customColorCode);
                      }
                    }}
                  />
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => addColorGroup(customColorName, customColorCode)}
                    leftIcon={<Plus className="w-4 h-4" />}
                  >
                    Add Custom Color
                  </Button>
                </div>
              </div>

              {/* Color Cards & Dedicated Image Uploaders */}
              <div className="space-y-6">
                {colorGroups.map((cg) => (
                  <div key={cg.id} className="p-4 sm:p-5 bg-white rounded-2xl border-2 border-[#EFE6D8] space-y-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-full border border-black/20 shadow-xs" style={{ backgroundColor: cg.code }} />
                        <span className="font-serif font-bold text-lg text-neutral-900">{cg.name}</span>
                        <span className="font-mono text-xs text-neutral-400 font-bold">{cg.code}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeColorGroup(cg.id)}
                        className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center space-x-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Color</span>
                      </button>
                    </div>

                    {/* Per-Color Photos Gallery */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-neutral-700 block">
                          Upload Photos for <span className="text-[#B38548] font-black">{cg.name}</span>:
                        </label>
                        <span className="text-[10px] text-neutral-500 font-semibold">
                          1st Photo = Main | 2nd Photo = Hover
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        {cg.images.map((img, idx) => (
                          <div key={idx} className="relative aspect-3/4 bg-neutral-100 rounded-xl overflow-hidden border border-neutral-200 group">
                            <img src={img.url} alt={`${cg.name} ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => removeColorImage(cg.id, idx)}
                              className="absolute top-1.5 right-1.5 p-1 bg-rose-600 text-white rounded-full opacity-90 hover:opacity-100 z-10"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}

                        <label className="aspect-3/4 border-2 border-dashed border-[#B38548]/40 hover:border-[#B38548] rounded-xl flex flex-col items-center justify-center p-3 text-center cursor-pointer bg-[#FAF6F0] transition-colors">
                          <ImagePlus className="w-6 h-6 text-[#B38548] mb-1" />
                          <span className="text-[11px] font-bold text-neutral-900">+ {cg.name} Photos</span>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleColorImageSelect(cg.id, e)}
                            className="hidden"
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* 4. Jewellery Size Selection & Stock Matrix Table */}
        <Card className="!p-4 sm:!p-6">
          <button
            type="button"
            onClick={() => toggleSection('matrix')}
            className="w-full flex items-center justify-between font-bold text-base text-neutral-900 border-b border-neutral-100 pb-3"
          >
            <div className="flex items-center space-x-2">
              <span>4. Jewellery Sizes &amp; Stock Matrix</span>
              <span className="text-xs bg-emerald-700 text-white px-2 py-0.5 rounded-full font-bold">
                {colorGroups.length * sizes.length} Variants
              </span>
            </div>
            {openSections.matrix ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>

          {openSections.matrix && (
            <div className="space-y-6 pt-4 text-xs">
              {/* Dynamic Jewellery Size Selection Box */}
              <div className="p-4 bg-[#FAF6F0] rounded-2xl border border-[#B38548]/30 space-y-3">
                <div className="flex items-center justify-between border-b border-[#B38548]/20 pb-2">
                  <span className="font-bold text-sm text-neutral-900">
                    Available {typeConfig.sizeTypeName}s ({typeConfig.name}):
                  </span>
                  <span className="text-[11px] text-[#B38548] font-bold">
                    Select sizes available for this item
                  </span>
                </div>

                {typeConfig.sizeType === 'one_size' ? (
                  <div className="flex items-center space-x-2 py-1">
                    <span className="px-3 py-1.5 bg-[#B38548] text-white rounded-xl font-bold text-xs shadow-xs">
                      One Size
                    </span>
                    <span className="text-xs text-neutral-600 font-medium">
                      (No size selection required for customer)
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {typeConfig.defaultSizes.map((sz) => {
                      const isChecked = sizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => toggleSizeCheckbox(sz)}
                          className={`px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-all flex items-center space-x-2 ${
                            isChecked
                              ? 'bg-[#B38548] text-white border-[#B38548] shadow-xs'
                              : 'bg-white text-neutral-700 border-neutral-300 hover:border-[#B38548]'
                          }`}
                        >
                          <span>{isChecked ? '☑' : '☐'}</span>
                          <span>{sz}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Custom Size Addition if applicable */}
                {typeConfig.sizeType === 'custom' && (
                  <div className="flex items-center gap-2 pt-2 border-t border-[#B38548]/20">
                    <input
                      type="text"
                      placeholder="Enter custom size (e.g. 17 cm, 42 cm)..."
                      value={customSizeInput}
                      onChange={(e) => setCustomSizeInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-white border border-neutral-300 rounded-xl font-bold text-xs"
                    />
                    <Button type="button" size="sm" onClick={addCustomSize} leftIcon={<Plus className="w-3.5 h-3.5" />}>
                      Add Size
                    </Button>
                  </div>
                )}
              </div>

              {/* Bulk Stock Tool */}
              <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                <span className="font-bold text-emerald-900">Bulk Stock Tool:</span>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => applyStockToAll(20)}
                    className="px-2.5 py-1 bg-white border border-emerald-300 hover:bg-emerald-600 hover:text-white rounded-lg font-bold text-[11px]"
                  >
                    Set 20 Stock to All
                  </button>
                  <button
                    type="button"
                    onClick={() => applyStockToAll(50)}
                    className="px-2.5 py-1 bg-white border border-emerald-300 hover:bg-emerald-600 hover:text-white rounded-lg font-bold text-[11px]"
                  >
                    Set 50 Stock to All
                  </button>
                </div>
              </div>

              {/* Matrix Table */}
              <div className="overflow-x-auto border border-neutral-200 rounded-2xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-100 text-neutral-700 font-bold border-b border-neutral-200">
                      <th className="p-3">Color</th>
                      <th className="p-3">Size ({typeConfig.sizeTypeName})</th>
                      <th className="p-3">SKU</th>
                      <th className="p-3">Selling Price (₹)</th>
                      <th className="p-3">MRP (₹)</th>
                      <th className="p-3">Stock Qty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {colorGroups.flatMap((cg) =>
                      sizes.map((sz) => {
                        const key = `${cg.name}_${sz}`;
                        const item = matrixData[key] || {
                          price: Number(formData.price) || 1499,
                          mrp: Number(formData.mrp) || 1999,
                          stock: 20,
                          sku: '',
                        };

                        return (
                          <tr key={key} className="border-b border-neutral-100 hover:bg-neutral-50/80">
                            <td className="p-3 font-bold">
                              <div className="flex items-center space-x-2">
                                <span className="w-3.5 h-3.5 rounded-full border border-black/20" style={{ backgroundColor: cg.code }} />
                                <span>{cg.name}</span>
                              </div>
                            </td>
                            <td className="p-3 font-bold text-[#B38548]">{sz}</td>
                            <td className="p-3">
                              <input
                                type="text"
                                value={item.sku}
                                onChange={(e) => handleMatrixChange(key, 'sku', e.target.value)}
                                className="w-36 px-2 py-1 bg-white border border-neutral-300 rounded font-mono text-[11px]"
                              />
                            </td>
                            <td className="p-3">
                              <input
                                type="number"
                                value={item.price}
                                onChange={(e) => handleMatrixChange(key, 'price', Number(e.target.value))}
                                className="w-24 px-2 py-1 bg-white border border-neutral-300 rounded font-bold"
                              />
                            </td>
                            <td className="p-3">
                              <input
                                type="number"
                                value={item.mrp}
                                onChange={(e) => handleMatrixChange(key, 'mrp', Number(e.target.value))}
                                className="w-24 px-2 py-1 bg-white border border-neutral-300 rounded"
                              />
                            </td>
                            <td className="p-3">
                              <input
                                type="number"
                                value={item.stock}
                                onChange={(e) => handleMatrixChange(key, 'stock', Number(e.target.value))}
                                className="w-20 px-2 py-1 bg-white border border-neutral-300 rounded font-bold"
                              />
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </Card>

        {/* Submit Actions */}
        <div className="flex justify-end space-x-3 pt-4">
          <Link href="/dashboard/products">
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </Link>
          <Button type="submit" isLoading={isSubmitting} leftIcon={<Sparkles className="w-4 h-4" />}>
            Save Jewellery Product
          </Button>
        </div>
      </form>
    </div>
  );
}
