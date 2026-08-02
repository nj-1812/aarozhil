import React, { useState } from 'react';
import {
  Check,
  Share2,
  ExternalLink,
  MessageCircle,
  Copy,
  Sparkles,
} from 'lucide-react';

export interface SocialContentPayload {
  title?: string;
  body?: string;
  hashtags?: string[];
  ctaUrl?: string;
  businessName?: string;
  offerDetails?: string;
}

export interface SocialShareBarProps {
  payload: SocialContentPayload;
  className?: string;
  compact?: boolean;
}

type PlatformId = 'instagram' | 'linkedin' | 'twitter' | 'facebook' | 'tiktok' | 'whatsapp';

interface PlatformConfig {
  id: PlatformId;
  name: string;
  iconBg: string;
  iconColor: string;
  hoverBg: string;
  borderColor: string;
  badge: string;
  iconSvg: React.ReactNode;
}

export const SocialShareBar: React.FC<SocialShareBarProps> = ({
  payload,
  className = '',
  compact = false,
}) => {
  const [copiedPlatform, setCopiedPlatform] = useState<PlatformId | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Platform SVG Icons & Configurations
  const platforms: PlatformConfig[] = [
    {
      id: 'instagram',
      name: 'Instagram',
      iconBg: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600',
      iconColor: 'text-white',
      hoverBg: 'hover:border-pink-500/60',
      borderColor: 'border-pink-500/30',
      badge: 'Reels & Feed',
      iconSvg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      iconBg: 'bg-blue-600',
      iconColor: 'text-white',
      hoverBg: 'hover:border-blue-500/60',
      borderColor: 'border-blue-500/30',
      badge: 'Professional',
      iconSvg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      id: 'twitter',
      name: 'X (Twitter)',
      iconBg: 'bg-slate-950 border border-slate-700',
      iconColor: 'text-white',
      hoverBg: 'hover:border-slate-500/60',
      borderColor: 'border-slate-700',
      badge: 'Viral Post',
      iconSvg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
    },
    {
      id: 'facebook',
      name: 'Facebook',
      iconBg: 'bg-blue-700',
      iconColor: 'text-white',
      hoverBg: 'hover:border-blue-600/60',
      borderColor: 'border-blue-600/30',
      badge: 'Community',
      iconSvg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z"/>
        </svg>
      ),
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      iconBg: 'bg-black border border-slate-800',
      iconColor: 'text-cyan-400',
      hoverBg: 'hover:border-cyan-500/60',
      borderColor: 'border-slate-800',
      badge: 'Short Video',
      iconSvg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.98-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.82.56-1.31 1.55-1.28 2.55.02.82.42 1.61 1.07 2.1 1.25.96 3.11.84 4.22-.26.68-.68.99-1.64.97-2.61.02-4.07.01-8.14.01-12.21z"/>
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Business',
      iconBg: 'bg-emerald-600',
      iconColor: 'text-white',
      hoverBg: 'hover:border-emerald-500/60',
      borderColor: 'border-emerald-500/30',
      badge: 'Broadcast',
      iconSvg: <MessageCircle className="w-5 h-5" />,
    },
  ];

  // Platform-Specific Caption Formatting Rules Engine
  const formatCaptionForPlatform = (platform: PlatformId, data: SocialContentPayload): string => {
    const biz = data.businessName || 'AAROZHIL Business';
    const title = data.title || 'Exclusive Offer & Special Updates!';
    const body = data.body || 'Discover premium handpicked products and special discounts tailored just for you.';
    const cta = data.ctaUrl || 'https://aarozhil.com';
    const baseTags = data.hashtags || ['AAROZHIL', 'Fashion', 'Handloom', 'IndianVenture', 'Shopping'];

    switch (platform) {
      case 'instagram': {
        const instaTags = [...new Set([...baseTags, 'TrendingReels', 'InstaFashion', 'VisualAesthetic', 'OOTD', 'IndiaShopping', 'ShopLocal'])].slice(0, 8);
        return `✨ ${title.toUpperCase()} ✨\n\n${body}\n\n🌟 Key Highlights:\n• Verified Premium Quality\n• Express Home Delivery\n• Limited Inventory Available!\n\n👇 Tap the link in bio to shop now:\n🔗 ${cta}\n\n${instaTags.map((t) => `#${t.replace(/[^a-zA-Z0-0]/g, '')}`).join(' ')}`;
      }

      case 'linkedin': {
        const linkTags = [...new Set([...baseTags, 'Innovation', 'RetailTech', 'BusinessGrowth', 'Enterprise'])].slice(0, 4);
        return `🚀 Announcing: ${title}\n\nAt ${biz}, we are driving customer experience forward. Here are the key value takeaways:\n\n• ${body}\n• Streamlined customer ordering & direct delivery options.\n• Tailored solutions designed for scale.\n\nConnect with us or explore the full details here:\n👉 ${cta}\n\n${linkTags.map((t) => `#${t.replace(/[^a-zA-Z0-0]/g, '')}`).join(' ')}`;
      }

      case 'twitter': {
        const twitTags = baseTags.slice(0, 2).map((t) => `#${t.replace(/[^a-zA-Z0-0]/g, '')}`).join(' ');
        let tweet = `🔥 ${title}: ${body.slice(0, 140)}... Check it out now: ${cta} ${twitTags}`;
        if (tweet.length > 280) {
          tweet = `🔥 ${title}: Check out our latest offer! ${cta} ${twitTags}`;
        }
        return tweet;
      }

      case 'facebook': {
        return `🎉 Big News from ${biz}!\n\n${title}\n\n${body}\n\nTake advantage of this limited-time offer today! Click below to view products & order directly:\n👉 ${cta}\n\n#${biz.replace(/\s+/g, '')} #SpecialOffer #ShopNow`;
      }

      case 'tiktok': {
        const ttTags = ['FYP', 'Trending', 'Viral', ...baseTags].slice(0, 5);
        return `🔥 You won't believe this! ${title} 👀\n\n${body.slice(0, 100)}\n\nLink in bio to get yours before stock runs out! 🛒✨\n\n${ttTags.map((t) => `#${t.replace(/[^a-zA-Z0-0]/g, '')}`).join(' ')}`;
      }

      case 'whatsapp': {
        return `*${title.toUpperCase()}*\n_${biz}_\n\n${body}\n\n*Why You'll Love It:*\n• High-quality curated items\n• Fast delivery to your doorstep\n• Easy payment options\n\n💬 *Order / Inquire Now:* ${cta}`;
      }

      default:
        return `${title}\n\n${body}\n\n${cta}`;
    }
  };

  // Deep Link Builder
  const getRedirectionUrl = (platform: PlatformId, formattedText: string, ctaUrl: string): string => {
    const encodedText = encodeURIComponent(formattedText);
    const encodedUrl = encodeURIComponent(ctaUrl || 'https://aarozhil.com');

    switch (platform) {
      case 'twitter':
        return `https://twitter.com/intent/tweet?text=${encodedText}`;
      case 'linkedin':
        return `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`;
      case 'whatsapp':
        return `https://api.whatsapp.com/send?text=${encodedText}`;
      case 'instagram':
        return `https://www.instagram.com`;
      case 'tiktok':
        return `https://www.tiktok.com/upload`;
      default:
        return 'https://aarozhil.com';
    }
  };

  // Action Handler: Copy to Clipboard + Redirect + Toast
  const handleShare = async (platformConfig: PlatformConfig) => {
    const platformId = platformConfig.id;
    const formattedText = formatCaptionForPlatform(platformId, payload);
    const redirectUrl = getRedirectionUrl(platformId, formattedText, payload.ctaUrl || 'https://aarozhil.com');

    // Action A: Copy to Clipboard
    let copySuccess = false;
    if (navigator?.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(formattedText);
        copySuccess = true;
      } catch (err) {
        console.warn('Clipboard API error, attempting fallback:', err);
      }
    }

    if (!copySuccess) {
      // Fallback
      try {
        const textarea = document.createElement('textarea');
        textarea.value = formattedText;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copySuccess = true;
      } catch (err) {
        console.error('Copy fallback failed:', err);
      }
    }

    // Action B: UI Feedback State (Checkmark swap & Toast)
    setCopiedPlatform(platformId);
    setToastMessage(`Copied ${platformConfig.name}-optimized caption & hashtags to clipboard! Redirecting...`);

    setTimeout(() => {
      setCopiedPlatform(null);
    }, 2500);

    setTimeout(() => {
      setToastMessage(null);
    }, 3500);

    // Deep Link Redirection in new tab
    if (window) {
      window.open(redirectUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Toast Banner */}
      {toastMessage && (
        <div className="p-3 bg-emerald-950 border border-emerald-500/50 rounded-xl text-emerald-200 text-xs font-semibold flex items-center justify-between shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
            <span>{toastMessage}</span>
          </div>
          <span className="text-[10px] text-emerald-400/80 font-mono">1-CLICK CLIPBOARD ACTIVE</span>
        </div>
      )}

      {/* Main Bar Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Share2 className="w-4 h-4 text-pink-400" />
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            One-Click Social Media Publisher
          </h4>
        </div>
        <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
          Auto-formats captions, hashtags & deep links
        </span>
      </div>

      {/* Grid / Flex Action Buttons */}
      <div className={`grid ${compact ? 'grid-cols-3 sm:grid-cols-6 gap-2' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5'}`}>
        {platforms.map((p) => {
          const isCopied = copiedPlatform === p.id;

          return (
            <button
              key={p.id}
              onClick={() => handleShare(p)}
              className={`group relative p-3 rounded-xl bg-slate-950 border ${p.borderColor} ${p.hoverBg} transition-all duration-200 text-left flex flex-col justify-between overflow-hidden shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0`}
            >
              {/* Top Row: Icon + Badge */}
              <div className="flex items-center justify-between w-full mb-2">
                <div className={`p-2 rounded-lg ${p.iconBg} ${p.iconColor} shadow-inner`}>
                  {isCopied ? <Check className="w-5 h-5 text-emerald-300 animate-pulse" /> : p.iconSvg}
                </div>
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {p.badge}
                </span>
              </div>

              {/* Bottom Row: Title + Action Label */}
              <div>
                <div className="text-xs font-extrabold text-white flex items-center justify-between group-hover:text-pink-300 transition-colors">
                  <span>{p.name}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400" />
                </div>
                <div className="text-[10px] text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                  {isCopied ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <Check className="w-3 h-3" /> Copied!
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Copy className="w-2.5 h-2.5 text-slate-500" /> Copy & Open
                    </span>
                  )}
                </div>
              </div>

              {/* Active glow indicator */}
              {isCopied && (
                <div className="absolute inset-0 bg-emerald-500/10 border-2 border-emerald-500 rounded-xl pointer-events-none" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
