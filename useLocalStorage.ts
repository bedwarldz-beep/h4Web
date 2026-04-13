import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Plus, Trash2, Edit3, Save, X, AlertTriangle, Ban, AlertCircle } from 'lucide-react';
import type { Rule } from '../types';

interface RulesPageProps {
  rules: Rule[];
  setRules: (rules: Rule[]) => void;
  isAdmin: boolean;
  onAdminRequired: () => void;
}

const severityConfig = {
  'تحذير': { color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30', icon: AlertTriangle },
  'طرد مؤقت': { color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/30', icon: AlertCircle },
  'حظر دائم': { color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', icon: Ban },
};

const categories = ['السلوك العام', 'المحتوى', 'الخصوصية', 'الإعلانات', 'التفاعل', 'أخرى'];
const severities: Rule['severity'][] = ['تحذير', 'طرد مؤقت', 'حظر دائم'];

/** Render description with \n as real line breaks */
function RuleDescription({ text }: { text: string }) {
  return (
    <div className="text-[#888] text-sm mt-1 leading-relaxed space-y-0.5">
      {text.split('\n').map((line, i) => (
        <p key={i}>{line || '\u00a0'}</p>
      ))}
    </div>
  );
}

// ---- Standalone form fields (outside parent to avoid re-mount on keystroke) ----

interface RuleFormProps {
  title: string;
  description: string;
  category: string;
  severity: Rule['severity'];
  onTitle: (v: string) => void;
  onDescription: (v: string) => void;
  onCategory: (v: string) => void;
  onSeverity: (v: Rule['severity']) => void;
  onSave: () => void;
  onCancel: () => void;
  saveLabel?: string;
}

function RuleForm({
  title, description, category, severity,
  onTitle, onDescription, onCategory, onSeverity,
  onSave, onCancel, saveLabel = 'حفظ',
}: RuleFormProps) {
  return (
    <div className="space-y-3">
      <input
        className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
        placeholder="عنوان القانون"
        value={title}
        onChange={e => onTitle(e.target.value)}
      />
      <div className="space-y-1">
        <textarea
          className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
          placeholder={`وصف القانون\n(اضغط Enter لإضافة سطر جديد)\n\nمثال:\n- لا يُسمح بالشتم\n- لا يُسمح بالإهانة`}
          rows={5}
          value={description}
          onChange={e => onDescription(e.target.value)}
          style={{ resize: 'vertical', minHeight: '100px' }}
        />
        <p className="text-[#444] text-xs">💡 اضغط Enter لإضافة سطر جديد تحت السطر</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <select
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          value={category}
          onChange={e => onCategory(e.target.value)}
        >
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select
          className="input-field px-4 py-2.5 rounded-xl text-sm"
          value={severity}
          onChange={e => onSeverity(e.target.value as Rule['severity'])}
        >
          {severities.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <div className="flex gap-2">
        <button onClick={onSave} className="btn-orange flex-1 py-2.5 rounded-xl font-bold text-sm flex items-center gap-1 justify-center">
          <Save size={14} /> {saveLabel}
        </button>
        <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl font-bold text-sm border border-[#2a2a2a] text-[#888] hover:text-white transition-colors flex items-center gap-1 justify-center">
          <X size={14} /> إلغاء
        </button>
      </div>
    </div>
  );
}

export default function RulesPage({ rules, setRules, isAdmin, onAdminRequired }: RulesPageProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [addForm, setAddForm] = useState({ title: '', description: '', category: categories[0], severity: severities[0] as Rule['severity'] });
  const [editForm, setEditForm] = useState({ title: '', description: '', category: categories[0], severity: severities[0] as Rule['severity'] });

  const handleAdd = () => {
    if (!addForm.title || !addForm.description) return;
    const newRule: Rule = {
      id: Date.now().toString(),
      number: rules.length + 1,
      title: addForm.title,
      description: addForm.description,
      category: addForm.category,
      severity: addForm.severity,
    };
    setRules([...rules, newRule]);
    setAddForm({ title: '', description: '', category: categories[0], severity: severities[0] });
    setShowAdd(false);
  };

  const handleEdit = (rule: Rule) => {
    setEditId(rule.id);
    setEditForm({ title: rule.title, description: rule.description, category: rule.category, severity: rule.severity });
  };

  const handleSaveEdit = () => {
    setRules(rules.map(r => r.id === editId ? { ...r, ...editForm } : r));
    setEditId(null);
  };

  const handleDelete = (id: string) => {
    const updated = rules.filter(r => r.id !== id).map((r, i) => ({ ...r, number: i + 1 }));
    setRules(updated);
  };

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
            <Shield size={18} className="text-[#f97316]" />
          </div>
          <div>
            <h1 className="text-white font-black text-2xl">القوانين</h1>
            <p className="text-[#555] text-sm">{rules.length} قانون مُطبَّق</p>
          </div>
        </div>
        <button
          onClick={() => adminAction(() => setShowAdd(true))}
          className="btn-orange px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-2"
        >
          <Plus size={16} />
          إضافة قانون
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
            <h3 className="text-white font-bold">إضافة قانون جديد</h3>
            <RuleForm
              title={addForm.title}
              description={addForm.description}
              category={addForm.category}
              severity={addForm.severity}
              onTitle={v => setAddForm(f => ({ ...f, title: v }))}
              onDescription={v => setAddForm(f => ({ ...f, description: v }))}
              onCategory={v => setAddForm(f => ({ ...f, category: v }))}
              onSeverity={v => setAddForm(f => ({ ...f, severity: v }))}
              onSave={handleAdd}
              onCancel={() => setShowAdd(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rules List */}
      <div className="space-y-3">
        {rules.map((rule, i) => {
          const cfg = severityConfig[rule.severity];
          const SevIcon = cfg.icon;
          const isEditing = editId === rule.id;
          return (
            <motion.div
              key={rule.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-[#111] border border-[#2a2a2a] rounded-xl p-5 card-hover"
            >
              {isEditing ? (
                <RuleForm
                  title={editForm.title}
                  description={editForm.description}
                  category={editForm.category}
                  severity={editForm.severity}
                  onTitle={v => setEditForm(f => ({ ...f, title: v }))}
                  onDescription={v => setEditForm(f => ({ ...f, description: v }))}
                  onCategory={v => setEditForm(f => ({ ...f, category: v }))}
                  onSeverity={v => setEditForm(f => ({ ...f, severity: v }))}
                  onSave={handleSaveEdit}
                  onCancel={() => setEditId(null)}
                />
              ) : (
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center flex-shrink-0">
                    <span className="text-[#f97316] font-black text-sm">{rule.number}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-white font-bold">{rule.title}</h3>
                      {isAdmin && (
                        <div className="flex gap-1 flex-shrink-0">
                          <button onClick={() => handleEdit(rule)} className="p-1.5 rounded-lg text-[#555] hover:text-[#f97316] hover:bg-[#f97316]/10 transition-all">
                            <Edit3 size={14} />
                          </button>
                          <button onClick={() => handleDelete(rule.id)} className="p-1.5 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                    <RuleDescription text={rule.description} />
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="text-[#555] text-xs bg-[#1a1a1a] border border-[#2a2a2a] px-2 py-0.5 rounded-full">{rule.category}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border flex items-center gap-1 ${cfg.bg} ${cfg.color}`}>
                        <SevIcon size={10} /> {rule.severity}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
        {rules.length === 0 && (
          <div className="text-center py-16 text-[#555]">
            <Shield size={40} className="mx-auto mb-3 opacity-30" />
            <p>لا توجد قوانين حتى الآن</p>
          </div>
        )}
      </div>
    </div>
  );
}
