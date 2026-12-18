import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit3, Lock, ShieldCheck, Sparkles, Check, RefreshCw, FileText, Upload, Image as ImageIcon, MessageCircle, Instagram, ArrowRight, Zap, Copy, ExternalLink, Eye, X, Tag, Percent, TrendingDown, Wand2, ArrowLeftRight, Loader2, AlertCircle } from 'lucide-react';
import { Product, Size, Category, KitType, BlogPost } from '../types';
import { ImageDropzone } from '../components/ImageDropzone';
import { TOP_CLUBS, TOP_NATIONS } from '../data/teamsList';
import { subscribeContactMessages, dbDeleteContactMessage } from '../lib/firebase';
import { optimizeProductImages, compressImage, FALLBACK_JERSEY_IMAGE, INLINE_SVG_JERSEY } from '../lib/imageUtils';
import { AI_PRICING_TIERS, AI_PRICING_TIER_LIST, BLACK_FRIDAY_PRICE, PricingTierId } from '../lib/pricingTiers';
import { formatDaysAgo } from '../lib/dateUtils';
import { watchAdminUser, isAdminUser, signInAdmin, signOutAdmin, adminAuthHeader, ADMIN_EMAILS } from '../lib/adminAuth';
import type { User } from 'firebase/auth';
import { INITIAL_PRODUCTS } from '../data/initialData';

interface AdminPageProps {
  products: Product[];
  blogPosts: BlogPost[];
  onAddProduct: (product: Partial<Product>) => Promise<void>;
  onUpdateProduct?: (productId: string, product: Partial<Product>) => Promise<void>;
  onDeleteProduct: (productId: string) => Promise<void>;
  onAddBlogPost: (post: Partial<BlogPost>) => Promise<void>;
  onUpdateBlogPost?: (slug: string, post: Partial<BlogPost>) => Promise<void>;
  onDeleteBlogPost?: (slug: string) => Promise<void>;
  lang: 'ka' | 'en';
}

const INSTAGRAM_PRESETS: Array<Partial<Product> & { captionSampleKa: string }> = [
  {
    titleKa: 'ლამინ იამალი (Lamine Yamal) — Spain 2026 World Cup',
    titleEn: 'Lamine Yamal — Spain 2026 World Cup',
    playerSlug: 'yamal',
    playerKa: 'ლამინ იამალი',
    playerEn: 'Lamine Yamal',
    number: 19,
    nationalTeamKa: 'ესპანეთი',
    nationalTeamEn: 'Spain',
    teamSlug: 'spain',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['M', 'L', 'XL'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: true,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[0]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Lamine Yamal #19 — Spain 2026 World Cup Player Version | 💰 49₾ (ფასდაკლება!) | 📏 M, L, XL.',
    descriptionEn: 'Lamine Yamal #19 Spain 2026 World Cup Player Version | 49 GEL (Sale!) | Sizes: M, L, XL.',
    captionSampleKa: 'Lamine Yamal — Spain 2026 World Cup\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: M, L, XL\n🔥 ესპანეთი #19 Player Version'
  },
  {
    titleKa: 'ჯუდ ბელინგემი (Jude Bellingham) — England 2026 World Cup',
    titleEn: 'Jude Bellingham — England 2026 World Cup',
    playerSlug: 'bellingham',
    playerKa: 'ჯუდ ბელინგემი',
    playerEn: 'Jude Bellingham',
    number: 10,
    nationalTeamKa: 'ინგლისი',
    nationalTeamEn: 'England',
    teamSlug: 'england',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['S', 'M', 'L', 'XL'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: true,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[4]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Jude Bellingham — England 2026 World Cup #10 | 💰 49₾ (ფასდაკლება!) | 📏 S, M, L, XL.',
    descriptionEn: 'Jude Bellingham England 2026 World Cup Player Version | 49 GEL | Sizes S, M, L, XL.',
    captionSampleKa: 'Jude Bellingham — England 2026 World Cup\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: S, M, L, XL\n🔥 ინგლისი #10 Player Version'
  },
  {
    titleKa: 'ლიონელ მესი (Lionel Messi) — Argentina 2026 World Cup',
    titleEn: 'Lionel Messi — Argentina 2026 World Cup',
    playerSlug: 'messi',
    playerKa: 'ლიონელ მესი',
    playerEn: 'Lionel Messi',
    number: 10,
    nationalTeamKa: 'არგენტინა',
    nationalTeamEn: 'Argentina',
    teamSlug: 'argentina',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['M', 'L', 'XL'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: true,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[0]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Lionel Messi #10 — Argentina 2026 World Cup Player Version | 💰 49₾ (ფასდაკლება!) | 📏 M, L, XL.',
    descriptionEn: 'Lionel Messi #10 Argentina 2026 World Cup Kit | 49 GEL | Sizes M, L, XL.',
    captionSampleKa: 'Lionel Messi — Argentina 2026 World Cup\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: M, L, XL\n🔥 არგენტინა #10 Player Version'
  },
  {
    titleKa: 'კრიშტიანუ რონალდუ (Cristiano Ronaldo) — Portugal 2026 World Cup',
    titleEn: 'Cristiano Ronaldo — Portugal 2026 World Cup',
    playerSlug: 'ronaldo',
    playerKa: 'კრიშტიანუ რონალდუ',
    playerEn: 'Cristiano Ronaldo',
    number: 7,
    nationalTeamKa: 'პორტუგალია',
    nationalTeamEn: 'Portugal',
    teamSlug: 'portugal',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['M', 'L', 'XL'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: true,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[7]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Cristiano Ronaldo #7 — Portugal 2026 World Cup Player Version | 💰 49₾ (ფასდაკლება!) | 📏 M, L, XL.',
    descriptionEn: 'Cristiano Ronaldo #7 Portugal 2026 World Cup Player Version | 49 GEL.',
    captionSampleKa: 'Cristiano Ronaldo — Portugal 2026 World Cup\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: M, L, XL\n🔥 პორტუგალია #7 Player Version'
  },
  {
    titleKa: 'კილიან მბაპე (Kylian Mbappé) — France 2026 World Cup',
    titleEn: 'Kylian Mbappé — France 2026 World Cup',
    playerSlug: 'mbappe',
    playerKa: 'კილიან მბაპე',
    playerEn: 'Kylian Mbappé',
    number: 10,
    nationalTeamKa: 'საფრანგეთი',
    nationalTeamEn: 'France',
    teamSlug: 'france',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['S', 'M', 'L', 'XL'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: true,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[5]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Kylian Mbappé #10 — France 2026 World Cup Player Version | 💰 49₾ (ფასდაკლება!) | 📏 S, M, L, XL.',
    descriptionEn: 'Kylian Mbappé #10 France 2026 World Cup Player Version | 49 GEL.',
    captionSampleKa: 'Kylian Mbappé — France 2026 World Cup\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: S, M, L, XL\n🔥 საფრანგეთი #10'
  },
  {
    titleKa: 'ჯამალ მუსიალა (Jamal Musiala) — Germany 2026 World Cup',
    titleEn: 'Jamal Musiala — Germany 2026 World Cup',
    playerSlug: 'musiala',
    playerKa: 'ჯამალ მუსიალა',
    playerEn: 'Jamal Musiala',
    number: 10,
    nationalTeamKa: 'გერმანია',
    nationalTeamEn: 'Germany',
    teamSlug: 'germany',
    category: 'Jersey' as Category,
    kitType: 'Player Version' as KitType,
    sizes: ['M', 'L'] as Size[],
    price: 49,
    originalPrice: 67,
    isFeatured: false,
    isWc26: true,
    isNiche: true,
    imageFront: INITIAL_PRODUCTS[9]?.imageFront || INLINE_SVG_JERSEY,
    descriptionKa: '🔥 Jamal Musiala #10 — Germany 2026 World Cup Player Version | 💰 49₾ (ფასდაკლება!) | 📏 M, L.',
    descriptionEn: 'Jamal Musiala #10 Germany 2026 World Cup Player Version | 49 GEL.',
    captionSampleKa: 'Jamal Musiala — Germany 2026 World Cup #10\n💰 ფასი: 49₾ (ფასდაკლება!)\n📏 ზომა: M, L\n🔥 გერმანია #10'
  }
];

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  blogPosts,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onAddBlogPost,
  onUpdateBlogPost,
  onDeleteBlogPost,
  lang
}) => {
  // Google sign-in (Firebase Auth). Database rules enforce the same admin list on the server.
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [authError, setAuthError] = useState('');
  const isAuthenticated = isAdminUser(adminUser);

  useEffect(
    () =>
      watchAdminUser(user => {
        setAdminUser(user);
        setAuthChecked(true);
      }),
    []
  );

  const [activeTab, setActiveTab] = useState<'products' | 'instagram' | 'gallery' | 'blog' | 'messages'>('products');
  const [contactMessages, setContactMessages] = useState<Array<{ id: string; name: string; contact: string; message: string; date: string }>>([]);
  const [serverUploads, setServerUploads] = useState<Array<{ url: string; filename: string; size: number; createdAt: string }>>([]);
  const [pickerSlot, setPickerSlot] = useState<'front' | 'back' | 'detail1' | 'detail2' | 'detail3' | null>(null);
  const [selectedJerseyForUpload, setSelectedJerseyForUpload] = useState<string>('');
  const [selectedTargetSlot, setSelectedTargetSlot] = useState<'front' | 'back' | 'gallery'>('front');
  const [isBulkUploading, setIsBulkUploading] = useState(false);

  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Instagram Import state
  const [igCaptionText, setIgCaptionText] = useState('');
  const [igPhotoUrl, setIgPhotoUrl] = useState('');

  // Team category state (Club vs Nation mutually exclusive)
  const [teamCategory, setTeamCategory] = useState<'club' | 'nation'>('club');
  const [selectedTeamSlug, setSelectedTeamSlug] = useState<string>('real-madrid');
  const [customTeamKa, setCustomTeamKa] = useState<string>('');
  const [customTeamEn, setCustomTeamEn] = useState<string>('');

  // 5 Gallery photo slots
  const [imageFront, setImageFront] = useState<string>('');
  const [imageBack, setImageBack] = useState<string>('');
  const [imageDetail1, setImageDetail1] = useState<string>('');
  const [imageDetail2, setImageDetail2] = useState<string>('');
  const [imageDetail3, setImageDetail3] = useState<string>('');

  // AI Photo Auto-Fill & 4-Tier Pricing State
  const [aiPricingTier, setAiPricingTier] = useState<PricingTierId>('fan_short_55');
  const [isBlackFridayPrice, setIsBlackFridayPrice] = useState<boolean>(false);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');
  const [aiSummary, setAiSummary] = useState<{
    team: string;
    player: string;
    tierLabel: string;
    note: string;
  } | null>(null);
  const [isDualDragging, setIsDualDragging] = useState<boolean>(false);

  // New/Edit product form state (L size default!)
  const [newProd, setNewProd] = useState({
    titleKa: '',
    titleEn: '',
    playerSlug: '',
    playerKa: '',
    playerEn: '',
    number: 0,
    nationalTeamKa: 'რეალ მადრიდი',
    nationalTeamEn: 'Real Madrid',
    teamSlug: 'real-madrid',
    category: 'Jersey' as Category,
    kitType: 'Fan Version' as KitType,
    sizes: ['L'] as Size[],
    price: 55,
    originalPrice: undefined as number | undefined,
    isFeatured: false,
    isWc26: true,
    isNiche: true,
    descriptionKa: '',
    descriptionEn: ''
  });

  // Editing blog post state
  const [editingBlogSlug, setEditingBlogSlug] = useState<string | null>(null);
  const [blogForm, setBlogForm] = useState({
    slug: '',
    titleKa: '',
    titleEn: '',
    excerptKa: '',
    excerptEn: '',
    contentKa: '',
    contentEn: '',
    coverImage: '/black-friday-poster.jpg',
    author: 'FUT Universe Team',
    readTime: '3 წუთი',
    tags: 'Black Friday, Sale, 49 GEL, Tbilisi',
    relatedPlayerSlugs: 'wirtz, mainoo, zidande'
  });

  const [statusMessage, setStatusMessage] = useState('');

  const handleTeamCategoryChange = (cat: 'club' | 'nation') => {
    setTeamCategory(cat);
    if (cat === 'club') {
      const defaultClub = TOP_CLUBS[0];
      setSelectedTeamSlug(defaultClub.slug);
      setNewProd(prev => ({
        ...prev,
        nationalTeamKa: defaultClub.nameKa,
        nationalTeamEn: defaultClub.nameEn,
        teamSlug: defaultClub.slug
      }));
    } else {
      const defaultNation = TOP_NATIONS[0];
      setSelectedTeamSlug(defaultNation.slug);
      setNewProd(prev => ({
        ...prev,
        nationalTeamKa: defaultNation.nameKa,
        nationalTeamEn: defaultNation.nameEn,
        teamSlug: defaultNation.slug
      }));
    }
  };

  const handleSelectTeamSlug = (slug: string) => {
    setSelectedTeamSlug(slug);
    if (slug === 'custom') return;

    if (teamCategory === 'club') {
      const club = TOP_CLUBS.find(c => c.slug === slug);
      if (club) {
        setNewProd(prev => ({
          ...prev,
          nationalTeamKa: club.nameKa,
          nationalTeamEn: club.nameEn,
          teamSlug: club.slug
        }));
      }
    } else {
      const nation = TOP_NATIONS.find(n => n.slug === slug);
      if (nation) {
        setNewProd(prev => ({
          ...prev,
          nationalTeamKa: nation.nameKa,
          nationalTeamEn: nation.nameEn,
          teamSlug: nation.slug
        }));
      }
    }
  };

  // Messages come live from the database (admin-only by the security rules); refresh re-subscribes
  const [messagesRefresh, setMessagesRefresh] = useState(0);
  const fetchContactMessages = () => setMessagesRefresh(n => n + 1);

  useEffect(() => {
    if (isAuthenticated) {
      const unsub = subscribeContactMessages((messages) => {
        if (Array.isArray(messages) && messages.length > 0) {
          setContactMessages(messages);
        }
      });
      return () => unsub();
    }
  }, [isAuthenticated, activeTab, messagesRefresh]);

  const handleDeleteMessage = async (id: string) => {
    try {
      await dbDeleteContactMessage(id);
      setContactMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      console.error('Error deleting message:', err);
    }
  };

  const fetchUploads = async () => {
    try {
      const res = await fetch('/api/uploads');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.images)) {
          setServerUploads(data.images);
        }
      }
    } catch (err) {
      console.warn('Error fetching server uploads:', err);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchUploads();
    }
  }, [isAuthenticated, activeTab]);

  const handleAssignImageToJersey = async (imageUrl: string, jerseyId: string, slot: 'front' | 'back' | 'gallery') => {
    const targetProd = products.find(p => p.id === jerseyId);
    if (!targetProd) {
      alert('გთხოვთ აირჩიოთ მაისური ჩამონათვალიდან');
      return;
    }

    const updatedData: Partial<Product> = {};
    if (slot === 'front') {
      updatedData.imageFront = imageUrl;
    } else if (slot === 'back') {
      updatedData.imageBack = imageUrl;
    } else {
      const existing = Array.isArray(targetProd.images) ? targetProd.images : [];
      updatedData.images = Array.from(new Set([...existing, imageUrl]));
    }

    if (onUpdateProduct) {
      await onUpdateProduct(jerseyId, updatedData);
    }
    setStatusMessage(`✓ ფოტო წარმატებით მიება: ${targetProd.titleKa} (${slot === 'front' ? 'წინა ხედი' : slot === 'back' ? 'უკანა ხედი' : 'გალერეა'})`);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleBulkUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsBulkUploading(true);
    const files: File[] = Array.from(e.target.files);
    let successCount = 0;

    for (const file of files) {
      try {
        const reader = new FileReader();
        const base64: string = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });

        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: base64, name: file.name, prefix: 'jersey' })
        });
        if (res.ok) successCount++;
      } catch (err) {
        console.error('Failed to upload file:', file.name, err);
      }
    }

    setIsBulkUploading(false);
    await fetchUploads();
    setStatusMessage(`✓ ${successCount} ფოტო წარმატებით აიტვირთა და შეინახა სერვერზე!`);
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      alert('ფაილის ზომა ძალიან დიდია. გთხოვთ აირჩიოთ 10MB-მდე სურათი.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        callback(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLogin = async () => {
    setAuthError('');
    try {
      const user = await signInAdmin();
      if (!isAdminUser(user)) {
        setAuthError(`${user.email || 'ეს ანგარიში'} არ არის ადმინისტრატორი.`);
      }
    } catch (err: any) {
      if (err?.code !== 'auth/popup-closed-by-user' && err?.code !== 'auth/cancelled-popup-request') {
        setAuthError(`შესვლა ვერ მოხერხდა: ${err?.code || err?.message || err}`);
      }
    }
  };

  const handleStartEdit = (p: Product) => {
    setEditingProductId(p.id);

    const cat = p.teamCategory || (TOP_NATIONS.some(n => n.slug === p.teamSlug || n.nameEn.toLowerCase() === p.nationalTeamEn?.toLowerCase()) ? 'nation' : 'club');
    setTeamCategory(cat);

    if (cat === 'club') {
      const matchClub = TOP_CLUBS.find(c => c.slug === p.teamSlug || c.nameEn.toLowerCase() === p.nationalTeamEn?.toLowerCase());
      if (matchClub) {
        setSelectedTeamSlug(matchClub.slug);
      } else {
        setSelectedTeamSlug('custom');
        setCustomTeamKa(p.nationalTeamKa || '');
        setCustomTeamEn(p.nationalTeamEn || '');
      }
    } else {
      const matchNation = TOP_NATIONS.find(n => n.slug === p.teamSlug || n.nameEn.toLowerCase() === p.nationalTeamEn?.toLowerCase());
      if (matchNation) {
        setSelectedTeamSlug(matchNation.slug);
      } else {
        setSelectedTeamSlug('custom');
        setCustomTeamKa(p.nationalTeamKa || '');
        setCustomTeamEn(p.nationalTeamEn || '');
      }
    }

    const imgs = p.images || [];
    setImageFront(p.imageFront || '');
    setImageBack(p.imageBack || imgs[1] || '');
    setImageDetail1(imgs[2] || '');
    setImageDetail2(imgs[3] || '');
    setImageDetail3(imgs[4] || '');

    setNewProd({
      titleKa: p.titleKa || '',
      titleEn: p.titleEn || '',
      playerSlug: p.playerSlug || '',
      playerKa: p.playerKa || '',
      playerEn: p.playerEn || '',
      number: p.number ?? 0,
      nationalTeamKa: p.nationalTeamKa || '',
      nationalTeamEn: p.nationalTeamEn || '',
      teamSlug: p.teamSlug || '',
      category: p.category || 'Jersey',
      kitType: p.kitType || 'Fan Version',
      sizes: p.sizes && p.sizes.length > 0 ? p.sizes : ['L'],
      price: p.price || 55,
      originalPrice: p.originalPrice && p.originalPrice > (p.price || 0) ? p.originalPrice : undefined,
      isFeatured: Boolean(p.isFeatured),
      isWc26: Boolean(p.isWc26),
      isNiche: Boolean(p.isNiche),
      descriptionKa: p.descriptionKa || '',
      descriptionEn: p.descriptionEn || ''
    });
    setIsBlackFridayPrice(p.price === BLACK_FRIDAY_PRICE && Boolean(p.originalPrice && p.originalPrice > BLACK_FRIDAY_PRICE));
    setAiSummary(null);
    setAiError('');
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingProductId(null);
    setTeamCategory('club');
    setSelectedTeamSlug('real-madrid');
    setCustomTeamKa('');
    setCustomTeamEn('');
    setImageFront('');
    setImageBack('');
    setImageDetail1('');
    setImageDetail2('');
    setImageDetail3('');
    setAiPricingTier('fan_short_55');
    setIsBlackFridayPrice(false);
    setAiSummary(null);
    setAiError('');
    setNewProd({
      titleKa: '',
      titleEn: '',
      playerSlug: '',
      playerKa: '',
      playerEn: '',
      number: 0,
      nationalTeamKa: 'რეალ მადრიდი',
      nationalTeamEn: 'Real Madrid',
      teamSlug: 'real-madrid',
      category: 'Jersey',
      kitType: 'Fan Version',
      sizes: ['L'],
      price: 55,
      originalPrice: undefined,
      isFeatured: false,
      isWc26: true,
      isNiche: true,
      descriptionKa: '',
      descriptionEn: ''
    });
  };

  const applyPricingTier = (tierId: PricingTierId, bfActive: boolean) => {
    const tier = AI_PRICING_TIERS[tierId];
    setAiPricingTier(tierId);
    setNewProd(prev => ({
      ...prev,
      kitType: tier.kitType,
      price: bfActive ? BLACK_FRIDAY_PRICE : tier.price,
      originalPrice: bfActive ? tier.price : undefined
    }));
  };

  const handleToggleBlackFriday = () => {
    const nextBf = !isBlackFridayPrice;
    setIsBlackFridayPrice(nextBf);
    const tier = AI_PRICING_TIERS[aiPricingTier];
    setNewProd(prev => ({
      ...prev,
      price: nextBf ? BLACK_FRIDAY_PRICE : tier.price,
      originalPrice: nextBf ? tier.price : undefined
    }));
  };

  const readFileAsCompressedDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const raw = reader.result as string;
          const compressed = await compressImage(raw, 960, 0.78);
          resolve(compressed);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleAnalyzeWithAi = async (frontOverride?: string, backOverride?: string) => {
    const front = frontOverride ?? imageFront;
    const back = backOverride ?? imageBack;
    if (!front && !back) {
      setAiError('გთხოვთ ატვირთოთ მინიმუმ ერთი ფოტო (წინა ან ზურგი).');
      return;
    }

    setIsAnalyzingAi(true);
    setAiError('');
    try {
      const safeFront = front.startsWith('data:image/') && front.length > 250000
        ? await compressImage(front, 800, 0.72)
        : front;
      const safeBack = back.startsWith('data:image/') && back.length > 250000
        ? await compressImage(back, 800, 0.72)
        : back;

      const res = await fetch('/api/ai/analyze-jersey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(await adminAuthHeader())
        },
        body: JSON.stringify({
          frontImage: safeFront,
          backImage: safeBack
        })
      });

      const rawText = await res.text();
      let data: any = null;
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        const looksLikeHtml = rawText.trim().startsWith('<');
        if (looksLikeHtml) {
          throw new Error(
            'AI სერვერმა HTML დააბრუნა JSON-ის ნაცვლად (სერვერი არ პასუხობს ამ მისამართზე ან ფუნქცია ჯერ არ არის ატვირთული).'
          );
        }
        throw new Error(`სერვერის პასუხი არასწორი ფორმატისაა (${res.status}).`);
      }

      if (!res.ok) {
        throw new Error(data?.error || `AI ანალიზი ვერ შესრულდა (${res.status})`);
      }

      const detectedTier: PricingTierId =
        data.pricingTier && data.pricingTier in AI_PRICING_TIERS
          ? (data.pricingTier as PricingTierId)
          : 'fan_short_55';
      const tier = AI_PRICING_TIERS[detectedTier];

      setTeamCategory(data.teamType === 'nation' ? 'nation' : 'club');
      if (data.matchedTeamSlug && data.matchedTeamSlug !== 'custom') {
        setSelectedTeamSlug(data.matchedTeamSlug);
        setCustomTeamKa('');
        setCustomTeamEn('');
      } else {
        setSelectedTeamSlug('custom');
        setCustomTeamKa(data.teamNameKa || '');
        setCustomTeamEn(data.teamNameEn || '');
      }

      setAiPricingTier(detectedTier);

      setNewProd(prev => ({
        ...prev,
        titleKa: data.titleKa || prev.titleKa,
        titleEn: data.titleEn || prev.titleEn,
        playerKa: data.hasPlayerPrint ? (data.playerNameKa || '') : '',
        playerEn: data.hasPlayerPrint ? (data.playerNameEn || '') : '',
        playerSlug: data.hasPlayerPrint ? (data.playerSlug || '') : '',
        number: data.hasPlayerPrint ? Number(data.playerNumber || 0) : 0,
        nationalTeamKa: data.teamNameKa || prev.nationalTeamKa,
        nationalTeamEn: data.teamNameEn || prev.nationalTeamEn,
        teamSlug: data.teamSlug || prev.teamSlug,
        kitType: tier.kitType,
        sizes: prev.sizes && prev.sizes.length > 0 ? prev.sizes : ['L'],
        price: isBlackFridayPrice ? BLACK_FRIDAY_PRICE : tier.price,
        originalPrice: isBlackFridayPrice ? tier.price : undefined,
        descriptionKa: data.descriptionKa || prev.descriptionKa,
        descriptionEn: data.descriptionEn || prev.descriptionEn
      }));

      setAiSummary({
        team: `${data.teamNameKa} (${data.teamNameEn})`,
        player: data.hasPlayerPrint
          ? `${data.playerNameEn}${data.playerNumber > 0 ? ` #${data.playerNumber}` : ''}`
          : 'ზურგი სუფთაა (კლუბი + წელი)',
        tierLabel: tier.labelKa,
        note: data.confidenceNote || ''
      });

      setStatusMessage('✨ AI-მ მაისური ამოიცნო და ფორმა შეავსო! შეამოწმეთ ზომა (L ნაგულისხმევია) და შეინახეთ.');
      setTimeout(() => setStatusMessage(''), 4500);
    } catch (err: any) {
      setAiError(err?.message || 'AI ანალიზის შეცდომა');
    } finally {
      setIsAnalyzingAi(false);
    }
  };

  const handleAiDualFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) {
      setAiError('გთხოვთ აირჩიოთ სურათის ფაილები (JPG, PNG, WEBP).');
      return;
    }

    setAiError('');
    try {
      const compressedFront = await readFileAsCompressedDataUrl(files[0]);
      setImageFront(compressedFront);

      let compressedBack = imageBack;
      if (files[1]) {
        compressedBack = await readFileAsCompressedDataUrl(files[1]);
        setImageBack(compressedBack);
      }

      if (files.length >= 2 || compressedBack) {
        await handleAnalyzeWithAi(compressedFront, compressedBack);
      }
    } catch {
      setAiError('ფოტოების წაკითხვა ვერ მოხერხდა.');
    }
  };

  const handleSwapFrontBack = () => {
    const prevFront = imageFront;
    const prevBack = imageBack;
    setImageFront(prevBack);
    setImageBack(prevFront);
  };

  const handleCreateOrUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let teamKa = newProd.nationalTeamKa;
      let teamEn = newProd.nationalTeamEn;
      let teamSlug = newProd.teamSlug;

      if (selectedTeamSlug === 'custom') {
        teamKa = customTeamKa.trim() || (teamCategory === 'club' ? 'კლუბი' : 'ნაკრები');
        teamEn = customTeamEn.trim() || (teamCategory === 'club' ? 'Club' : 'National Team');
        teamSlug = teamEn.toLowerCase().replace(/\s+/g, '-');
      }

      const trimmedPlayerEn = newProd.playerEn.trim();
      const trimmedPlayerKa = newProd.playerKa.trim();
      const hasPlayer = Boolean(trimmedPlayerEn || trimmedPlayerKa);
      const allImages = Array.from(new Set([imageFront, imageBack, imageDetail1, imageDetail2, imageDetail3].filter(Boolean)));

      const rawProdData: Partial<Product> = {
        ...newProd,
        playerKa: trimmedPlayerKa,
        playerEn: trimmedPlayerEn,
        playerSlug: hasPlayer ? (newProd.playerSlug || trimmedPlayerEn.toLowerCase().replace(/\s+/g, '-')) : '',
        number: hasPlayer ? Number(newProd.number || 0) : 0,
        sizes: newProd.sizes && newProd.sizes.length > 0 ? newProd.sizes : ['L'],
        teamCategory,
        nationalTeamKa: teamKa,
        nationalTeamEn: teamEn,
        teamSlug,
        imageFront: imageFront || FALLBACK_JERSEY_IMAGE,
        imageBack: imageBack || undefined,
        images: allImages,
        tags: ['Official', teamCategory === 'club' ? 'Club Jersey' : 'National Jersey', teamEn],
        originalPrice: (newProd.originalPrice && Number(newProd.originalPrice) > Number(newProd.price)) ? Number(newProd.originalPrice) : undefined
      };

      const prodData = await optimizeProductImages(rawProdData);

      if (editingProductId) {
        if (onUpdateProduct) {
          await onUpdateProduct(editingProductId, prodData);
        } else {
          await onAddProduct(prodData);
        }
        setStatusMessage('მაისურის მონაცემები წარმატებით განახლდა!');
      } else {
        await onAddProduct(prodData);
        setStatusMessage('ახალი მაისური წარმატებით დაემატა ბიბლიოთეკას!');
      }

      setTimeout(() => setStatusMessage(''), 3000);
      handleCancelEdit();
    } catch (err) {
      alert(editingProductId ? 'შეცდომა პროდუქტის განახლებისას' : 'შეცდომა პროდუქტის დამატებისას');
    }
  };

  const handleStartEditBlog = (post: BlogPost) => {
    setEditingBlogSlug(post.slug);
    setBlogForm({
      slug: post.slug,
      titleKa: post.titleKa || '',
      titleEn: post.titleEn || '',
      excerptKa: post.excerptKa || '',
      excerptEn: post.excerptEn || '',
      contentKa: post.contentKa || '',
      contentEn: post.contentEn || '',
      coverImage: post.coverImage || '/black-friday-poster.jpg',
      author: post.author || 'FUT Universe Team',
      readTime: post.readTime || '3 წუთი',
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
      relatedPlayerSlugs: Array.isArray(post.relatedPlayerSlugs) ? post.relatedPlayerSlugs.join(', ') : ''
    });

    const el = document.getElementById('journal-editor-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEditBlog = () => {
    setEditingBlogSlug(null);
    setBlogForm({
      slug: '',
      titleKa: '',
      titleEn: '',
      excerptKa: '',
      excerptEn: '',
      contentKa: '',
      contentEn: '',
      coverImage: '/black-friday-poster.jpg',
      author: 'FUT Universe Team',
      readTime: '3 წუთი',
      tags: 'Black Friday, Sale, 49 GEL, Tbilisi',
      relatedPlayerSlugs: 'wirtz, mainoo, zidande'
    });
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsedTags = blogForm.tags
        ? blogForm.tags.split(',').map(s => s.trim()).filter(Boolean)
        : ['FUT Universe', 'World Cup 2026'];
      const parsedPlayerSlugs = blogForm.relatedPlayerSlugs
        ? blogForm.relatedPlayerSlugs.split(',').map(s => s.trim()).filter(Boolean)
        : [];

      const cleanSlug = blogForm.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-') ||
        (blogForm.titleEn ? blogForm.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : `post-${Date.now()}`);

      const payload: Partial<BlogPost> = {
        slug: cleanSlug,
        titleKa: blogForm.titleKa,
        titleEn: blogForm.titleEn || blogForm.titleKa,
        excerptKa: blogForm.excerptKa,
        excerptEn: blogForm.excerptEn || blogForm.excerptKa,
        contentKa: blogForm.contentKa,
        contentEn: blogForm.contentEn || blogForm.contentKa,
        coverImage: blogForm.coverImage,
        author: blogForm.author || 'FUT Universe Team',
        readTime: blogForm.readTime || '3 წუთი',
        tags: parsedTags,
        relatedPlayerSlugs: parsedPlayerSlugs,
        publishDate: new Date().toISOString().split('T')[0]
      };

      if (editingBlogSlug && onUpdateBlogPost) {
        await onUpdateBlogPost(editingBlogSlug, payload);
        setStatusMessage('ჟურნალის სტატია წარმატებით განახლდა!');
      } else {
        await onAddBlogPost(payload);
        setStatusMessage('ახალი სტატია წარმატებით გამოქვეყნდა!');
      }

      setTimeout(() => setStatusMessage(''), 3000);
      handleCancelEditBlog();
    } catch (err) {
      alert('შეცდომა სტატიის შენახვისას');
    }
  };

  const handleDeleteBlog = async (slug: string) => {
    if (window.confirm('ნამდვილად გსურთ ამ სტატიის წაშლა?')) {
      try {
        if (onDeleteBlogPost) {
          await onDeleteBlogPost(slug);
          setStatusMessage('სტატია წარმატებით წაიშალა!');
          setTimeout(() => setStatusMessage(''), 3000);
        }
      } catch (err) {
        alert('შეცდომა სტატიის წაშლისას');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 space-y-6">
        <div className="p-8 rounded-3xl bg-[#12122b] border border-slate-800 space-y-6 text-center shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#00e5ff]/10 border border-[#00e5ff]/30 text-[#00e5ff] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-xl font-extrabold text-white">
              FUT Universe ადმინ პანელი
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              შედით ადმინისტრატორის Google ანგარიშით
            </p>
          </div>

          <div className="space-y-4">
            {!authChecked ? (
              <p className="text-xs text-slate-400">იტვირთება...</p>
            ) : adminUser && !isAuthenticated ? (
              <p className="text-xs text-red-400">
                {adminUser.email} არ არის ადმინისტრატორი.
              </p>
            ) : null}

            {ADMIN_EMAILS.length === 0 && (
              <p className="text-xs text-amber-400">ადმინის ანგარიში ჯერ არ არის მითითებული (VITE_ADMIN_EMAILS).</p>
            )}

            {authError && <p className="text-xs text-red-400">{authError}</p>}

            <button
              type="button"
              onClick={handleLogin}
              className="w-full py-3 rounded-xl bg-[#00e5ff] text-black font-extrabold text-xs shadow-lg shadow-cyan-500/20"
            >
              Google-ით შესვლა (Sign in with Google)
            </button>

            {adminUser && (
              <button type="button" onClick={() => signOutAdmin()} className="w-full text-xs text-slate-400 hover:text-white">
                სხვა ანგარიშით შესვლა (Sign out)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const parseInstagramCaption = (text: string) => {
    let titleKa = '';
    let titleEn = '';
    let price = 67;
    let sizes: Size[] = ['L'];
    let kitType: KitType = 'Player Version';
    let playerKa = '';
    let playerEn = '';
    let nationalTeamKa = 'გერმანია';
    let nationalTeamEn = 'Germany';

    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.length > 0) {
      titleKa = lines[0];
      titleEn = lines[0];
      const rawName = lines[0].split(/[-—–(]/)[0].trim();
      if (rawName) {
        playerKa = rawName;
        playerEn = rawName;
      }
    }

    const priceMatch = text.match(/(\d+)\s*(₾|GEL|gel|ლარი)/i) || text.match(/(ფასი|price):\s*(\d+)/i);
    if (priceMatch) {
      const parsed = parseInt(priceMatch[1] || priceMatch[2], 10);
      if (!isNaN(parsed)) price = parsed;
    }

    const sizeMatch = text.match(/(ზომა|ზომები|sizes?|size):\s*([A-Za-z0-9,\s]+)/i);
    if (sizeMatch) {
      const rawSizes = sizeMatch[2].toUpperCase().split(/[\s,]+/);
      const validSizes: Size[] = [];
      rawSizes.forEach(s => {
        if (['S', 'M', 'L', 'XL', '2XL', 'XXL'].includes(s)) {
          validSizes.push(s as Size);
        }
      });
      if (validSizes.length > 0) sizes = validSizes;
    }

    if (/player\s*version|მოთამაშის\s*ვერსია/i.test(text)) {
      kitType = 'Player Version';
    } else if (/fan\s*version|ფან\s*ვერსია/i.test(text)) {
      kitType = 'Fan Version';
    } else if (/retro|რეტრო/i.test(text)) {
      kitType = 'Retro Version';
    } else if (/away|საგარეო/i.test(text)) {
      kitType = 'Away';
    }

    return {
      titleKa: titleKa || 'Instagram Jersey Kit',
      titleEn: titleEn || 'Instagram Jersey Kit',
      playerKa: playerKa || 'Football Star',
      playerEn: playerEn || 'Football Star',
      playerSlug: (playerEn || 'player').toLowerCase().replace(/\s+/g, '-'),
      number: 10,
      nationalTeamKa,
      nationalTeamEn,
      teamSlug: 'germany',
      category: 'Jersey' as Category,
      kitType,
      sizes,
      price,
      isFeatured: true,
      isWc26: true,
      isNiche: true,
      imageFront: igPhotoUrl || INLINE_SVG_JERSEY,
      descriptionKa: text,
      descriptionEn: text
    };
  };

  const handleParseAndFill = () => {
    if (!igCaptionText.trim()) {
      alert('გთხოვთ ჩასვათ ინსტაგრამის პოსტის აღწერა!');
      return;
    }
    const parsed = parseInstagramCaption(igCaptionText);
    setNewProd(parsed);
    setActiveTab('products');
    setStatusMessage('ინსტაგრამის პოსტი გაანალიზდა და ფორმაში აისახა!');
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleDirectAddInstagram = async () => {
    if (!igCaptionText.trim()) {
      alert('გთხოვთ ჩასვათ ინსტაგრამის პოსტის აღწერა!');
      return;
    }
    const parsed = parseInstagramCaption(igCaptionText);
    await onAddProduct({
      ...parsed,
      tags: ['Instagram', 'Official', parsed.kitType]
    });
    setIgCaptionText('');
    setStatusMessage('ინსტაგრამის მაისური წარმატებით დაემატა ბიბლიოთეკას!');
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleImportPreset = async (preset: Partial<Product>) => {
    await onAddProduct({
      ...preset,
      tags: ['Instagram', 'Official', preset.kitType || 'Jersey']
    });
    setStatusMessage(`"${preset.titleKa}" წარმატებით დაემატა ინსტაგრამის კოლექციიდან!`);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Header */}
      <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono font-bold text-[#00e5ff] uppercase tracking-widest">
            FUT UNIVERSE CMS
          </span>
          <h1 className="text-2xl font-extrabold text-white">ადმინისტრატორის მართვის პანელი</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'products'
                ? 'bg-[#00e5ff] text-black'
                : 'bg-slate-900 text-slate-300 border border-slate-800'
            }`}
          >
            მაისურები ({products.length})
          </button>
          <button
            onClick={() => { setActiveTab('gallery'); fetchUploads(); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'gallery'
                ? 'bg-[#00e5ff] text-black font-extrabold shadow-lg shadow-cyan-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-cyan-500/40'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span>🖼️ ატვირთული ფოტოები ({serverUploads.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('instagram')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'instagram'
                ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-amber-500 text-white font-black shadow-lg shadow-pink-500/20'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-pink-500/40'
            }`}
          >
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>📸 Instagram იმპორტი</span>
          </button>
          <button
            onClick={() => setActiveTab('blog')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeTab === 'blog'
                ? 'bg-[#00e5ff] text-black'
                : 'bg-slate-900 text-slate-300 border border-slate-800'
            }`}
          >
            ჟურნალი ({blogPosts.length})
          </button>
          <button
            onClick={() => { setActiveTab('messages'); fetchContactMessages(); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeTab === 'messages'
                ? 'bg-[#00e5ff] text-black'
                : 'bg-slate-900 text-slate-300 border border-slate-800'
            }`}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>შეტყობინებები ({contactMessages.length})</span>
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center space-x-2">
          <Check className="w-4 h-4" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* PRODUCTS TAB */}
      {activeTab === 'products' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Add/Edit product form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-[#12122b] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                {editingProductId ? (
                  <>
                    <Edit3 className="w-4 h-4 text-[#00e5ff]" />
                    <span>მაისურის რედაქტირება</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-[#00e5ff]" />
                    <span>ახალი მაისურის დამატება</span>
                  </>
                )}
              </h2>
              {editingProductId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold transition"
                >
                  გაუქმება
                </button>
              )}
            </div>

            <form onSubmit={handleCreateOrUpdateProduct} className="space-y-3 text-xs">
              {/* AI TWO-PHOTO AUTO-FILL PANEL */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0d142b] via-[#0b0f22] to-[#080a16] border border-[#00e5ff]/40 space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-lg bg-[#00e5ff]/15 text-[#00e5ff] border border-[#00e5ff]/30">
                      <Wand2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-white uppercase tracking-wide">
                        ✨ AI ფოტო ამოცნობა (2 ფოტო)
                      </h3>
                      <p className="text-[10px] text-slate-400 font-mono">
                        ჩააგდეთ წინა და ზურგის ფოტოები — AI შეავსებს კლუბს, მოთამაშეს და ფასს
                      </p>
                    </div>
                  </div>
                  {(imageFront || imageBack) && (
                    <button
                      type="button"
                      onClick={handleSwapFrontBack}
                      className="px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold flex items-center space-x-1 transition shrink-0"
                      title="წინა და უკანა ფოტოების გაცვლა"
                    >
                      <ArrowLeftRight className="w-3 h-3 text-[#00e5ff]" />
                      <span>გაცვლა</span>
                    </button>
                  )}
                </div>

                {/* Multi-select 2-photo Dropzone */}
                <label
                  onDragOver={(e) => { e.preventDefault(); setIsDualDragging(true); }}
                  onDragLeave={(e) => { e.preventDefault(); setIsDualDragging(false); }}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDualDragging(false);
                    handleAiDualFiles(e.dataTransfer.files);
                  }}
                  className={`block rounded-xl border-2 border-dashed p-3 text-center cursor-pointer transition ${
                    isDualDragging
                      ? 'border-[#00e5ff] bg-[#00e5ff]/10 scale-[1.01]'
                      : 'border-slate-700 bg-slate-950/70 hover:border-[#00e5ff]/60'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleAiDualFiles(e.target.files)}
                  />
                  <div className="flex items-center justify-center space-x-2 text-slate-200 font-bold text-[11px]">
                    <Upload className="w-4 h-4 text-[#00e5ff]" />
                    <span>აირჩიეთ ან ჩააგდეთ 2 ფოტო ერთად (წინა + ზურგი)</span>
                  </div>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                    1-ლი ფოტო = წინა ხედი • მე-2 ფოტო = ზურგი (ავტომატურად იწყებს AI ანალიზს)
                  </p>
                </label>

                {/* Front + Back mini previews / slots inside AI card */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>1. წინა (Front)</span>
                      {imageFront && (
                        <button
                          type="button"
                          onClick={() => setImageFront('')}
                          className="text-red-400 hover:underline"
                        >
                          წაშლა
                        </button>
                      )}
                    </div>
                    {imageFront ? (
                      <img src={imageFront} alt="Front" className="w-full h-24 object-cover rounded-lg border border-slate-800" />
                    ) : (
                      <label className="h-24 rounded-lg border border-dashed border-slate-800 hover:border-[#00e5ff]/50 flex flex-col items-center justify-center text-[10px] text-slate-500 cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              try {
                                setAiError('');
                                const url = await readFileAsCompressedDataUrl(f);
                                setImageFront(url);
                              } catch {
                                setAiError('წინა ფოტოს წაკითხვა ვერ მოხერხდა.');
                              }
                            }
                          }}
                        />
                        <ImageIcon className="w-4 h-4 mb-1 text-slate-500" />
                        <span>წინა ფოტო</span>
                      </label>
                    )}
                  </div>

                  <div className="p-2 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>2. ზურგი (Back)</span>
                      {imageBack && (
                        <button
                          type="button"
                          onClick={() => setImageBack('')}
                          className="text-red-400 hover:underline"
                        >
                          წაშლა
                        </button>
                      )}
                    </div>
                    {imageBack ? (
                      <img src={imageBack} alt="Back" className="w-full h-24 object-cover rounded-lg border border-slate-800" />
                    ) : (
                      <label className="h-24 rounded-lg border border-dashed border-slate-800 hover:border-[#00e5ff]/50 flex flex-col items-center justify-center text-[10px] text-slate-500 cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              try {
                                setAiError('');
                                const url = await readFileAsCompressedDataUrl(f);
                                setImageBack(url);
                              } catch {
                                setAiError('ზურგის ფოტოს წაკითხვა ვერ მოხერხდა.');
                              }
                            }
                          }}
                        />
                        <ImageIcon className="w-4 h-4 mb-1 text-slate-500" />
                        <span>ზურგის ფოტო</span>
                      </label>
                    )}
                  </div>
                </div>

                {/* Analyze Button */}
                <button
                  type="button"
                  disabled={isAnalyzingAi || (!imageFront && !imageBack)}
                  onClick={() => handleAnalyzeWithAi()}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00e5ff] to-cyan-400 hover:from-cyan-300 hover:to-[#00e5ff] disabled:opacity-40 disabled:cursor-not-allowed text-black font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
                >
                  {isAnalyzingAi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>AI აანალიზებს მაისურს...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>✨ AI ანალიზი და ავტო-შევსება</span>
                    </>
                  )}
                </button>

                {aiError && (
                  <div className="p-2.5 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 text-[11px] flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                    <span>{aiError}</span>
                  </div>
                )}

                {aiSummary && (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 space-y-1 text-[11px]">
                    <div className="font-black text-emerald-400 flex items-center space-x-1.5">
                      <Check className="w-3.5 h-3.5" />
                      <span>ამოცნობილია: {aiSummary.team}</span>
                    </div>
                    <div className="text-slate-200 font-mono text-[10px]">
                      • მოთამაშე: <strong>{aiSummary.player}</strong>
                    </div>
                    <div className="text-slate-200 font-mono text-[10px]">
                      • კატეგორია: <strong className="text-[#00e5ff]">{aiSummary.tierLabel}</strong>
                    </div>
                    {aiSummary.note && (
                      <div className="text-slate-400 text-[10px] italic pt-0.5">
                        {aiSummary.note}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="font-mono text-slate-400">სათაური (ქართულად):</label>
                  <input
                    type="text"
                    required
                    placeholder="მაგ: ფლორიან ვირცი — Germany 2026"
                    value={newProd.titleKa}
                    onChange={(e) => setNewProd({ ...newProd, titleKa: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#00e5ff]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-slate-400">Title (English):</label>
                  <input
                    type="text"
                    placeholder="e.g. FC Barcelona — Home Kit 2025/26"
                    value={newProd.titleEn}
                    onChange={(e) => setNewProd({ ...newProd, titleEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#00e5ff]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-mono text-slate-400">მოთამაშე (ქართ • არასავალდებულო):</label>
                  <input
                    type="text"
                    placeholder="ცარიელი თუ ზურგი სუფთაა"
                    value={newProd.playerKa}
                    onChange={(e) => setNewProd({ ...newProd, playerKa: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-mono text-slate-400">Player Name (EN • Optional):</label>
                  <input
                    type="text"
                    placeholder="Blank if no back print"
                    value={newProd.playerEn}
                    onChange={(e) => setNewProd({ ...newProd, playerEn: e.target.value, playerSlug: e.target.value.trim().toLowerCase().replace(/\s+/g, '-') })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-mono text-slate-400">ნომერი (Number):</label>
                  <input
                    type="number"
                    min={0}
                    value={newProd.number}
                    onChange={(e) => setNewProd({ ...newProd, number: Number(e.target.value) })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                  />
                </div>
                <div>
                  <label className="font-mono text-slate-400">კიტის ტიპი (Kit Type):</label>
                  <select
                    value={newProd.kitType}
                    onChange={(e) => setNewProd({ ...newProd, kitType: e.target.value as any })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-white"
                  >
                    <option value="Fan Version">Fan Version</option>
                    <option value="Retro">Retro</option>
                    <option value="Home">Home</option>
                    <option value="Away">Away</option>
                    <option value="Third">Third</option>
                    <option value="Goalkeeper">Goalkeeper</option>
                    <option value="Player Version">Player Version</option>
                  </select>
                </div>
              </div>

              {/* DEDICATED PRICING & DISCOUNTS SECTION */}
              <div className="p-4 rounded-2xl bg-[#0e0e24] border border-cyan-500/40 space-y-3.5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center space-x-2">
                    <div className="p-1.5 rounded-lg bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/30">
                      <Tag className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wide flex items-center space-x-1.5">
                        <span>ფასების და ფასდაკლების მართვა</span>
                        <span className="text-[10px] text-[#00e5ff] font-mono font-normal">(Pricing & Discounts)</span>
                      </h4>
                      <p className="text-[10px] text-slate-400 font-mono">
                        4 სტანდარტული ტარიფი (55₾ • 67₾ • 75₾) + Black Friday (49₾) გადამრთველი
                      </p>
                    </div>
                  </div>

                  {newProd.originalPrice && newProd.originalPrice > newProd.price && (
                    <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-[10px] font-extrabold font-mono flex items-center space-x-1 animate-pulse">
                      <span>🔥 SALE</span>
                      <span>-{Math.round(((newProd.originalPrice - newProd.price) / newProd.originalPrice) * 100)}%</span>
                    </span>
                  )}
                </div>

                {/* 4 Strict AI Pricing Tiers + Black Friday Toggle */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                      4 ფიქსირებული ტარიფი (AI Pricing Tiers):
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleBlackFriday}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border transition flex items-center space-x-1.5 cursor-pointer ${
                        isBlackFridayPrice
                          ? 'bg-white text-black border-white shadow-md shadow-white/10'
                          : 'bg-black text-slate-300 border-slate-700 hover:border-white/40'
                      }`}
                    >
                      <span>🖤 Black Friday (49₾)</span>
                      <span className="font-mono">{isBlackFridayPrice ? 'ON' : 'OFF'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5">
                    {AI_PRICING_TIER_LIST.map((tier) => {
                      const active = aiPricingTier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => applyPricingTier(tier.id, isBlackFridayPrice)}
                          className={`px-2.5 py-2 rounded-xl text-[11px] font-bold border text-left transition cursor-pointer ${
                            active
                              ? 'bg-[#00e5ff] text-black border-[#00e5ff] font-black shadow-md shadow-cyan-500/20'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          <div className="font-mono text-[11px]">{tier.shortLabelKa}</div>
                          <div className={`text-[9px] ${active ? 'text-black/75' : 'text-slate-500'}`}>
                            {tier.labelEn}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Current / Sale Price */}
                  <div>
                    <label className="text-[11px] font-mono text-[#00e5ff] font-bold block mb-1">
                      💰 გასაყიდი (საბოლოო) ფასი (₾) *:
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        required
                        min={1}
                        placeholder="55"
                        value={newProd.price || ''}
                        onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                        className="w-full bg-slate-950 border border-cyan-500/50 focus:border-[#00e5ff] rounded-xl px-3 py-2 text-white font-extrabold text-sm outline-none"
                      />
                      <span className="absolute right-3 top-2.5 text-xs font-mono text-cyan-400 font-bold">₾ GEL</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                      თანხა, რომელსაც მომხმარებელი იხდის
                    </span>
                  </div>

                  {/* Original / Regular Price */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-mono text-slate-300 font-bold block">
                        🏷️ ძველი (სტანდარტული) ფასი (₾):
                      </label>
                      {newProd.originalPrice ? (
                        <button
                          type="button"
                          onClick={() => {
                            setIsBlackFridayPrice(false);
                            setNewProd({ ...newProd, originalPrice: undefined });
                          }}
                          className="text-[10px] text-red-400 hover:underline font-mono"
                        >
                          გაუქმება
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono">(არასავალდებულო)</span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="მაგ: 67"
                        value={newProd.originalPrice || ''}
                        onChange={(e) => {
                          const val = e.target.value ? Number(e.target.value) : undefined;
                          setNewProd({ ...newProd, originalPrice: val });
                        }}
                        className="w-full bg-slate-950 border border-slate-800 focus:border-[#00e5ff] rounded-xl px-3 py-2 text-slate-300 font-bold text-sm outline-none"
                      />
                      <span className="absolute right-3 top-2.5 text-xs font-mono text-slate-500">₾ GEL</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                      გადახაზული ძველი ფასის საჩვენებლად
                    </span>
                  </div>
                </div>

                {/* Quick Preset Buttons */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-[10px] font-mono text-slate-400 font-bold uppercase block">
                    ⚡ ფასდაკლების სწრაფი პრესეტები (Quick Presets):
                  </label>

                  <div className="flex flex-wrap gap-1.5">
                    {/* Black Friday 49 GEL Preset */}
                    <button
                      type="button"
                      onClick={() => {
                        const tier = AI_PRICING_TIERS[aiPricingTier];
                        const orig = newProd.originalPrice && newProd.originalPrice > BLACK_FRIDAY_PRICE
                          ? newProd.originalPrice
                          : (newProd.price > BLACK_FRIDAY_PRICE ? newProd.price : tier.price);
                        setIsBlackFridayPrice(true);
                        setNewProd({ ...newProd, price: BLACK_FRIDAY_PRICE, originalPrice: orig });
                      }}
                      className="px-2.5 py-1.5 rounded-lg bg-black text-white border border-white/30 hover:border-[#00e5ff] text-xs font-extrabold transition flex items-center space-x-1"
                    >
                      <Zap className="w-3 h-3 text-[#00e5ff]" />
                      <span>49 ₾ Black Friday</span>
                    </button>

                    {/* Percentage Presets */}
                    {[20, 30, 40, 50, 60].map((pct) => {
                      return (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => {
                            const basePrice = newProd.originalPrice && newProd.originalPrice > newProd.price 
                              ? newProd.originalPrice 
                              : (newProd.price || 67);
                            const calculatedSale = Math.round(basePrice * (1 - pct / 100));
                            setIsBlackFridayPrice(false);
                            setNewProd({
                              ...newProd,
                              originalPrice: basePrice,
                              price: calculatedSale
                            });
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-bold font-mono transition"
                        >
                          -{pct}%
                        </button>
                      );
                    })}

                    {/* Reset Discount button */}
                    {newProd.originalPrice && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsBlackFridayPrice(false);
                          setNewProd({ ...newProd, originalPrice: undefined });
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-900/50 text-xs font-bold transition font-mono"
                      >
                        ❌ ფასდაკლების გაუქმება
                      </button>
                    )}
                  </div>
                </div>

                {/* Calculation Info Box */}
                {newProd.originalPrice && newProd.originalPrice > newProd.price && (
                  <div className="p-3 rounded-xl bg-slate-950 border border-emerald-500/30 flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2 text-emerald-400 font-mono">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>
                        ფასდაკლება: <strong>-{Math.round(((newProd.originalPrice - newProd.price) / newProd.originalPrice) * 100)}%</strong> (მომხმარებელი დაზოგავს <strong>{newProd.originalPrice - newProd.price} ₾</strong>-ს)
                      </span>
                    </div>

                    <div className="text-right font-mono text-[11px] shrink-0">
                      <span className="text-slate-500 line-through mr-1.5">{newProd.originalPrice} ₾</span>
                      <span className="text-[#00e5ff] font-extrabold">{newProd.price} ₾</span>
                    </div>
                  </div>
                )}
              </div>

              {/* TEAM CATEGORY & SELECTOR (MUTUALLY EXCLUSIVE) */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                <label className="font-mono text-slate-300 font-bold text-xs flex justify-between items-center">
                  <span>გუნდის ტიპი: კლუბი თუ ნაკრები?</span>
                  <span className="text-[10px] text-[#00e5ff] uppercase font-bold">
                    {teamCategory === 'club' ? '⚽ კლუბი (Top 50)' : '🇬🇪 ეროვნული ნაკრები (Top 20)'}
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleTeamCategoryChange('club')}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center space-x-1.5 ${
                      teamCategory === 'club'
                        ? 'bg-[#00e5ff] text-black shadow-md shadow-cyan-500/20'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    <span>⚽ კლუბი (Top 50)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTeamCategoryChange('nation')}
                    className={`py-2 px-3 rounded-xl text-xs font-extrabold transition flex items-center justify-center space-x-1.5 ${
                      teamCategory === 'nation'
                        ? 'bg-[#00e5ff] text-black shadow-md shadow-cyan-500/20'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    <span>🇬🇪 ეროვნული ნაკრები (Top 20)</span>
                  </button>
                </div>

                <div className="pt-1 space-y-2">
                  {teamCategory === 'club' ? (
                    <div>
                      <label className="text-[11px] font-mono text-slate-400 block mb-1">
                        აირჩიეთ კლუბი (Top 50 European & World Clubs):
                      </label>
                      <select
                        value={selectedTeamSlug}
                        onChange={(e) => handleSelectTeamSlug(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs font-bold focus:outline-none focus:border-[#00e5ff]"
                      >
                        {TOP_CLUBS.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.nameKa} ({c.nameEn})
                          </option>
                        ))}
                        <option value="custom">-- ➕ სხვა კლუბი / Custom Club --</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className="text-[11px] font-mono text-slate-400 block mb-1">
                        აირჩიეთ ეროვნული ნაკრები (Top 20 World Cup Nations):
                      </label>
                      <select
                        value={selectedTeamSlug}
                        onChange={(e) => handleSelectTeamSlug(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs font-bold focus:outline-none focus:border-[#00e5ff]"
                      >
                        {TOP_NATIONS.map((n) => (
                          <option key={n.slug} value={n.slug}>
                            {n.nameKa} ({n.nameEn})
                          </option>
                        ))}
                        <option value="custom">-- ➕ სხვა ნაკრები / Custom Nation --</option>
                      </select>
                    </div>
                  )}

                  {selectedTeamSlug === 'custom' && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800 animate-fade-in">
                      <div>
                        <label className="text-[10px] font-mono text-slate-400">სახელი (ქართულად):</label>
                        <input
                          type="text"
                          required
                          placeholder={teamCategory === 'club' ? 'მაგ: დინამო თბილისი' : 'მაგ: საქართველო'}
                          value={customTeamKa}
                          onChange={(e) => setCustomTeamKa(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono text-slate-400">Name in English:</label>
                        <input
                          type="text"
                          required
                          placeholder={teamCategory === 'club' ? 'e.g. Dinamo Tbilisi' : 'e.g. Georgia'}
                          value={customTeamEn}
                          onChange={(e) => setCustomTeamEn(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-white text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Size Selection Section */}
              <div className="space-y-1.5 p-3 rounded-2xl bg-slate-900 border border-slate-800">
                <label className="font-mono text-slate-300 font-bold text-xs flex justify-between items-center">
                  <span>ხელმისაწვდომი ზომები (Sizes):</span>
                  <span className="text-[10px] text-slate-400 font-normal">
                    {newProd.sizes.length > 0 ? newProd.sizes.join(', ') : 'ზომა არ არის არჩეული'}
                  </span>
                </label>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(['S', 'M', 'L', 'XL', 'XXL', 'Kids'] as Size[]).map((sz) => {
                    const isSelected = newProd.sizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          const next = isSelected
                            ? newProd.sizes.filter(s => s !== sz)
                            : [...newProd.sizes, sz];
                          setNewProd({ ...newProd, sizes: next });
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                          isSelected
                            ? 'bg-[#00e5ff] text-black border border-[#00e5ff]'
                            : 'bg-slate-950 text-slate-400 border border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MULTIPLE PHOTOS GALLERY SECTION (4-5 Photos) */}
              <div className="space-y-3 p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <label className="font-mono text-slate-200 font-bold text-xs flex items-center space-x-1.5">
                    <ImageIcon className="w-4 h-4 text-[#00e5ff]" />
                    <span>მაისურის ფოტოები (4-5 Photos Gallery):</span>
                  </label>
                  {serverUploads.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPickerSlot('front')}
                      className="px-2.5 py-1 rounded-lg bg-[#00e5ff]/15 hover:bg-[#00e5ff]/25 text-[#00e5ff] text-[11px] font-bold border border-[#00e5ff]/30 transition flex items-center space-x-1"
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>📂 ატვირთულებიდან არჩევა ({serverUploads.length})</span>
                    </button>
                  )}
                </div>

                {serverUploads.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>💡 სერვერზე შენახულია <strong>{serverUploads.length}</strong> ფოტო. შეგიძლიათ პირდაპირ აირჩიოთ.</span>
                    <button
                      type="button"
                      onClick={() => { setActiveTab('gallery'); fetchUploads(); }}
                      className="text-[#00e5ff] font-bold hover:underline ml-2 shrink-0"
                    >
                      მედიის ნახვა →
                    </button>
                  </div>
                )}

                <ImageDropzone
                  value={imageFront}
                  onChange={(url) => setImageFront(url)}
                  label="1️⃣ მთავარი ფოტო (Front / Cover Image)"
                  accentColor="cyan"
                  helperText="ძირითადი ქავერ ფოტო, რომელიც გამოჩნდება ბარათზე"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <ImageDropzone
                    value={imageBack}
                    onChange={(url) => setImageBack(url)}
                    label="2️⃣ ზურგის ფოტო (Back / Nameplate)"
                    accentColor="cyan"
                    helperText="ზურგი, მოთამაშის სახელი და ნომერი"
                  />

                  <ImageDropzone
                    value={imageDetail1}
                    onChange={(url) => setImageDetail1(url)}
                    label="3️⃣ დეტალი / ლოგო (Badge / Patch)"
                    accentColor="cyan"
                    helperText="გუნდის ემბლემა, პაჩი ან ბრენდის ლოგო"
                  />

                  <ImageDropzone
                    value={imageDetail2}
                    onChange={(url) => setImageDetail2(url)}
                    label="4️⃣ იარლიყი / ნაკერი (Stitch / Tag)"
                    accentColor="cyan"
                    helperText="ხარისხის დეტალი, იარლიყი ან ქსოვილი"
                  />

                  <ImageDropzone
                    value={imageDetail3}
                    onChange={(url) => setImageDetail3(url)}
                    label="5️⃣ მოედანზე / მოდელი (Pitch / Lifestyle)"
                    accentColor="cyan"
                    helperText="დამატებითი რაკურსი ან მოდელი"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-1">
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProd.isWc26}
                    onChange={(e) => setNewProd({ ...newProd, isWc26: e.target.checked })}
                    className="accent-[#00e5ff]"
                  />
                  <span>ოფიციალური კოლექცია</span>
                </label>
                <label className="flex items-center space-x-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newProd.isNiche}
                    onChange={(e) => setNewProd({ ...newProd, isNiche: e.target.checked })}
                    className="accent-[#00e5ff]"
                  />
                  <span>ექსკლუზიური არქივი</span>
                </label>
              </div>

              {/* DESCRIPTIONS IN GEORGIAN & ENGLISH */}
              <div className="space-y-2.5">
                <div className="space-y-1">
                  <label className="font-mono text-slate-400 flex items-center justify-between">
                    <span>აღწერა (ქართულად):</span>
                    <span className="text-[10px] text-slate-500">Georgian Description</span>
                  </label>
                  <textarea
                    rows={2}
                    value={newProd.descriptionKa}
                    onChange={(e) => setNewProd({ ...newProd, descriptionKa: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#00e5ff]"
                    placeholder="მაგ: 🔥 Florian Wirtz #10 | 💰 140₾ | 📏 S, M, L. ოფიციალური Player Version მაისური."
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-mono text-slate-400 flex items-center justify-between">
                    <span>Description (English):</span>
                    <span className="text-[10px] text-[#00e5ff]">English Description</span>
                  </label>
                  <textarea
                    rows={2}
                    value={newProd.descriptionEn}
                    onChange={(e) => setNewProd({ ...newProd, descriptionEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-[#00e5ff]"
                    placeholder="e.g. 🔥 Florian Wirtz #10 Player Version Jersey | 140 GEL | Available sizes S, M, L."
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#00e5ff] text-black font-extrabold text-xs shadow-lg shadow-cyan-500/20 hover:bg-[#33ebff] transition"
                >
                  {editingProductId ? 'ცვლილებების შენახვა' : 'ბიბლიოთეკაში დამატება'}
                </button>
                {editingProductId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition shrink-0"
                  >
                    გაუქმება
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Current products list */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-base font-bold text-white border-b border-slate-800 pb-2">
              არსებული მაისურები ({products.length})
            </h2>

            <div className="space-y-2 max-h-[700px] overflow-y-auto pr-1">
              {products.map((p) => (
                <div
                  key={p.id}
                  className={`p-3 rounded-2xl bg-slate-900 border transition flex items-center justify-between text-xs ${
                    editingProductId === p.id
                      ? 'border-[#00e5ff] bg-cyan-950/20'
                      : 'border-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-3 overflow-hidden mr-2">
                    <img src={p.imageFront} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" referrerPolicy="no-referrer" />
                    <div className="truncate">
                      <p className="font-bold text-white truncate flex items-center space-x-1.5">
                        <span className="truncate">{p.titleKa}</span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <span className="px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30 text-[9px] font-mono font-bold shrink-0">
                            -{Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}% SALE
                          </span>
                        )}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">
                        {p.nationalTeamKa} • #{p.number} •{' '}
                        <span className="text-[#00e5ff] font-bold">{p.price} ₾</span>
                        {p.originalPrice && p.originalPrice > p.price && (
                          <span className="line-through text-slate-500 ml-1 font-mono">{p.originalPrice} ₾</span>
                        )}
                        {p.sizes && p.sizes.length > 0 && ` • [${p.sizes.join(', ')}]`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    <button
                      onClick={() => handleStartEdit(p)}
                      className={`p-2 rounded-lg border transition ${
                        editingProductId === p.id
                          ? 'bg-[#00e5ff] text-black border-[#00e5ff]'
                          : 'bg-cyan-950/60 text-[#00e5ff] border-cyan-800/40 hover:bg-cyan-900/60'
                      }`}
                      title="რედაქტირება"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-2 rounded-lg bg-red-950/60 text-red-400 border border-red-900/40 hover:bg-red-900 transition"
                      title="წაშლა"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* IMAGE PICKER MODAL */}
      {pickerSlot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#12122b] border border-cyan-500/40 rounded-3xl p-6 max-w-2xl w-full max-h-[85vh] flex flex-col space-y-4 shadow-2xl shadow-cyan-500/20">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <ImageIcon className="w-5 h-5 text-[#00e5ff]" />
                <h3 className="text-base font-bold text-white">
                  აირჩიეთ ფოტო ბიბლიოთეკიდან (
                  {pickerSlot === 'front'
                    ? '1️⃣ მთავარი ხედი'
                    : pickerSlot === 'back'
                    ? '2️⃣ უკანა ხედი'
                    : pickerSlot === 'detail1'
                    ? '3️⃣ დეტალი 1'
                    : pickerSlot === 'detail2'
                    ? '4️⃣ დეტალი 2'
                    : '5️⃣ დეტალი 3'}
                  )
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPickerSlot(null)}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
              <span>დანიშნულება:</span>
              {(['front', 'back', 'detail1', 'detail2', 'detail3'] as const).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setPickerSlot(slot)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    pickerSlot === slot
                      ? 'bg-[#00e5ff] text-black'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  {slot === 'front'
                    ? 'წინა'
                    : slot === 'back'
                    ? 'უკანა'
                    : slot === 'detail1'
                    ? 'დეტალი 1'
                    : slot === 'detail2'
                    ? 'დეტალი 2'
                    : 'დეტალი 3'}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto pr-1">
              {serverUploads.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  სერვერზე ფოტოები არ არის ატვირთული.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {serverUploads.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (pickerSlot === 'front') setImageFront(item.url);
                        else if (pickerSlot === 'back') setImageBack(item.url);
                        else if (pickerSlot === 'detail1') setImageDetail1(item.url);
                        else if (pickerSlot === 'detail2') setImageDetail2(item.url);
                        else if (pickerSlot === 'detail3') setImageDetail3(item.url);
                        setPickerSlot(null);
                        setStatusMessage('✓ ფოტო წარმატებით შეირჩა!');
                        setTimeout(() => setStatusMessage(''), 2500);
                      }}
                      className="group relative aspect-square rounded-2xl overflow-hidden border border-slate-800 hover:border-[#00e5ff] transition bg-black flex flex-col items-center justify-center p-1"
                    >
                      <img
                        src={item.url}
                        alt={item.filename}
                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-2 left-2 right-2 px-2 py-1 rounded-lg bg-black/80 text-[10px] font-mono text-cyan-300 truncate text-center">
                        არჩევა
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* UPLOADED JERSEY PHOTOS & MEDIA LIBRARY TAB */}
      {activeTab === 'gallery' && (
        <div className="space-y-8 max-w-7xl mx-auto">
          {/* Header Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-cyan-950/40 border border-cyan-500/30 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/30">
                  <ImageIcon className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-white flex items-center space-x-2">
                    <span>ატვირთული ფოტოების ბიბლიოთეკა & სისტემა</span>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40">
                      {serverUploads.length} ფაილი
                    </span>
                  </h2>
                  <p className="text-xs text-slate-300">
                    ყველა ფოტო, რომელიც თქვენ ან თქვენმა მეგობარმა ატვირთა, ინახება სერვერის მუდმივ მეხსიერებაში (<code className="text-cyan-300">/public/uploads</code>).
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={fetchUploads}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#00e5ff]" />
                  <span>განახლება</span>
                </button>
                <label className="cursor-pointer px-4 py-2 rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-black text-xs font-black transition flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isBulkUploading ? 'იტვირთება...' : '➕ ახალი ფოტოების ატვირთვა'}</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleBulkUpload}
                    disabled={isBulkUploading}
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Quick Assign Jersey Section */}
          <div className="p-5 rounded-3xl bg-[#12122b] border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Zap className="w-4 h-4 text-[#00e5ff]" />
              <span>სწრაფი მიბმა: აირჩიეთ რომელ მაისურს გსურთ მიაბათ ფოტო</span>
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[260px]">
                <label className="text-[11px] font-mono text-slate-400 block mb-1">სამიზნე მაისური:</label>
                <select
                  value={selectedJerseyForUpload}
                  onChange={(e) => setSelectedJerseyForUpload(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs font-bold focus:outline-none focus:border-[#00e5ff]"
                >
                  <option value="">-- აირჩიეთ მაისური ბიბლიოთეკიდან --</option>
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.titleKa} ({p.price}₾)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-mono text-slate-400 block mb-1">ფოტოს პოზიცია:</label>
                <select
                  value={selectedTargetSlot}
                  onChange={(e) => setSelectedTargetSlot(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white text-xs font-bold focus:outline-none focus:border-[#00e5ff]"
                >
                  <option value="front">1️⃣ მთავარი ხედი (Front Cover)</option>
                  <option value="back">2️⃣ უკანა ხედი (Back / Nameplate)</option>
                  <option value="gallery">🖼️ დამატებითი გალერეა</option>
                </select>
              </div>
            </div>
          </div>

          {/* Uploaded Photos Grid */}
          {serverUploads.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-slate-950/60 border border-slate-800 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-900 flex items-center justify-center text-slate-500 border border-slate-800">
                <ImageIcon className="w-8 h-8 text-cyan-400/50" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">სერვერზე ჯერ ფაილები არ არის ატვირთული</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  ატვირთეთ თქვენი მეგობრის ან მაისურების ფოტოები ზედა ღილაკით ან პირდაპირ მაისურის დამატების ფორმიდან.
                </p>
              </div>
              <label className="cursor-pointer inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#00e5ff] text-black font-extrabold text-xs shadow-lg shadow-cyan-500/20 hover:bg-[#00cce6] transition">
                <Upload className="w-4 h-4" />
                <span>ატვირთეთ ფოტოები ახლა</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleBulkUpload}
                />
              </label>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {serverUploads.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-[#12122b] border border-slate-800 hover:border-cyan-500/40 transition space-y-3 flex flex-col group"
                >
                  <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black border border-slate-800">
                    <img
                      src={item.url}
                      alt={item.filename}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cyan-300 font-bold">
                      {Math.round(item.size / 1024)} KB
                    </span>
                  </div>

                  <div className="space-y-1 flex-1">
                    <p className="text-xs font-bold text-white truncate font-mono" title={item.filename}>
                      {item.filename}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      {new Date(item.createdAt).toLocaleString('ka-GE')}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                    {selectedJerseyForUpload && (
                      <button
                        type="button"
                        onClick={() => handleAssignImageToJersey(item.url, selectedJerseyForUpload, selectedTargetSlot)}
                        className="w-full py-2 rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-black font-extrabold text-xs transition flex items-center justify-center space-x-1.5 shadow-md shadow-cyan-500/20"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>მიაბი არჩეულ მაისურს</span>
                      </button>
                    )}

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(item.url);
                          setStatusMessage(`ლინკი დაკოპირდა: ${item.url}`);
                          setTimeout(() => setStatusMessage(''), 2500);
                        }}
                        className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-[11px] font-mono transition flex items-center justify-center space-x-1"
                      >
                        <Copy className="w-3 h-3" />
                        <span>ლინკი</span>
                      </button>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="py-1.5 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-[11px] font-mono transition flex items-center justify-center space-x-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>გახსნა</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* INSTAGRAM IMPORT TAB */}
      {activeTab === 'instagram' && (
        <div className="space-y-8 max-w-6xl mx-auto">
          {/* Top Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-900/40 via-pink-900/30 to-amber-900/20 border border-pink-500/30 space-y-3">
            <div className="flex items-center space-x-3">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-purple-500 to-pink-500 text-white shadow-lg shadow-pink-500/30">
                <Instagram className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-white">ინსტაგრამიდან პოსტის იმპორტი (@futt_universe)</h2>
                <p className="text-xs text-slate-300">
                  ჩასვით ინსტაგრამის პოსტის ტექსტი / აღწერა და სისტემა ავტომატურად გააანალიზებს ფასს, ზომას, მოთამაშეს და ტიპს!
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Parser Box */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-[#12122b] border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-2">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>ინსტაგრამის პოსტის ტექსტის ჩასმა & გაანალიზება</span>
              </h3>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300">
                  ჩასვით ინსტაგრამის პოსტის აღწერა (Caption):
                </label>
                <textarea
                  rows={6}
                  value={igCaptionText}
                  onChange={(e) => setIgCaptionText(e.target.value)}
                  placeholder={`მაგალითად:\nFlorian Wirtz — Player Version\n💰 ფასი: 67₾\n📏 ზომა: L\n🔥 მოთამაშის ვერსია (Player Version)\nგერმანია / ბაიერ ლევერკუზენი`}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 text-xs text-white focus:outline-none focus:border-pink-500 font-mono leading-relaxed"
                />
              </div>

              {/* Instagram Photo Drag & Drop */}
              <ImageDropzone
                value={igPhotoUrl}
                onChange={(url) => setIgPhotoUrl(url)}
                label="ინსტაგრამის ფოტო (Drag & Drop)"
                accentColor="pink"
                helperText="ჩააგდეთ ინსტაგრამის ფოტო, დააკოპირეთ სურათი ან ჩასვით ლინკი"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleParseAndFill}
                  className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-xs transition flex items-center justify-center space-x-2"
                >
                  <Edit3 className="w-4 h-4 text-cyan-400" />
                  <span>გაანალიზება & ფორმაში გადატანა</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectAddInstagram}
                  className="py-3 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-black text-xs shadow-lg shadow-pink-500/25 transition flex items-center justify-center space-x-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>პირდაპირ ბიბლიოთეკაში დამატება</span>
                </button>
              </div>
            </div>

            {/* Instruction Box */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#12122b] border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-2">
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>როგორ დავამატოთ ინსტაგრამის პოსტი?</span>
              </h3>

              <ol className="space-y-3 text-xs text-slate-300 list-decimal list-inside leading-relaxed font-mono">
                <li>
                  გახსენით ინსტაგრამზე <strong className="text-pink-400">@futt_universe</strong> პოსტი.
                </li>
                <li>
                  დააკოპირეთ პოსტის აღწერა (Caption) და ჩასვით მარცხენა ველში.
                </li>
                <li>
                  სისტემა ავტომატურად იპოვის <span className="text-[#00e5ff]">ფასს (67₾/55₾)</span>, <span className="text-[#00e5ff]">ზომას (L, M...)</span>, <span className="text-[#00e5ff]">მოთამაშის სახელს</span> და <span className="text-[#00e5ff]">ვერსიას (Player / Fan / Retro)</span>.
                </li>
                <li>
                  დააჭირეთ <strong>"პირდაპირ ბიბლიოთეკაში დამატებას"</strong> და მაისური მაშინვე გამოჩნდება საიტის კატალოგში!
                </li>
              </ol>
            </div>
          </div>

          {/* INSTAGRAM PRESET COLLECTION */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-white flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <span>ინსტაგრამის პოპულარული პოსტების კოლექცია (1-Click Import)</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  დააჭირეთ ერთ ღილაკს, რომ პოპულარული ინსტაგრამის მაისურები მყისიერად დაემატოს საიტის ბიბლიოთეკას:
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {INSTAGRAM_PRESETS.map((preset, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-pink-500/40 transition space-y-3 relative group"
                >
                  <div className="flex space-x-3">
                    <img
                      src={preset.imageFront}
                      alt=""
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-black text-white">{preset.titleKa}</p>
                      <p className="text-[11px] text-pink-400 font-bold">{preset.nationalTeamKa} • #{preset.number}</p>
                      <p className="text-[11px] text-[#00e5ff] font-extrabold">{preset.price} ₾ • [{preset.sizes?.join(', ')}]</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 font-mono bg-slate-950 p-2 rounded-lg line-clamp-2">
                    {preset.captionSampleKa}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleImportPreset(preset)}
                    className="w-full py-2 px-3 rounded-xl bg-pink-500/10 hover:bg-pink-500 border border-pink-500/40 text-pink-300 hover:text-white font-bold text-xs transition flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>ბიბლიოთეკაში დამატება</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BLOG / JOURNAL EDITOR TAB */}
      {activeTab === 'blog' && (
        <div className="space-y-6 max-w-7xl mx-auto">
          {/* Header Banner */}
          <div className="p-6 rounded-3xl bg-[#12122b] border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-[#00e5ff]" />
                <h2 className="text-lg font-extrabold text-white">ჟურნალის და სტატიების სარედაქციო მართვა</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#00e5ff]/10 text-[#00e5ff] border border-[#00e5ff]/20 text-xs font-mono font-bold">
                  {blogPosts.length} სტატია
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                შექმენით, დაარედაქტირეთ ან წაშალეთ FUT Universe-ის ბლოგის სტატიები, SEO მიმოხილვები და სიახლეები.
              </p>
            </div>

            {editingBlogSlug && (
              <button
                type="button"
                onClick={handleCancelEditBlog}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold border border-slate-700 transition flex items-center space-x-2"
              >
                <X className="w-4 h-4 text-red-400" />
                <span>რედაქტირების გაუქმება</span>
              </button>
            )}
          </div>

          {/* Main Grid: Editor Window (Left) + Published Articles (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* JOURNAL EDITOR WINDOW */}
            <div id="journal-editor-form" className="lg:col-span-7 p-6 rounded-3xl bg-[#12122b] border border-slate-800 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Edit3 className="w-4 h-4 text-[#00e5ff]" />
                  <h3 className="text-sm font-extrabold text-white">
                    {editingBlogSlug ? `სტატიის რედაქტირება: ${editingBlogSlug}` : 'ახალი სტატიის დაწერა და გამოქვეყნება'}
                  </h3>
                </div>
                {editingBlogSlug && (
                  <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[11px] font-mono font-bold">
                    რედაქტირების რეჟიმი
                  </span>
                )}
              </div>

              <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
                {/* Title KA & EN */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">სათაური (ქართულად) *:</label>
                    <input
                      type="text"
                      required
                      placeholder="მაგ: 2026 წლის მსოფლიო ჩემპიონატის მაისურები — 49 ლარად!"
                      value={blogForm.titleKa}
                      onChange={(e) => setBlogForm({ ...blogForm, titleKa: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">Title (English):</label>
                    <input
                      type="text"
                      placeholder="e.g. 2026 World Cup Kits Special Offer — Only 49 GEL"
                      value={blogForm.titleEn}
                      onChange={(e) => setBlogForm({ ...blogForm, titleEn: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none"
                    />
                  </div>
                </div>

                {/* Slug */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-mono text-slate-400">URL Slug (იდენტიფიკატორი) *:</label>
                    <span className="text-[10px] text-slate-500 font-mono">მაგ: 2026-world-cup-sale-49gel</span>
                  </div>
                  <input
                    type="text"
                    required
                    disabled={Boolean(editingBlogSlug)}
                    placeholder="2026-world-cup-sale-49gel"
                    value={blogForm.slug}
                    onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono disabled:opacity-50 focus:border-[#00e5ff] outline-none"
                  />
                </div>

                {/* Excerpt KA & EN */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">მოკლე ანონსი (ქართულად) *:</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="მოკლე 2-3 წინადადება, რომელიც გამოჩნდება ბარათზე..."
                      value={blogForm.excerptKa}
                      onChange={(e) => setBlogForm({ ...blogForm, excerptKa: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">Short Excerpt (English):</label>
                    <textarea
                      rows={2}
                      placeholder="Short preview for card displays..."
                      value={blogForm.excerptEn}
                      onChange={(e) => setBlogForm({ ...blogForm, excerptEn: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none"
                    />
                  </div>
                </div>

                {/* Content KA */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="font-mono text-slate-400">სრული სტატიის ტექსტი (ქართულად) *:</label>
                    <span className="text-[10px] text-slate-500 font-mono">მხარს უჭერს აბზაცებს & Markdown-ს</span>
                  </div>
                  <textarea
                    rows={8}
                    required
                    placeholder="დაწერეთ სტატიის სრული ტექსტი..."
                    value={blogForm.contentKa}
                    onChange={(e) => setBlogForm({ ...blogForm, contentKa: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none font-sans text-xs leading-relaxed"
                  />
                </div>

                {/* Content EN */}
                <div>
                  <label className="font-mono text-slate-400 mb-1 block">Full Article Content (English):</label>
                  <textarea
                    rows={5}
                    placeholder="Full article body in English..."
                    value={blogForm.contentEn}
                    onChange={(e) => setBlogForm({ ...blogForm, contentEn: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:border-[#00e5ff] outline-none font-sans text-xs leading-relaxed"
                  />
                </div>

                {/* Blog Cover Image Drag & Drop */}
                <ImageDropzone
                  value={blogForm.coverImage}
                  onChange={(url) => setBlogForm({ ...blogForm, coverImage: url })}
                  label="სტატიის ქავერის ფოტო (Drag & Drop / URL / Base64)"
                  accentColor="cyan"
                  helperText="ჩააგდეთ ფოტო, დააკოპირეთ ლინკი ან ჩასვით Ctrl+V"
                />

                {/* Meta: Author & Read Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">ავტორი (Author):</label>
                    <input
                      type="text"
                      value={blogForm.author}
                      onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">კითხვის დრო (Read Time):</label>
                    <input
                      type="text"
                      placeholder="მაგ: 3 წუთი"
                      value={blogForm.readTime}
                      onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                </div>

                {/* Tags & Related Player Slugs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">ტეგები (მძიმით გამოყოფილი):</label>
                    <input
                      type="text"
                      placeholder="World Cup 2026, Sale, 49 GEL, Georgia"
                      value={blogForm.tags}
                      onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-slate-400 mb-1 block">დაკავშირებული მოთამაშეები (Slugs):</label>
                    <input
                      type="text"
                      placeholder="wirtz, mainoo, zidande, messi"
                      value={blogForm.relatedPlayerSlugs}
                      onChange={(e) => setBlogForm({ ...blogForm, relatedPlayerSlugs: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
                    />
                  </div>
                </div>

                {/* Submit & Cancel Buttons */}
                <div className="pt-2 flex items-center space-x-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00e5ff] to-cyan-400 hover:from-cyan-400 hover:to-[#00e5ff] text-black font-extrabold text-xs shadow-lg shadow-cyan-500/20 transition flex items-center justify-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>{editingBlogSlug ? 'ცვლილებების შენახვა' : 'ჟურნალში გამოქვეყნება'}</span>
                  </button>

                  {editingBlogSlug && (
                    <button
                      type="button"
                      onClick={handleCancelEditBlog}
                      className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs border border-slate-700 transition"
                    >
                      გაუქმება
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* PUBLISHED ARTICLES LIST */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-[#12122b] border border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-white flex items-center space-x-2">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>გამოქვეყნებული სტატიები ({blogPosts.length})</span>
                </h3>
                <span className="text-[11px] text-slate-400 font-mono">FUT Journal</span>
              </div>

              {blogPosts.length === 0 ? (
                <div className="p-8 rounded-3xl bg-[#12122b] border border-slate-800 text-center text-slate-500 text-xs">
                  სტატიები ჯერ არ არის გამოქვეყნებული.
                </div>
              ) : (
                <div className="space-y-3 max-h-[900px] overflow-y-auto pr-1">
                  {blogPosts.map((post) => (
                    <div
                      key={post.slug}
                      className={`p-4 rounded-2xl bg-slate-900 border transition space-y-3 relative group ${
                        editingBlogSlug === post.slug ? 'border-[#00e5ff] bg-[#00e5ff]/5' : 'border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex space-x-3">
                        <img
                          src={post.coverImage}
                          alt=""
                          className="w-20 h-16 rounded-xl object-cover shrink-0 border border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="text-xs font-black text-white line-clamp-1 group-hover:text-[#00e5ff] transition">
                            {post.titleKa}
                          </h4>
                          <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                            {post.excerptKa}
                          </p>
                          <div className="flex items-center space-x-2 text-[10px] text-slate-500 font-mono pt-0.5">
                            <span>{post.publishDate}</span>
                            <span>•</span>
                            <span>{formatDaysAgo(post.publishDate, lang)}</span>
                          </div>
                        </div>
                      </div>

                      {/* Tags Badges */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {post.tags.slice(0, 3).map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[9px] font-mono">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                        <a
                          href={`/journal/${post.slug}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-[#00e5ff] text-[11px] font-mono flex items-center space-x-1 transition"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>ნახვა</span>
                        </a>

                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => handleStartEditBlog(post)}
                            className="px-3 py-1 rounded-lg bg-cyan-950/60 hover:bg-cyan-900 text-cyan-300 border border-cyan-800/50 text-[11px] font-bold flex items-center space-x-1 transition"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>რედაქტირება</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteBlog(post.slug)}
                            className="px-3 py-1 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-900/50 text-[11px] font-bold flex items-center space-x-1 transition"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>წაშლა</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MESSAGES TAB */}
      {activeTab === 'messages' && (
        <div className="p-6 rounded-3xl bg-[#12122b] border border-slate-800 space-y-6 max-w-4xl mx-auto">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-base font-bold text-white flex items-center space-x-2">
              <MessageCircle className="w-5 h-5 text-[#00e5ff]" />
              <span>მომხმარებლების შეტყობინებები ({contactMessages.length})</span>
            </h2>
            <button
              onClick={fetchContactMessages}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 flex items-center space-x-1 transition"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#00e5ff]" />
              <span>განახლება</span>
            </button>
          </div>

          {contactMessages.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs space-y-2">
              <MessageCircle className="w-8 h-8 text-slate-600 mx-auto" />
              <p>ჯერჯერობით შეტყობინებები არ არის.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {contactMessages.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 text-xs relative"
                >
                  <div className="flex items-center justify-between text-slate-300 border-b border-slate-800/80 pb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-white text-sm">{m.name}</span>
                      <span className="px-2 py-0.5 rounded-md bg-[#00e5ff]/10 text-[#00e5ff] font-mono text-[10px]">
                        {m.contact}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] text-slate-500 font-mono">{m.date}</span>
                      <button
                        onClick={() => handleDeleteMessage(m.id)}
                        className="p-1.5 rounded-lg bg-red-950/60 text-red-400 border border-red-900/40 hover:bg-red-900 transition"
                        title="წაშლა"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{m.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
