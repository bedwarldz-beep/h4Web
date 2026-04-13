import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, Plus, Trash2, Edit3, Save, X } from 'lucide-react';
import type { AppLink } from '../types';

interface AppsPageProps {
  links: AppLink[];
  setLinks: (l: AppLink[]) => void;
  isAdmin: boolean;
  onAdminRequired: () => void;
}

const iconOptions = ['🎮', '📱', '💻', '🎙️', '📸', '🎨', '📊', '🔗', '🌐', '⚡', '🔥', '💎', '🎯', '🚀', '⭐', '🏆', '💬', '🎥', '🎵', '🛡️'];
const colorOptions = ['#f97316', '#5865F2', '#22c55e', '#ef4444', '#a855f7', '#06b6d4', '#ec4899', '#eab308', '#ffffff', '#ff0050'];

type AppForm = { label: string; url: string; icon: string; color: string; desc: string };
const emptyForm: AppForm = { label: '', url: '', icon: '🌐', color: '#f97316', desc: '' };

// ---- Standalone form outside parent to prevent re-mount on keystroke ----
interface AppFormFieldsProps {
  form: AppForm;
  setForm: React.Dispatch<React.SetStateAction<AppForm>>;
  onSave: () => void;
  onCancel: () => void;
}

function AppFormFields({ form, setForm, onSave, onCancel }: AppFormFieldsProps) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="اسم التطبيق *"
          value={form.label}
          onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
        />
        <input
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          placeholder="رابط URL *"
          value={form.url}
          onChange={e => setForm(f => ({ ...f, url: e.target.value }))}
          dir="ltr"
        />
      </div>
      <input
        className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
        placeholder="وصف قصير (اختياري)"
        value={form.desc}
        onChange={e => setForm(f => ({ ...f, desc: e.target.value }))}
      />
      <div className="space-y-1">
        <p className="text-[#666] text-xs">أيقونة</p>
        <div className="flex flex-wrap gap-1.5">
          {iconOptions.map(ic => (
            <button key={ic} type="button" onClick={() => setForm(f => ({ ...f, icon: ic }))}
              className={`text-xl p-1.5 rounded-lg transition-all ${
                form.icon === ic ? 'bg-[#f97316]/20 border border-[#f97316]' : 'border border-transparent hover:border-[#2a2a2a]'
              }`}>{ic}</button>
          ))}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-[#666] text-xs">لون البطاقة</p>
        <div className="flex gap-2 flex-wrap">
          {colorOptions.map(c => (
            <button key={c} type="button" onClick={() => setForm(f => ({ ...f, color: c }))}
              className={`w-7 h-7 rounded-lg transition-all border-2 ${
                form.color === c ? 'border-white scale-110' : 'border-transparent'
              }`} style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button onClick={onSave} className="btn-orange flex-1 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1 justify-center">
          <Save size={14} /> حفظ
        </button>
        <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl font-bold text-sm border border-[#2a2a2a] text-[#888] hover:text-white transition-colors flex items-center gap-1 justify-center">
          <X size={14} /> إلغاء
        </button>
      </div>
    </div>
  );
}

export default function AppsPage({ links, setLinks, isAdmin, onAdminRequired }: AppsPageProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [addForm, setAddForm] = useState<AppForm>(emptyForm);
  const [editForm, setEditForm] = useState<AppForm>(emptyForm);

  const adminAction = (fn: () => void) => {
    if (isAdmin) fn();
    else onAdminRequired();
  };

  const handleAdd = () => {
    if (!addForm.label || !addForm.url) return;
    setLinks([...links, { id: Date.now().toString(), ...addForm }]);
    setAddForm(emptyForm);
    setShowAdd(false);
  };

  const handleEdit = (l: AppLink) => {
    setEditId(l.id);
    setEditForm({ label: l.label, url: l.url, icon: l.icon, color: l.color, desc: l.desc || '' });
  };

  const handleSave = () => {
    setLinks(links.map(l => l.id === editId ? { ...l, ...editForm } : l));
    setEditId(null);
  };

  const handleDelete = (id: string) => setLinks(links.filter(l => l.id !== id));

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 border border-[#f97316]/30 flex items-center justify-center">
            <Grid size={18} className="text-[#f97316]" />
          </div>
          <div>
            <h1 className="text-white font-black text-2xl">التطبيقات</h1>
            <p className="text-[#555] text-sm">{links.length} تطبيق</p>
          </div>
        </div>
        <button
          onClick={() => adminAction(() => { setAddForm(emptyForm); setShowAdd(true); })}
          className="btn-orange px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2"
        >
          <Plus size={16} /> إضافة
        </button>
      </div>

      {/* Add Form */}
      <AnimatePresence>
        {showAdd && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#111] border border-[#f97316]/30 rounded-2xl p-5 overflow-hidden"
          >
            <h3 className="text-white font-bold mb-4">إضافة تطبيق جديد</h3>
            <AppFormFields
              form={addForm}
              setForm={setAddForm}
              onSave={handleAdd}
              onCancel={() => setShowAdd(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Apps Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {links.map((link, i) => (
          <motion.div
            key={link.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-[#111] border border-[#2a2a2a] rounded-xl overflow-hidden card-hover"
          >
            {editId === link.id ? (
              <div className="p-4">
                <AppFormFields
                  form={editForm}
                  setForm={setEditForm}
                  onSave={handleSave}
                  onCancel={() => setEditId(null)}
                />
              </div>
            ) : (
              <>
                <div className="h-1.5 w-full" style={{ background: link.color }} />
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: link.color + '18', border: `1px solid ${link.color}33` }}
                    >
                      {link.icon}
                    </div>
                    {isAdmin && (
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(link)}
                          className="p-1.5 rounded-lg text-[#555] hover:text-[#f97316] hover:bg-[#f97316]/10 transition-all">
                          <Edit3 size={13} />
                        </button>
                        <button onClick={() => handleDelete(link.id)}
                          className="p-1.5 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                  <h3 className="text-white font-bold text-sm mb-1">{link.label}</h3>
                  {link.desc && <p className="text-[#666] text-xs mb-3 leading-relaxed">{link.desc}</p>}
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-orange w-full py-2 rounded-xl font-bold text-xs text-center block"
                  >
                    تحميل
                  </a>
                </div>
              </>
            )}
          </motion.div>
        ))}

        {links.length === 0 && (
          <div className="col-span-2 md:col-span-3 text-center py-16 text-[#555]">
            <Grid size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا توجد تطبيقات حتى الآن</p>
          </div>
        )}
      </div>
    </div>
  );
}
