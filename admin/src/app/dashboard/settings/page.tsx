'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { settingService, SystemSettings } from '@/services/settingService';
import { mediaService } from '@/services/mediaService';
import { Settings, Upload, Image as ImageIcon, CheckCircle, AlertCircle, RefreshCw, Trash2 } from 'lucide-react';
import Image from 'next/image';

export default function SettingsPage() {
  const [settings, setSettings] = useState<SystemSettings>({
    store_name: 'ARILHA',
    store_logo: '',
    store_email: 'arilha017@gmail.com',
    store_phone: '+91 98765 43210',
    store_address: 'India',
    store_currency: 'INR',
    currency_symbol: '₹',
    free_shipping_threshold: '1499',
    announcement_bar: 'Free Shipping on Orders above ₹1499 | COD Available',
    default_meta_title: "ARILHA — Modern Indian Jewellery | Anti-Tarnish & Everyday Jewellery",
    default_meta_description: 'Discover ARILHA by Irsa Khan — modern Indian jewellery designed for everyday wear, celebrations and every version of you.',
    social_instagram: 'https://instagram.com',
    social_facebook: 'https://facebook.com',
    social_whatsapp: 'https://wa.me/919876543210',
    social_youtube: 'https://youtube.com',
    social_pinterest: 'https://pinterest.com',
    social_twitter: 'https://x.com',
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setIsLoading(true);
    try {
      const res = await settingService.getSettings();
      if (res.success && res.data) {
        setSettings((prev) => ({ ...prev, ...res.data }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingLogo(true);
    setMessage(null);

    try {
      const res = await mediaService.uploadImage(file, 'branding');
      if (res.success && res.data) {
        setSettings((prev) => ({
          ...prev,
          store_logo: res.data!.url,
        }));
        setMessage({ type: 'success', text: 'Logo uploaded successfully. Click Save Settings to persist.' });
      } else {
        setMessage({ type: 'error', text: res.message || 'Failed to upload logo.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Logo upload failed.' });
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleRemoveLogo = () => {
    setSettings((prev) => ({
      ...prev,
      store_logo: '',
    }));
    setMessage({ type: 'success', text: 'Switched to default typography logo. Click Save Settings to apply.' });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage(null);

    try {
      const res = await settingService.updateSettings(settings);
      if (res.success) {
        setMessage({ type: 'success', text: 'Store settings and logo saved successfully to database!' });
      } else {
        setMessage({ type: 'error', text: res.message || 'Failed to save settings.' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Save failed.' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <RefreshCw className="w-8 h-8 text-[#B38548] animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-4xl pb-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-neutral-900 tracking-tight">Store Branding & Settings</h1>
          <p className="text-xs text-neutral-500">Manage dynamic logo, business info, announcement bar & SEO</p>
        </div>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save All Settings'}
        </Button>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl text-xs font-semibold flex items-center space-x-2 ${
            message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {message.type === 'success' ? <CheckCircle className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Brand Logo Card */}
      <Card title="Website Logo & Branding (Optional)">
        <div className="space-y-4">
          <p className="text-xs text-neutral-500">
            Uploading an image logo is <strong>optional</strong>. If no image logo is uploaded or if removed, the website will automatically display the styled brand typography logo across the Header, Footer, and Mobile Navigation Drawer.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-neutral-50 border border-neutral-200 rounded-xl">
            {/* Logo Preview Container */}
            <div className="w-56 h-24 bg-white border border-neutral-200 rounded-xl flex flex-col items-center justify-center p-3 relative overflow-hidden shrink-0 shadow-2xs">
              {settings.store_logo ? (
                <div className="flex flex-col items-center justify-center h-full w-full">
                  <Image
                    src={settings.store_logo}
                    alt="Custom Store Logo"
                    width={180}
                    height={60}
                    className="max-h-full w-auto object-contain"
                  />
                  <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full mt-1">
                    Custom Image Active
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="flex items-center space-x-1">
                    <span className="font-serif text-lg font-bold tracking-[0.18em] text-neutral-900 relative">
                      AR<span className="relative">I<span className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[8px] text-[#C59B58]">✦</span></span>LHA
                    </span>
                  </div>
                  <span className="text-[9px] font-serif italic text-neutral-500 tracking-wider -mt-0.5">
                    by Irsa Khan
                  </span>
                  <span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full mt-1.5">
                    Default Typography Active
                  </span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 text-center sm:text-left flex-1">
              <div className="flex flex-wrap items-center gap-2 justify-center sm:justify-start">
                <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 bg-black text-white text-xs font-bold rounded-xl hover:bg-neutral-800 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>{isUploadingLogo ? 'Uploading...' : 'Upload / Replace Image Logo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={isUploadingLogo}
                    className="hidden"
                  />
                </label>

                {settings.store_logo && (
                  <button
                    type="button"
                    onClick={handleRemoveLogo}
                    className="inline-flex items-center space-x-2 px-3 py-2.5 bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold rounded-xl hover:bg-rose-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Use Default Typography Logo</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] text-neutral-400">
                {settings.store_logo
                  ? 'Custom image uploaded. Click "Use Default Typography Logo" to reset to standard AR✦LHA logo.'
                  : 'No custom image uploaded. Website is using the standard AR✦LHA by Irsa Khan typography logo.'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* General Store Info */}
      <Card title="General Store Information">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Store Name"
            value={settings.store_name || ''}
            onChange={(e) => setSettings({ ...settings, store_name: e.target.value })}
            required
          />
          <Input
            label="Contact Email"
            type="email"
            value={settings.store_email || ''}
            onChange={(e) => setSettings({ ...settings, store_email: e.target.value })}
            required
          />
          <Input
            label="Contact Phone"
            value={settings.store_phone || ''}
            onChange={(e) => setSettings({ ...settings, store_phone: e.target.value })}
          />
          <Input
            label="Store Location"
            value={settings.store_address || ''}
            onChange={(e) => setSettings({ ...settings, store_address: e.target.value })}
          />
          <Input
            label="Currency Symbol"
            value={settings.currency_symbol || ''}
            onChange={(e) => setSettings({ ...settings, currency_symbol: e.target.value })}
          />
          <Input
            label="Currency Code"
            value={settings.store_currency || ''}
            onChange={(e) => setSettings({ ...settings, store_currency: e.target.value })}
          />
        </div>
      </Card>

      {/* Payment Settings: Cash on Delivery (COD) & Online Payment Management */}
      <Card title="Payment Settings" subtitle="Enable or Disable Cash on Delivery (COD) and Online Payment methods for customer checkout">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50 text-neutral-600 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {/* Cash on Delivery Row */}
              <tr className="hover:bg-neutral-50/60 transition-colors">
                <td className="py-4 px-4 font-semibold text-neutral-900">
                  <div className="flex items-center space-x-2">
                    <span className="text-base">💵</span>
                    <div>
                      <span className="block font-bold">Cash on Delivery (COD)</span>
                      <span className="text-[11px] text-neutral-500 font-normal">Allow customers to pay cash when order is delivered</span>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {settings.cod_enabled !== 'false' ? (
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span>🟢</span>
                      <span>Enabled</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      <span>🔴</span>
                      <span>Disabled</span>
                    </span>
                  )}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = settings.cod_enabled === 'false' ? 'true' : 'false';
                      setSettings({ ...settings, cod_enabled: nextVal });
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-2xs ${
                      settings.cod_enabled !== 'false'
                        ? 'bg-rose-100 text-rose-800 hover:bg-rose-200 border border-rose-300'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-700'
                    }`}
                  >
                    {settings.cod_enabled !== 'false' ? 'Disable COD' : 'Enable COD'}
                  </button>
                </td>
              </tr>

              {/* Online Payment Row */}
              <tr className="hover:bg-neutral-50/60 transition-colors">
                <td className="py-4 px-4 font-semibold text-neutral-900">
                  <div className="flex items-center space-x-2">
                    <span className="text-base">💳</span>
                    <div>
                      <span className="block font-bold">Online Payment</span>
                      <span className="text-[11px] text-neutral-500 font-normal">Accept UPI, Credit/Debit Cards & NetBanking via Razorpay</span>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  {settings.online_payment_enabled !== 'false' ? (
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span>🟢</span>
                      <span>Enabled</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                      <span>🔴</span>
                      <span>Disabled</span>
                    </span>
                  )}
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      const nextVal = settings.online_payment_enabled === 'false' ? 'true' : 'false';
                      setSettings({ ...settings, online_payment_enabled: nextVal });
                    }}
                    className={`px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-2xs ${
                      settings.online_payment_enabled !== 'false'
                        ? 'bg-rose-100 text-rose-800 hover:bg-rose-200 border border-rose-300'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-700'
                    }`}
                  >
                    {settings.online_payment_enabled !== 'false' ? 'Disable Online Payment' : 'Enable Online Payment'}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Announcement Bar & Shipping Threshold */}
      <Card title="Announcement Bar & Shipping Rules">
        <div className="space-y-4">
          <Input
            label="Top Announcement Bar Text"
            value={settings.announcement_bar || ''}
            onChange={(e) => setSettings({ ...settings, announcement_bar: e.target.value })}
            placeholder="e.g. Free Shipping on Orders above ₹1499"
          />
          <Input
            label="Free Shipping Threshold (₹)"
            type="number"
            value={settings.free_shipping_threshold || ''}
            onChange={(e) => setSettings({ ...settings, free_shipping_threshold: e.target.value })}
          />
        </div>
      </Card>

      {/* Social Media Links */}
      <Card title="Social Media Profiles & Channels">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Instagram Profile URL"
            value={settings.social_instagram || ''}
            onChange={(e) => setSettings({ ...settings, social_instagram: e.target.value })}
            placeholder="https://instagram.com/arilha"
          />
          <Input
            label="Facebook Page URL"
            value={settings.social_facebook || ''}
            onChange={(e) => setSettings({ ...settings, social_facebook: e.target.value })}
            placeholder="https://facebook.com/arilha"
          />
          <Input
            label="WhatsApp Link / Business Number"
            value={settings.social_whatsapp || ''}
            onChange={(e) => setSettings({ ...settings, social_whatsapp: e.target.value })}
            placeholder="https://wa.me/919876543210"
          />
          <Input
            label="YouTube Channel URL"
            value={settings.social_youtube || ''}
            onChange={(e) => setSettings({ ...settings, social_youtube: e.target.value })}
            placeholder="https://youtube.com/@arilha"
          />
          <Input
            label="Pinterest Profile URL"
            value={settings.social_pinterest || ''}
            onChange={(e) => setSettings({ ...settings, social_pinterest: e.target.value })}
            placeholder="https://pinterest.com/arilha"
          />
          <Input
            label="Twitter / X Profile URL"
            value={settings.social_twitter || ''}
            onChange={(e) => setSettings({ ...settings, social_twitter: e.target.value })}
            placeholder="https://x.com/arilha"
          />
        </div>
      </Card>

      {/* SEO Tags */}
      <Card title="Default Search Engine Optimization (SEO)">
        <div className="space-y-4">
          <Input
            label="Default Meta Title"
            value={settings.default_meta_title || ''}
            onChange={(e) => setSettings({ ...settings, default_meta_title: e.target.value })}
          />
          <div className="space-y-1">
            <label className="text-xs font-bold text-neutral-700">Default Meta Description</label>
            <textarea
              rows={3}
              value={settings.default_meta_description || ''}
              onChange={(e) => setSettings({ ...settings, default_meta_description: e.target.value })}
              className="w-full px-3 py-2 border border-neutral-300 rounded-xl text-xs focus:outline-none focus:border-black"
            />
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={isSaving} className="px-8 py-3">
          {isSaving ? 'Saving Changes...' : 'Save All Settings'}
        </Button>
      </div>
    </form>
  );
}
