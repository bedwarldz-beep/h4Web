import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Trash2, Edit3, Save, X, ExternalLink, Upload, ImageIcon } from 'lucide-react';
import type { Creator } from '../types';

interface CreatorsPageProps {
  creators: Creator[];
  setCreators: (c: Creator[]) => void;
  isAdmin: boolean;
  onAdminRequired: () => void;
}

const platforms = ['يوتيوب', 'تيك توك', 'تويتر', 'انستغرام', 'تويتش', 'سناب شات', 'أخرى'];
const badges = ['', 'مؤسس', 'شريك', 'مميز', 'ضيف'];
const avatarOptions = ['👑', '🌟', '⚡', '🔥', '💎', '🎯', '🚀', '🎮', '🎨', '🎤', '📸', '✨'];

export type CreatorForm = {
  name: string; role: string; platform: string; followers: string;
  description: string; avatar: string; badge: string;
  linkLabel: string; linkUrl: string; imageUrl: string;
};

const emptyForm: CreatorForm = {
  name: '', role: '', platform: platforms[0], followers: '',
  description: '', avatar: '🌟', badge: '',
  linkLabel: '', linkUrl: '', imageUrl: '',
};

/** Avatar display: photo if available, else emoji */
function CreatorAvatar({ imageUrl, avatar }: { imageUrl?: string; avatar: string }) {
  if (imageUrl) {
    return (
      <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#2a2a2a] flex-shrink-0">
        <img src={imageUrl} alt="avatar" className="w-full h-full object-cover" />
      </div>
    );
  }
  return (
    <div className="w-14 h-14 rounded-2xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-3xl flex-shrink-0">
      {avatar}
    </div>
  );
}

// ---- Standalone form (outside parent to prevent re-mount on every keystroke) ----

interface CreatorFormFieldsProps {
  form: CreatorForm;
  setForm: React.Dispatch<React.SetStateAction<CreatorForm>>;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  onImageFile: (file: File) => void;
}

function CreatorFormFields({ form, setForm, fileInputRef, onImageFile }: CreatorFormFieldsProps) {
  return (
    <div className="space-y-3">
      {/* Image section */}
      <div className="space-y-2">
        <p className="text-[#888] text-xs font-medium">صورة الصانع</p>
        <div className="flex gap-3 items-start">
          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#2a2a2a] bg-[#1a1a1a] flex items-center justify-center flex-shrink-0">
            {form.imageUrl
              ? <img src={form.imageUrl} alt="preview" className="w-full h-full object-cover" />
              : <ImageIcon size={22} className="text-[#444]" />
            }
          </div>
          <div className="flex-1 space-y-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-[#f97316]/40 text-[#f97316] text-xs hover:bg-[#f97316]/10 transition-all w-full justify-center"
            >
              <Upload size={14} /> رفع صورة من الجهاز
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => e.target.files?.[0] && onImageFile(e.target.files[0])}
            />
            <input
              className="input-field w-full px-3 py-2 rounded-xl text-xs"
              placeholder="أو أدخل رابط الصورة (URL)"
              value={form.imageUrl}
              onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
              dir="ltr"
            />
            {form.imageUrl && (
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, imageUrl: '' }))}
                className="text-red-400 text-xs hover:underline"
              >
                × إزالة الصورة
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-[#2a2a2a]" />

      <div className="grid grid-cols-2 gap-3">
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="الاسم *"
          value={form.name}
          onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        />
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="الدور / اللقب *"
          value={form.role}
          onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <select
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          value={form.platform}
          onChange={e => setForm(f => ({ ...f, platform: e.target.value }))}
        >
          {platforms.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="عدد المتابعين"
          value={form.followers}
          onChange={e => setForm(f => ({ ...f, followers: e.target.value }))}
        />
      </div>

      <textarea
        className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
        placeholder="نبذة مختصرة"
        rows={2}
        value={form.description}
        onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
        style={{ resize: 'vertical' }}
      />

      <div className="space-y-2">
        <p className="text-[#888] text-xs font-medium">إيموجي احتياطي (إذا لم تُرفع صورة)</p>
        <div className="flex gap-2 flex-wrap">
          {avatarOptions.map(av => (
            <button
              key={av}
              type="button"
              onClick={() => setForm(f => ({ ...f, avatar: av }))}
              className={`text-xl p-1.5 rounded-lg transition-all ${
                form.avatar === av
                  ? 'bg-[#f97316]/20 border border-[#f97316]'
                  : 'border border-transparent hover:border-[#2a2a2a]'
              }`}
            >
              {av}
            </button>
          ))}
        </div>
      </div>

      <select
        className="input-field px-4 py-2.5 rounded-xl text-sm w-full"
        value={form.badge}
        onChange={e => setForm(f => ({ ...f, badge: e.target.value }))}
      >
        {badges.map(b => <option key={b} value={b}>{b || '— بدون شارة —'}</option>)}
      </select>

      <div className="grid grid-cols-2 gap-3">
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="اسم الرابط (مثل: يوتيوب)"
          value={form.linkLabel}
          onChange={e => setForm(f => ({ ...f, linkLabel: e.target.value }))}
        />
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="رابط URL"
          value={form.linkUrl}
          onChange={e => setForm(f => ({ ...f, linkUrl: e.target.value }))}
          dir="ltr"
        />
      </div>
    </div>
  );
}

export default function CreatorsPage({ creators, setCreators, isAdmin, onAdminRequired }: CreatorsPageProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [addForm, setAddForm] = useState<CreatorForm>(emptyForm);
  const [editForm, setEditForm] = useState<CreatorForm>(emptyForm);

  const addFileRef = useRef<HTMLInputElement>(null);
  const editFileRef = useRef<HTMLInputElement>(null);

  const handleImageFile = (file: File, isEdit: boolean) => {
    const reader = new FileReader();
    reader.onload = e => {
      const url = e.target?.result as string;
      if (isEdit) setEditForm(f => ({ ...f, imageUrl: url }));
      else setAddForm(f => ({ ...f, imageUrl: url }));
    };
    reader.readAsDataURL(file);
  };

  const handleAdd = () => {
    if (!addForm.name || !addForm.role) return;
    const newCreator: Creator = {
      id: Date.now().toString(),
      name: addForm.name, role: addForm.role, platform: addForm.platform,
      followers: addForm.followers, description: addForm.description,
      avatar: addForm.avatar, imageUrl: addForm.imageUrl || undefined,
      badge: addForm.badge || undefined,
      links: addForm.linkLabel && addForm.linkUrl ? [{ label: addForm.linkLabel, url: addForm.linkUrl }] : [],
    };
    setCreators([...creators, newCreator]);
    setAddForm(emptyForm);
    setShowAdd(false);
  };

  const handleEdit = (c: Creator) => {
    setEditId(c.id);
    setEditForm({
      name: c.name, role: c.role, platform: c.platform,
      followers: c.followers, description: c.description,
      avatar: c.avatar, badge: c.badge || '',
      linkLabel: c.links[0]?.label || '', linkUrl: c.links[0]?.url || '',
      imageUrl: c.imageUrl || '',
    });
  };

  const handleSaveEdit = () => {
    setCreators(creators.map(c => c.id === editId ? {
      ...c,
      name: editForm.name, role: editForm.role, platform: editForm.platform,
      followers: editForm.followers, description: editForm.description,
      avatar: editForm.avatar, badge: editForm.badge || undefined,
      imageUrl: editForm.imageUrl || undefined,
      links: editForm.linkLabel && editForm.linkUrl
        ? [{ label: editForm.linkLabel, url: editForm.linkUrl }]
        : c.links,
    } : c));
    setEditId(null);
  };

  const handleDelete = (id: string) => setCreators(creators.filter(c => c.id !== id));

  const adminAction = (fn: () => void) => {
    if (isAdmin) fn();
    else onAdminRequired();
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 border border-[#f97316]/30 flex items-center justify-center">
            <Users size={18} className="text-[#f97316]" />
          </div>
          <div>
            <h1 className="text-white font-black text-2xl">صناع المحتوى</h1>
            <p className="text-[#555] text-sm">{creators.length} صانع محتوى</p>
          </div>
        </div>
        <button
          onClick={() => adminAction(() => { setAddForm(emptyForm); setShowAdd(true); })}
          className="btn-orange px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2"
        >
          <Plus size={16} />
          إضافة صانع
        </button>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#111] border border-[#f97316]/30 rounded-2xl p-5 space-y-4 overflow-hidden"
          >
            <h3 className="text-white font-bold">إضافة صانع محتوى جديد</h3>
            <CreatorFormFields
              form={addForm}
              setForm={setAddForm}
              fileInputRef={addFileRef}
              onImageFile={f => handleImageFile(f, false)}
            />
            <div className="flex gap-2">
              <button onClick={handleAdd} className="btn-orange flex-1 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1 justify-center">
                <Save size={14} /> حفظ
              </button>
              <button onClick={() => setShowAdd(false)} className="flex-1 py-2.5 rounded-xl font-bold text-sm border border-[#2a2a2a] text-[#888] hover:text-white transition-colors flex items-center gap-1 justify-center">
                <X size={14} /> إلغاء
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {creators.map((c, i) => {
          const isEditing = editId === c.id;
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="bg-[#111] border border-[#2a2a2a] rounded-xl p-5 card-hover"
            >
              {isEditing ? (
                <div className="space-y-3">
                  <CreatorFormFields
                    form={editForm}
                    setForm={setEditForm}
                    fileInputRef={editFileRef}
                    onImageFile={f => handleImageFile(f, true)}
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSaveEdit} className="btn-orange flex-1 py-2 rounded-xl font-bold text-sm flex items-center gap-1 justify-center">
                      <Save size={14} /> حفظ
                    </button>
                    <button onClick={() => setEditId(null)} className="flex-1 py-2 rounded-xl font-bold text-sm border border-[#2a2a2a] text-[#888] hover:text-white transition-colors flex items-center gap-1 justify-center">
                      <X size={14} /> إلغاء
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start gap-4">
                    <CreatorAvatar imageUrl={c.imageUrl} avatar={c.avatar} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-white font-bold">{c.name}</h3>
                          {c.badge && (
                            <span className="orange-badge text-white text-xs px-2 py-0.5 rounded-full">{c.badge}</span>
                          )}
                        </div>
                        {isAdmin && (
                          <div className="flex gap-1">
                            <button onClick={() => handleEdit(c)} className="p-1.5 rounded-lg text-[#555] hover:text-[#f97316] hover:bg-[#f97316]/10 transition-all">
                              <Edit3 size={14} />
                            </button>
                            <button onClick={() => handleDelete(c.id)} className="p-1.5 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </div>
                      <p className="text-[#888] text-sm mt-0.5">{c.role}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[#555] text-xs bg-[#1a1a1a] border border-[#2a2a2a] px-2 py-0.5 rounded-full">{c.platform}</span>
                        {c.followers && <span className="text-[#f97316] text-xs font-medium">{c.followers} متابع</span>}
                      </div>
                    </div>
                  </div>
                  {c.description && (
                    <p className="text-[#666] text-sm mt-3 leading-relaxed">{c.description}</p>
                  )}
                  {c.links.length > 0 && (
                    <div className="flex gap-2 mt-3">
                      {c.links.map((l, li) => (
                        <a key={li} href={l.url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-[#f97316] border border-[#f97316]/30 px-3 py-1.5 rounded-lg hover:bg-[#f97316]/10 transition-all">
                          <ExternalLink size={11} /> {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </motion.div>
          );
        })}
        {creators.length === 0 && (
          <div className="col-span-2 text-center py-16 text-[#555]">
            <Users size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا يوجد صناع محتوى حتى الآن</p>
          </div>
        )}
      </div>
    </div>
  );
}
