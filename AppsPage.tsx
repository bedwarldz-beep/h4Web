import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, LogOut, Lock, User } from 'lucide-react';
import Sidebar from './components/Sidebar';
import AdminModal from './components/AdminModal';
import LoginModal, { type AppUser } from './components/LoginModal';
import HomePage from './pages/HomePage';
import RulesPage from './pages/RulesPage';
import CreatorsPage from './pages/CreatorsPage';
import SettingsPage from './pages/SettingsPage';
import AppsPage from './pages/AppsPage';
import ApplyPage from './pages/ApplyPage';
import { initialCreators, initialRules } from './data';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { ActivePage, Creator, Rule, AppLink, SiteSettings, AppQuestion, ApplicationSubmission } from './types';

const defaultUsers: AppUser[] = [
  { id: '1', username: 'iiMooH4', password: 'admin123', role: 'مسؤول', avatar: '👑', joinedAt: '2025' },
];

const defaultSettings: SiteSettings = {
  siteName: 'iiMooH4',
  siteDesc: 'المنصة الرسمية',
  logoUrl: '',
  logoEmoji: '🎮',
};

const defaultLinks: AppLink[] = [];

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [creators, setCreators] = useLocalStorage<Creator[]>('iiMooH4_creators', initialCreators);
  const [rules, setRules] = useLocalStorage<Rule[]>('iiMooH4_rules', initialRules);
  const [users, setUsers] = useLocalStorage<AppUser[]>('iiMooH4_users', defaultUsers);
  const [currentUser, setCurrentUser] = useLocalStorage<AppUser | null>('iiMooH4_currentUser', null);
  const [settings, setSettings] = useLocalStorage<SiteSettings>('iiMooH4_settings', defaultSettings);
  const [links, setLinks] = useLocalStorage<AppLink[]>('iiMooH4_links', defaultLinks);
  const [questions, setQuestions] = useLocalStorage<AppQuestion[]>('iiMooH4_questions', []);
  const [submissions, setSubmissions] = useLocalStorage<ApplicationSubmission[]>('iiMooH4_submissions', []);

  const pageTitle: Record<ActivePage, string> = {
    home: 'الرئيسية',
    rules: 'القوانين',
    creators: 'صناع المحتوى',
    apps: 'التطبيقات',
    apply: 'التقديم على الإدارة',
    settings: 'إعدادات الموقع',
  };

  const handleLogin = (user: AppUser) => {
    setCurrentUser(user);
    if (user.role === 'مسؤول') setIsAdmin(true);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex" dir="rtl">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        isAdmin={isAdmin}
        settings={settings}
        links={links}
      />

      <div className="flex-1 md:mr-64 min-h-screen flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1a1a1a] px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-6 bg-[#f97316] rounded-full"></div>
            <h2 className="text-white font-bold text-lg">{pageTitle[activePage]}</h2>
          </div>

          <div className="flex items-center gap-2">
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-full px-3 py-1.5">
                  <span className="text-base">{currentUser.avatar}</span>
                  <span className="text-white text-xs font-medium hidden sm:inline">{currentUser.username}</span>
                  {currentUser.role === 'مسؤول' && (
                    <span className="orange-badge text-white text-xs px-1.5 py-0.5 rounded-full hidden sm:inline">مسؤول</span>
                  )}
                </div>
                <button onClick={handleLogout}
                  className="p-2 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all"
                  title="تسجيل خروج">
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowLoginModal(true)}
                className="flex items-center gap-2 text-[#aaa] hover:text-[#f97316] text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-[#f97316]/10 border border-[#2a2a2a] hover:border-[#f97316]/30">
                <User size={14} />
                <span className="hidden sm:inline">دخول</span>
              </button>
            )}

            {isAdmin ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:flex items-center gap-1.5 text-[#f97316] text-xs font-medium bg-[#f97316]/10 border border-[#f97316]/30 px-3 py-1.5 rounded-full">
                  <Settings size={12} className="animate-spin" style={{ animationDuration: '3s' }} />
                  وضع الإدارة
                </span>
                <button onClick={() => setIsAdmin(false)}
                  className="p-2 rounded-lg text-[#555] hover:text-red-400 hover:bg-red-400/10 transition-all"
                  title="خروج من وضع الإدارة">
                  <Lock size={15} />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowAdminModal(true)}
                className="flex items-center gap-2 text-[#555] hover:text-[#f97316] text-sm transition-colors px-3 py-1.5 rounded-lg hover:bg-[#f97316]/10 border border-transparent hover:border-[#f97316]/20">
                <Lock size={14} />
                <span className="hidden sm:inline">إدارة</span>
              </button>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {activePage === 'home' && <HomePage creators={creators} rules={rules} setActivePage={setActivePage} />}
              {activePage === 'rules' && (
                <RulesPage rules={rules} setRules={setRules} isAdmin={isAdmin} onAdminRequired={() => setShowAdminModal(true)} />
              )}
              {activePage === 'creators' && (
                <CreatorsPage creators={creators} setCreators={setCreators} isAdmin={isAdmin} onAdminRequired={() => setShowAdminModal(true)} />
              )}
              {activePage === 'apps' && (
                <AppsPage links={links} setLinks={setLinks} isAdmin={isAdmin} onAdminRequired={() => setShowAdminModal(true)} />
              )}
              {activePage === 'apply' && (
                <ApplyPage
                  questions={questions}
                  setQuestions={setQuestions}
                  submissions={submissions}
                  setSubmissions={setSubmissions}
                  isAdmin={isAdmin}
                  onAdminRequired={() => setShowAdminModal(true)}
                  currentUser={currentUser}
                />
              )}
              {activePage === 'settings' && isAdmin && (
                <SettingsPage settings={settings} setSettings={setSettings} links={links} setLinks={setLinks} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        users={users}
        setUsers={setUsers}
        onLogin={handleLogin}
        isAdmin={isAdmin}
      />

      <AdminModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
        onSuccess={() => setIsAdmin(true)}
      />
    </div>
  );
}
