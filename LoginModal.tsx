import { motion } from 'framer-motion';
import { Users, Shield, Star, Zap, MessageCircle, Trophy } from 'lucide-react';
import type { Creator, Rule } from '../types';

interface HomePageProps {
  creators: Creator[];
  rules: Rule[];
  setActivePage: (p: 'home' | 'rules' | 'creators') => void;
}

const stats = [
  { icon: Users, label: 'صناع المحتوى', value: '', key: 'creators' },
  { icon: Shield, label: 'القوانين', value: '', key: 'rules' },
  { icon: Trophy, label: 'مجتمع نشط', value: '٢٤/٧', key: '' },
];

const features = [
  { icon: Star, title: 'محتوى مميز', desc: 'أفضل المحتوى العربي من أمهر صناع المحتوى واللاعبين' },
  { icon: Zap, title: 'تحديثات مستمرة', desc: 'محتوى جديد يومياً لإبقائك على اطلاع دائم' },
  { icon: MessageCircle, title: 'مجتمع تفاعلي', desc: 'تواصل مع صناع المحتوى واللاعبين والمشتركين' },
];

export default function HomePage({ creators, rules, setActivePage }: HomePageProps) {
  return (
    <div className="space-y-8 animate-fadeInUp">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative rounded-2xl overflow-hidden border border-[#2a2a2a] p-8 md:p-12"
        style={{ background: 'linear-gradient(135deg, #111 0%, #1a0f00 50%, #111 100%)' }}
      >
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 50%, #f97316 0%, transparent 50%)'
        }} />
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-[#f97316]/10 border border-[#f97316]/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse-orange"></span>
            <span className="text-[#f97316] text-sm font-medium">iiMooH4 الرسمي</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            <span className="text-white">أهلاً بك في </span>
            <span className="text-gradient">مجتمعنا</span>
          </h1>
          <p className="text-[#f97316] text-xl md:text-2xl font-black mb-3 tracking-wide">
            لصناع المحتوى واللاعبين 🎮🎬
          </p>
          <p className="text-[#888] text-base max-w-xl mx-auto leading-relaxed">
            منصة عربية جامعة تضم أفضل صناع المحتوى واللاعبين، نبني معاً مجتمعاً راقياً بمحتوى هادف وترفيه لا يُنسى.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-8">
            <button
              onClick={() => setActivePage('creators')}
              className="btn-orange px-6 py-2.5 rounded-xl font-bold text-sm"
            >
              تعرف على صناع المحتوى
            </button>
            <button
              onClick={() => setActivePage('rules')}
              className="px-6 py-2.5 rounded-xl font-bold text-sm border border-[#2a2a2a] text-[#aaa] hover:border-[#f97316]/50 hover:text-[#f97316] transition-all"
            >
              اطلع على القوانين
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((s, i) => {
          const Icon = s.icon;
          const val = s.key === 'creators' ? creators.length.toString() : s.key === 'rules' ? rules.length.toString() : s.value;
          return (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="bg-[#111] border border-[#2a2a2a] rounded-xl p-4 text-center card-hover"
            >
              <Icon size={22} className="text-[#f97316] mx-auto mb-2" />
              <p className="text-2xl font-black text-white">{val}</p>
              <p className="text-[#666] text-xs mt-1">{s.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Features */}
      <div>
        <h2 className="text-white font-bold text-xl mb-4">لماذا iiMooH4؟</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 * i }}
                className="bg-[#111] border border-[#2a2a2a] rounded-xl p-5 card-hover"
              >
                <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 border border-[#f97316]/20 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-[#f97316]" />
                </div>
                <h3 className="text-white font-bold mb-1">{f.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Latest creators preview */}
      {creators.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-xl">أبرز صناع المحتوى</h2>
            <button onClick={() => setActivePage('creators')} className="text-[#f97316] text-sm hover:underline">عرض الكل</button>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {creators.slice(0, 2).map((c) => (
              <div key={c.id} className="bg-[#111] border border-[#2a2a2a] rounded-xl p-4 flex items-center gap-4 card-hover">
                <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center text-2xl flex-shrink-0">
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-bold text-sm">{c.name}</h3>
                    {c.badge && <span className="orange-badge text-white text-xs px-2 py-0.5 rounded-full">{c.badge}</span>}
                  </div>
                  <p className="text-[#666] text-xs mt-0.5">{c.role} · {c.platform}</p>
                  <p className="text-[#f97316] text-xs mt-0.5 font-medium">{c.followers} متابع</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
