import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Upload, ImageIcon, Save, Plus, Trash2, ExternalLink, Palette } from 'lucide-react';
import type { SiteSettings, AppLink } from '../types';

interface SettingsPageProps {
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  links: AppLink[];
  setLinks: (l: AppLink[]) => void;
}

const iconOptions = ['🎮', '📱', '💻', '🎙️', '📸', '🎨', '📊', '🔗', '🌐', '⚡', '🔥', '💎', '🎯', '🚀', '⭐', '🏆'];
const colorOptions = ['#f97316', '#5865F2', '#22c55e', '#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#eab308'];

const emptyLink = { label: '', url: '', icon: '🌐', color: '#f97316' };

export default function SettingsPage({ settings, setSettings, links, setLinks }: SettingsPageProps) {
  const logoRef = useRef<HTMLInputElement>(null);
  const [linkForm, setLinkForm] = useState(emptyLink);
  const [showAddLink, setShowAddLink] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleLogoFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = e => setSettings({ ...settings, logoUrl: e.target?.result as string });
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAddLink = () => {
    if (!linkForm.label || !linkForm.url) return;
    const newLink: AppLink = { id: Date.now().toString(), ...linkForm };
    setLinks([...links, newLink]);
    setLinkForm(emptyLink);
    setShowAddLink(false);
  };

  const handleDeleteLink = (id: string) => setLinks(links.filter(l => l.id !== id));

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 border border-[#f97316]/30 flex items-center justify-center">
            <Settings size={18} className="text-[#f97316]" />
          </div>
          <div>
            <h1 className="text-white font-black text-2xl">إعدادات الموقع</h1>
            <p className="text-[#555] text-sm">تخصيص المظهر والروابط</p>
          </div>
        </div>
        <button onClick={handleSave} className="btn-orange px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2">
          <Save size={15} />
          {saved ? 'تم الحفظ ✓' : 'حفظ'}
        </button>
      </div>

      {/* Logo & Name */}
      <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-5 space-y-4">
        <h2 className="text-white font-bold flex items-center gap-2"><Palette size={16} className="text-[#f97316]" /> هوية الموقع</h2>

        {/* Logo upload */}
        <div className="flex gap-4 items-start">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#2a2a2a] bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
            {settings.logoUrl
              ? <img src={settings.logoUrl} alt="logo" className="w-full h-full object-cover" />
              : <span className="text-4xl">{settings.logoEmoji}</span>
            }
          </div>
          <div className="flex-1 space-y-2">
            <p className="text-[#888] text-sm font-medium">لوغو الموقع</p>
            <button
              onClick={() => logoRef.current?.click()}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed border-[#f97316]/40 text-[#f97316] text-sm hover:bg-[#f97316]/10 transition-all"
            >
              <Upload size={14} /> رفع صورة
            </button>
            <input ref={logoRef} type="file" accept="image/*" className="hidden"
              onChange={e => e.target.files?.[0] && handleLogoFile(e.target.files[0])} />
            <input
              className="input-field w-full px-3 py-2 rounded-xl text-xs"
              placeholder="أو أدخل رابط الصورة"
              value={settings.logoUrl.startsWith('data:') ? '' : settings.logoUrl}
              onChange={e => setSettings({ ...settings, logoUrl: e.target.value })}
              dir="ltr"
            />
            {settings.logoUrl && (
              <button onClick={() => setSettings({ ...settings, logoUrl: '' })}
                className="text-red-400 text-xs hover:underline">
                × إزالة الصورة
              </button>
            )}
          </div>
        </div>

        {/* Emoji fallback */}
        <div className="space-y-2">
          <p className="text-[#888] text-xs">إيموجي احتياطي (إذا لم تُرفع صورة)</p>
          <div className="flex gap-2 flex-wrap">
            {iconOptions.map(em => (
              <button key={em} type="button"
                onClick={() => setSettings({ ...settings, logoEmoji: em })}
                className={`text-xl p-1.5 rounded-lg transition-all ${
                  settings.logoEmoji === em ? 'bg-[#f97316]/20 border border-[#f97316]' : 'border border-transparent hover:border-[#2a2a2a]'
                }`}>{em}</button>
            ))}
          </div>
        </div>

        {/* Site name & desc */}
        <div className="space-y-3">
          <div>
            <p className="text-[#888] text-xs mb-1">اسم الموقع</p>
            <input
              className="input-field w-full px-4 py-2.5 rounded-xl text-sm font-bold"
              value={settings.siteName}
              onChange={e => setSettings({ ...settings, siteName: e.target.value })}
              placeholder="iiMooH4"
            />
          </div>
          <div>
            <p className="text-[#888] text-xs mb-1">وصف قصير</p>
            <input
              className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
              value={settings.siteDesc}
              onChange={e => setSettings({ ...settings, siteDesc: e.target.value })}
              placeholder="المنصة الرسمية"
            />
          </div>
        </div>
      </div>

      {/* App Links */}
      <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white font-bold flex items-center gap-2">
            <ExternalLink size={16} className="text-[#f97316]" /> روابط التطبيقات
          </h2>
          <button
            onClick={() => setShowAddLink(true)}
            className="btn-orange px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
          >
            <Plus size={13} /> إضافة
          </button>
        </div>

        {/* Add link form */}
        {showAddLink && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border border-[#f97316]/30 rounded-xl p-4 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              <input className="input-field px-3 py-2 rounded-xl text-sm" placeholder="اسم التطبيق *"
                value={linkForm.label} onChange={e => setLinkForm(f => ({ ...f, label: e.target.value }))} />
              <input className="input-field px-3 py-2 rounded-xl text-sm" placeholder="رابط URL *"
                value={linkForm.url} onChange={e => setLinkForm(f => ({ ...f, url: e.target.value }))} dir="ltr" />
            </div>
            <div className="space-y-1">
              <p className="text-[#666] text-xs">أيقونة</p>
              <div className="flex flex-wrap gap-1.5">
                {iconOptions.map(ic => (
                  <button key={ic} type="button" onClick={() => setLinkForm(f => ({ ...f, icon: ic }))}
                    className={`text-lg p-1 rounded-lg transition-all ${
                      linkForm.icon === ic ? 'bg-[#f97316]/20 border border-[#f97316]' : 'border border-transparent hover:border-[#2a2a2a]'
                    }`}>{ic}</button>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[#666] text-xs">لون</p>
              <div className="flex gap-2">
                {colorOptions.map(c => (
                  <button key={c} type="button" onClick={() => setLinkForm(f => ({ ...f, color: c }))}
                    className={`w-7 h-7 rounded-lg transition-all ${
                      linkForm.color === c ? 'ring-2 ring-white ring-offset-1 ring-offset-[#111]' : ''
                    }`} style={{ background: c }} />
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAddLink} className="btn-orange flex-1 py-2 rounded-xl text-sm font-bold">حفظ</button>
              <button onClick={() => setShowAddLink(false)} className="flex-1 py-2 rounded-xl text-sm font-bold border border-[#2a2a2a] text-[#888] hover:text-white transition-colors">إلغاء</button>
            </div>
          </motion.div>
        )}

        {/* Links list */}
        <div className="space-y-2">
          {links.map(link => (
            <div key={link.id} className="flex items-center gap-3 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-4 py-3">
              <span className="text-xl">{link.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium">{link.label}</p>
                <p className="text-[#555] text-xs truncate" dir="ltr">{link.url}</p>
              </div>
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: link.color }} />
              <button onClick={() => handleDeleteLink(link.id)}
                className="p-1.5 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all">
                <Trash2 size={13} />
              </button>
            </div>
          ))}
          {links.length === 0 && (
            <p className="text-[#444] text-sm text-center py-4">لا توجد روابط حتى الآن — أضف أولى!</p>
          )}
        </div>
      </div>
    </div>
  );
}
