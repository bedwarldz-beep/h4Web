import type { Creator, Rule } from './types';

export const DEFAULT_ADMIN_CODE = 'iiMo';

export const initialCreators: Creator[] = [
  {
    id: '1',
    name: 'أبو محمد',
    role: 'مؤسس المجتمع',
    platform: 'يوتيوب',
    followers: '١٢٠ ألف',
    description: 'صانع محتوى ترفيهي وتعليمي، مؤسس هذا المجتمع الرائع.',
    avatar: '👑',
    badge: 'مؤسس',
    links: [{ label: 'يوتيوب', url: '#' }],
  },
  {
    id: '2',
    name: 'نورا الإبداع',
    role: 'صانعة محتوى',
    platform: 'تيك توك',
    followers: '٨٥ ألف',
    description: 'محتوى إبداعي وترفيهي يومي، شريكة في بناء المجتمع.',
    avatar: '🌟',
    badge: 'شريك',
    links: [{ label: 'تيك توك', url: '#' }],
  },
  {
    id: '3',
    name: 'سعد التقني',
    role: 'مراجع المحتوى',
    platform: 'تويتر',
    followers: '٤٥ ألف',
    description: 'متخصص في المحتوى التقني والتكنولوجيا.',
    avatar: '⚡',
    links: [{ label: 'تويتر', url: '#' }],
  },
];

export const initialRules: Rule[] = [
  {
    id: '1',
    number: 1,
    title: 'الاحترام المتبادل',
    description: 'يجب على جميع الأعضاء احترام بعضهم البعض وتجنب أي إهانات أو ألفاظ مسيئة تجاه أي شخص.',
    category: 'السلوك العام',
    severity: 'تحذير',
  },
  {
    id: '2',
    number: 2,
    title: 'حظر المحتوى المسيء',
    description: 'يُمنع منعاً باتاً نشر أي محتوى عنصري أو مسيء أو يحتوي على كراهية.',
    category: 'المحتوى',
    severity: 'حظر دائم',
  },
  {
    id: '3',
    number: 3,
    title: 'حماية الخصوصية',
    description: 'لا يجوز نشر معلومات شخصية لأي عضو دون موافقته الصريحة.',
    category: 'الخصوصية',
    severity: 'طرد مؤقت',
  },
  {
    id: '4',
    number: 4,
    title: 'حظر الإعلانات غير المرخصة',
    description: 'يُمنع الترويج لأي منتج أو خدمة أو قناة دون الحصول على إذن مسبق من الإدارة.',
    category: 'الإعلانات',
    severity: 'تحذير',
  },
  {
    id: '5',
    number: 5,
    title: 'الالتزام بموضوع القناة',
    description: 'يجب أن تكون المشاركات ذات صلة بمحتوى المجتمع وموضوعاته الأساسية.',
    category: 'المحتوى',
    severity: 'تحذير',
  },
];
