import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardList, Plus, Trash2, Edit3, Save, X,
  CheckCircle, XCircle, Clock, ChevronDown, ChevronUp
} from 'lucide-react';
import type { AppQuestion, ApplicationSubmission } from '../types';
import type { AppUser } from '../components/LoginModal';

interface ApplyPageProps {
  questions: AppQuestion[];
  setQuestions: (q: AppQuestion[]) => void;
  submissions: ApplicationSubmission[];
  setSubmissions: (s: ApplicationSubmission[]) => void;
  isAdmin: boolean;
  onAdminRequired: () => void;
  currentUser: AppUser | null;
}

// لوحة التحكم تظهر فقط لمن سجّل دخول كمسؤول (role === 'مسؤول')
// isAdmin بالكود وحده لا يكفي

const defaultQuestions: AppQuestion[] = [
  { id: '1', question: 'ما اسمك في الديسكورد؟', type: 'text', required: true },
  { id: '2', question: 'كم عمرك؟', type: 'text', required: true },
  { id: '3', question: 'كم ساعة يومياً تستطيع تخصيصها للمجتمع؟', type: 'select', options: ['أقل من ساعة', '1-2 ساعة', '2-4 ساعات', 'أكثر من 4 ساعات'], required: true },
  { id: '4', question: 'هل سبق لك خبرة في الإدارة أو الدعم في مجتمعات أخرى؟', type: 'radio', options: ['نعم', 'لا'], required: true },
  { id: '5', question: 'لماذا تريد الانضمام إلى فريق الدعم؟', type: 'textarea', required: true },
];

const ranks = [
  { name: 'Support Team', icon: '🛡️', color: '#f97316', desc: 'فريق الدعم الأساسي للمجتمع، مسؤولون عن مساعدة الأعضاء وحل مشاكلهم', perks: ['صلاحية كتم الأعضاء', 'إدارة الشكاوى', 'شارة Support خاصة', 'وصول لقنوات الإدارة'] },
  { name: 'Moderator', icon: '⚡', color: '#5865F2', desc: 'مشرفون متقدمون بصلاحيات أوسع', perks: ['حظر وطرد الأعضاء', 'إدارة القنوات', 'شارة Mod خاصة', 'صلاحيات متقدمة'] },
  { name: 'Admin', icon: '👑', color: '#f97316', desc: 'مديرو المجتمع بصلاحيات كاملة', perks: ['صلاحيات كاملة', 'إدارة الفريق', 'تعديل الموقع', 'شارة Admin خاصة'] },
];

// ---- Standalone question form ----
interface QuestionFormProps {
  form: Partial<AppQuestion>;
  setForm: React.Dispatch<React.SetStateAction<Partial<AppQuestion>>>;
  onSave: () => void;
  onCancel: () => void;
}

function QuestionForm({ form, setForm, onSave, onCancel }: QuestionFormProps) {
  const [optionInput, setOptionInput] = useState('');
  return (
    <div className="space-y-3">
      <textarea
        className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
        placeholder="نص السؤال *"
        rows={2}
        value={form.question || ''}
        onChange={e => setForm(f => ({ ...f, question: e.target.value }))}
        style={{ resize: 'vertical' }}
      />
      <div className="grid grid-cols-2 gap-3">
        <select className="input-field px-4 py-2.5 rounded-xl text-sm"
          value={form.type || 'text'}
          onChange={e => setForm(f => ({ ...f, type: e.target.value as AppQuestion['type'] }))}>
          <option value="text">نص قصير</option>
          <option value="textarea">نص طويل</option>
          <option value="select">قائمة اختيار</option>
          <option value="radio">اختيار واحد</option>
        </select>
        <label className="flex items-center gap-2 text-[#888] text-sm cursor-pointer">
          <input type="checkbox" checked={form.required || false}
            onChange={e => setForm(f => ({ ...f, required: e.target.checked }))}
            className="accent-[#f97316] w-4 h-4" />
          إجباري
        </label>
      </div>
      {(form.type === 'select' || form.type === 'radio') && (
        <div className="space-y-2">
          <p className="text-[#666] text-xs">خيارات الإجابة</p>
          <div className="flex gap-2">
            <input className="input-field flex-1 px-3 py-2 rounded-xl text-sm" placeholder="أضف خيار..."
              value={optionInput} onChange={e => setOptionInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && optionInput.trim()) {
                  setForm(f => ({ ...f, options: [...(f.options || []), optionInput.trim()] }));
                  setOptionInput('');
                }
              }} />
            <button type="button" onClick={() => {
              if (optionInput.trim()) {
                setForm(f => ({ ...f, options: [...(f.options || []), optionInput.trim()] }));
                setOptionInput('');
              }
            }} className="btn-orange px-3 py-2 rounded-xl text-sm font-bold">+</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {(form.options || []).map((opt, i) => (
              <span key={i} className="flex items-center gap-1 bg-[#1a1a1a] border border-[#2a2a2a] px-3 py-1 rounded-full text-xs text-white">
                {opt}
                <button onClick={() => setForm(f => ({ ...f, options: f.options?.filter((_, j) => j !== i) }))} className="text-red-400 hover:text-red-300 mr-1">×</button>
              </span>
            ))}
          </div>
        </div>
      )}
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

export default function ApplyPage({
  questions, setQuestions, submissions, setSubmissions,
  isAdmin, onAdminRequired, currentUser
}: ApplyPageProps) {
  // لوحة التحكم تظهر لأي شخص دخل وضع الإدارة (بالكود أو بالحساب)
  const isLoggedInAdmin = isAdmin;

  const [tab, setTab] = useState<'apply' | 'ranks' | 'admin'>('apply');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [mySubmission, setMySubmission] = useState<ApplicationSubmission | null>(null);
  const [showAddQ, setShowAddQ] = useState(false);
  const [editQId, setEditQId] = useState<string | null>(null);
  const [addQForm, setAddQForm] = useState<Partial<AppQuestion>>({ type: 'text', required: true, options: [] });
  const [editQForm, setEditQForm] = useState<Partial<AppQuestion>>({ type: 'text', required: true, options: [] });
  const [expandedSub, setExpandedSub] = useState<string | null>(null);
  const [adminNote, setAdminNote] = useState('');

  const initQuestions = questions.length > 0 ? questions : defaultQuestions;

  // Check if user already applied
  const existingSubmission = submissions.find(s => s.applicantId === (currentUser?.id || ''));

  const handleSubmit = () => {
    const unanswered = initQuestions.filter(q => q.required && !answers[q.id]?.trim());
    if (unanswered.length > 0) return;
    const sub: ApplicationSubmission = {
      id: Date.now().toString(),
      applicantName: currentUser?.username || 'زائر',
      applicantId: currentUser?.id || 'guest_' + Date.now(),
      answers: initQuestions.map(q => ({ questionId: q.id, question: q.question, answer: answers[q.id] || '' })),
      submittedAt: new Date().toLocaleString('ar-SA'),
      status: 'pending',
    };
    setSubmissions([...submissions, sub]);
    setMySubmission(sub);
    setSubmitted(true);
  };

  const handleDecision = (id: string, status: 'accepted' | 'rejected') => {
    setSubmissions(submissions.map(s => s.id === id ? { ...s, status, adminNote } : s));
    setAdminNote('');
  };

  const handleAddQ = () => {
    if (!addQForm.question) return;
    const newQ: AppQuestion = {
      id: Date.now().toString(),
      question: addQForm.question,
      type: addQForm.type || 'text',
      options: addQForm.options,
      required: addQForm.required ?? true,
    };
    setQuestions([...initQuestions, newQ]);
    setAddQForm({ type: 'text', required: true, options: [] });
    setShowAddQ(false);
  };

  const handleEditQ = (q: AppQuestion) => {
    setEditQId(q.id);
    setEditQForm({ ...q, options: q.options ? [...q.options] : [] });
  };

  const handleSaveQ = () => {
    setQuestions(initQuestions.map(q => q.id === editQId ? { ...q, ...editQForm } as AppQuestion : q));
    setEditQId(null);
  };

  const handleDeleteQ = (id: string) => setQuestions(initQuestions.filter(q => q.id !== id));

  const pendingCount = submissions.filter(s => s.status === 'pending').length;

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 border border-[#f97316]/30 flex items-center justify-center">
          <ClipboardList size={18} className="text-[#f97316]" />
        </div>
        <div>
          <h1 className="text-white font-black text-2xl">التقديم على الإدارة</h1>
          <p className="text-[#555] text-sm">انضم إلى فريق Support Team</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#1a1a1a] rounded-xl p-1">
        <button onClick={() => setTab('apply')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
            tab === 'apply' ? 'btn-orange' : 'text-[#666] hover:text-white'
          }`}>التقديم</button>
        <button onClick={() => setTab('ranks')}
          className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${
            tab === 'ranks' ? 'btn-orange' : 'text-[#666] hover:text-white'
          }`}>الرتب</button>
        {isLoggedInAdmin && (
          <button onClick={() => setTab('admin')}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1 justify-center ${
              tab === 'admin' ? 'btn-orange' : 'text-[#666] hover:text-white'
            }`}>
            لوحة التحكم
            {pendingCount > 0 && <span className="bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{pendingCount}</span>}
          </button>
        )}
      </div>

      {/* ===== APPLY TAB ===== */}
      {tab === 'apply' && (
        <div className="space-y-4">
          {/* Already applied */}
          {existingSubmission ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-6 text-center space-y-4">
              {existingSubmission.status === 'pending' && (
                <>
                  <Clock size={48} className="mx-auto text-yellow-400" />
                  <h2 className="text-white font-black text-xl">تم إرسال طلبك!</h2>
                  <p className="text-[#888]">طلبك قيد المراجعة من قبل الإدارة. سنُعلمك بالنتيجة قريباً.</p>
                  <span className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 px-4 py-2 rounded-full text-sm font-bold">
                    <Clock size={14} /> قيد المراجعة
                  </span>
                </>
              )}
              {existingSubmission.status === 'accepted' && (
                <>
                  <CheckCircle size={48} className="mx-auto text-green-400" />
                  <h2 className="text-white font-black text-xl">مبروك! تم قبول طلبك ❤️</h2>
                  <p className="text-[#888]">تم قبولك في فريق Support Team. تواصل مع الإدارة للبدء.</p>
                  <div className="inline-flex items-center gap-2 bg-green-400/10 border border-green-400/30 text-green-400 px-4 py-2 rounded-full text-sm font-bold">
                    🛡️ Support Team
                  </div>
                  {existingSubmission.adminNote && (
                    <p className="text-[#888] text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
                      ملاحظة الإدارة: {existingSubmission.adminNote}
                    </p>
                  )}
                </>
              )}
              {existingSubmission.status === 'rejected' && (
                <>
                  <XCircle size={48} className="mx-auto text-red-400" />
                  <h2 className="text-white font-black text-xl">للأسف، تم رفض طلبك</h2>
                  <p className="text-[#888]">يمكنك التقديم مرة أخرى بعد 30 يوماً. حاول تحسين إجاباتك.</p>
                  <span className="inline-flex items-center gap-2 bg-red-400/10 border border-red-400/30 text-red-400 px-4 py-2 rounded-full text-sm font-bold">
                    <XCircle size={14} /> مرفوض
                  </span>
                  {existingSubmission.adminNote && (
                    <p className="text-[#888] text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-3">
                      سبب الرفض: {existingSubmission.adminNote}
                    </p>
                  )}
                </>
              )}
            </motion.div>
          ) : submitted && mySubmission ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="bg-[#111] border border-green-400/30 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle size={48} className="mx-auto text-green-400" />
              <h2 className="text-white font-black text-xl">تم إرسال طلبك بنجاح!</h2>
              <p className="text-[#888]">سيتم مراجعة طلبك من قبل الإدارة وستصلك النتيجة قريباً.</p>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {/* Questions */}
              {initQuestions.map((q, i) => (
                <motion.div key={q.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="bg-[#111] border border-[#2a2a2a] rounded-xl p-5">
                  <p className="text-white font-medium mb-3">
                    <span className="text-[#f97316] font-black ml-2">{i + 1}.</span>
                    {q.question}
                    {q.required && <span className="text-red-400 mr-1">*</span>}
                  </p>
                  {q.type === 'text' && (
                    <input className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
                      placeholder="أدخل إجابتك..."
                      value={answers[q.id] || ''}
                      onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))} />
                  )}
                  {q.type === 'textarea' && (
                    <textarea className="input-field w-full px-4 py-2.5 rounded-xl text-sm" rows={4}
                      placeholder="أدخل إجابتك..."
                      value={answers[q.id] || ''}
                      onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}
                      style={{ resize: 'vertical' }} />
                  )}
                  {q.type === 'select' && (
                    <select className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
                      value={answers[q.id] || ''}
                      onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}>
                      <option value="">— اختر إجابة —</option>
                      {q.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  )}
                  {q.type === 'radio' && (
                    <div className="flex flex-wrap gap-3">
                      {q.options?.map(opt => (
                        <label key={opt} className={`flex items-center gap-2 px-4 py-2 rounded-xl border cursor-pointer transition-all ${
                          answers[q.id] === opt
                            ? 'border-[#f97316] bg-[#f97316]/10 text-[#f97316]'
                            : 'border-[#2a2a2a] text-[#aaa] hover:border-[#f97316]/40'
                        }`}>
                          <input type="radio" name={q.id} value={opt} checked={answers[q.id] === opt}
                            onChange={() => setAnswers(a => ({ ...a, [q.id]: opt }))} className="hidden" />
                          {opt}
                        </label>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <button onClick={handleSubmit} className="btn-orange w-full py-3 rounded-xl font-bold text-base">
                إرسال الطلب →
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===== RANKS TAB ===== */}
      {tab === 'ranks' && (
        <div className="space-y-4">
          <div className="bg-[#111] border border-[#f97316]/20 rounded-2xl p-5">
            <h2 className="text-white font-bold text-lg mb-1">شرح الرتب</h2>
            <p className="text-[#666] text-sm">كل رتبة لها صلاحيات ومسؤوليات خاصة داخل المجتمع.</p>
          </div>
          {ranks.map((rank, i) => (
            <motion.div key={rank.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-[#111] border border-[#2a2a2a] rounded-xl overflow-hidden card-hover">
              <div className="h-1" style={{ background: rank.color }} />
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: rank.color + '18', border: `1px solid ${rank.color}33` }}>
                    {rank.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-black text-lg">{rank.name}</h3>
                    <p className="text-[#666] text-sm">{rank.desc}</p>
                  </div>
                  {i === 0 && (
                    <span className="mr-auto text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: rank.color + '20', color: rank.color, border: `1px solid ${rank.color}40` }}>
                      التقديم متاح
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {rank.perks.map(perk => (
                    <div key={perk} className="flex items-center gap-2 text-sm text-[#aaa]">
                      <span style={{ color: rank.color }}>✓</span> {perk}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* ===== ADMIN TAB ===== */}
      {tab === 'admin' && isLoggedInAdmin && (
        <div className="space-y-6">
          {/* Questions manager */}
          <div className="bg-[#111] border border-[#2a2a2a] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-bold">أسئلة الاختبار</h2>
              <button onClick={() => { setAddQForm({ type: 'text', required: true, options: [] }); setShowAddQ(true); }}
                className="btn-orange px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1">
                <Plus size={13} /> سؤال جديد
              </button>
            </div>

            <AnimatePresence>
              {showAddQ && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="border border-[#f97316]/30 rounded-xl p-4 overflow-hidden">
                  <QuestionForm form={addQForm} setForm={setAddQForm} onSave={handleAddQ} onCancel={() => setShowAddQ(false)} />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-2">
              {initQuestions.map((q, i) => (
                <div key={q.id} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-4">
                  {editQId === q.id ? (
                    <QuestionForm form={editQForm} setForm={setEditQForm} onSave={handleSaveQ} onCancel={() => setEditQId(null)} />
                  ) : (
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <span className="text-[#f97316] font-black text-sm ml-2">{i + 1}.</span>
                        <span className="text-white text-sm">{q.question}</span>
                        <div className="flex gap-2 mt-1">
                          <span className="text-[#555] text-xs bg-[#111] border border-[#2a2a2a] px-2 py-0.5 rounded-full">{q.type}</span>
                          {q.required && <span className="text-red-400 text-xs">* إجباري</span>}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => handleEditQ(q)} className="p-1.5 rounded-lg text-[#555] hover:text-[#f97316] hover:bg-[#f97316]/10 transition-all"><Edit3 size={13} /></button>
                        <button onClick={() => handleDeleteQ(q.id)} className="p-1.5 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all"><Trash2 size={13} /></button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submissions */}
          <div className="space-y-3">
            <h2 className="text-white font-bold">الطلبات ({submissions.length})</h2>
            {submissions.length === 0 && (
              <div className="text-center py-10 text-[#555]">
                <ClipboardList size={36} className="mx-auto mb-2 opacity-30" />
                <p>لا توجد طلبات حتى الآن</p>
              </div>
            )}
            {submissions.map(sub => (
              <div key={sub.id} className="bg-[#111] border border-[#2a2a2a] rounded-xl overflow-hidden">
                {/* Sub header */}
                <div className="flex items-center justify-between p-4 cursor-pointer"
                  onClick={() => setExpandedSub(expandedSub === sub.id ? null : sub.id)}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-lg">
                      {sub.status === 'accepted' ? '✅' : sub.status === 'rejected' ? '❌' : '⏳'}
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{sub.applicantName}</p>
                      <p className="text-[#555] text-xs">{sub.submittedAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                      sub.status === 'accepted' ? 'bg-green-400/10 text-green-400 border border-green-400/30' :
                      sub.status === 'rejected' ? 'bg-red-400/10 text-red-400 border border-red-400/30' :
                      'bg-yellow-400/10 text-yellow-400 border border-yellow-400/30'
                    }`}>
                      {sub.status === 'accepted' ? 'مقبول' : sub.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                    </span>
                    {expandedSub === sub.id ? <ChevronUp size={16} className="text-[#555]" /> : <ChevronDown size={16} className="text-[#555]" />}
                  </div>
                </div>

                {/* Expanded answers + decision */}
                <AnimatePresence>
                  {expandedSub === sub.id && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                      className="overflow-hidden border-t border-[#2a2a2a]">
                      <div className="p-4 space-y-3">
                        {sub.answers.map((a, i) => (
                          <div key={i} className="space-y-1">
                            <p className="text-[#888] text-xs">{a.question}</p>
                            <p className="text-white text-sm bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-3 py-2">{a.answer || '—'}</p>
                          </div>
                        ))}

                        {sub.status === 'pending' && (
                          <div className="space-y-2 pt-2 border-t border-[#2a2a2a]">
                            <input className="input-field w-full px-4 py-2.5 rounded-xl text-sm"
                              placeholder="ملاحظة للمتقدم (اختياري)"
                              value={adminNote}
                              onChange={e => setAdminNote(e.target.value)} />
                            <div className="flex gap-2">
                              <button onClick={() => handleDecision(sub.id, 'accepted')}
                                className="flex-1 py-2.5 rounded-xl font-bold text-sm bg-green-500/10 border border-green-500/30 text-green-400 hover:bg-green-500/20 transition-all flex items-center gap-1 justify-center">
                                <CheckCircle size={14} /> قبول
                              </button>
                              <button onClick={() => handleDecision(sub.id, 'rejected')}
                                className="flex-1 py-2.5 rounded-xl font-bold text-sm bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all flex items-center gap-1 justify-center">
                                <XCircle size={14} /> رفض
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
