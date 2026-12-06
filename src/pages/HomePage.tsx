import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { calculateLoveScore } from '../lib/calculatorEngine';
import { ResultCard } from '../components/ResultCard';
import { EngagementInputs } from '../components/EngagementInputs';
import { CalculationLoader } from '../components/CalculationLoader';
import { BLOG_POSTS } from '../data/blogData';
import {
  Heart,
  Flame,
  Users,
  Percent,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Compass,
  Gem,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Calendar,
  Lock,
  Award,
} from 'lucide-react';
import loveCertificateImage from '../assets/images/love_certificate_showcase_1792223212819.webp';
import homeHowToImage from '../assets/images/home-how-to-calculate-love-percentage.webp';
import homeLoveMeterImage from '../assets/images/home-love-meter-score.webp';
import homeFiveLanguagesImage from '../assets/images/home-five-love-languages.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<Props> = ({ onNavigate }) => {
  const [quickName1, setQuickName1] = useState('');
  const [quickName2, setQuickName2] = useState('');
  const [age1, setAge1] = useState('');
  const [age2, setAge2] = useState('');
  const [bondType, setBondType] = useState('Dating');
  const [vibe, setVibe] = useState('Chai & Late Night Talks');

  const [quickResult, setQuickResult] = useState<ReturnType<typeof calculateLoveScore> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [quickError, setQuickError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleQuickCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName1.trim() || !quickName2.trim()) {
      setQuickError('Please enter both your name and your partner’s name');
      return;
    }
    setQuickError('');
    setIsCalculating(true);
  };

  const secondaryTools = [
    {
      title: 'Master Love Calculator',
      sub: 'Naam Se Love Match',
      path: '/love-calculator/',
      desc: 'Test sound harmony, letter frequency, and calculate love vibrations with our core Love Calculator.',
      icon: Heart,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      title: 'FLAMES Game Online',
      sub: 'School & College Classic',
      path: '/flames-calculator/',
      desc: 'Play authentic letter-cancellation for Friends, Lovers, Marriage & more.',
      icon: Flame,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      title: 'Friendship & Bestie Meter',
      sub: 'Dosti & Bestie Test',
      path: '/friendship-calculator/',
      desc: 'Check best-friend loyalty, secret-keeping quotient, and mutual support.',
      icon: Users,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      title: 'Love vs. Arranged Marriage',
      sub: 'Shaadi Ki Sambhavna',
      path: '/love-or-arranged-marriage-calculator/',
      desc: 'Balancing modern personal courtship with traditional family blessing using our marriage Love Calculator.',
      icon: Gem,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      title: 'Date of Birth Love Calculator',
      sub: 'Numerology DOB Check',
      path: '/love-calculator-by-date-of-birth/',
      desc: 'Discover Pythagorean Life Path triads and birth elemental synergy.',
      icon: Sparkles,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      title: 'Astrology & Zodiac Hub',
      sub: 'Rashi & Sun Sign Harmony',
      path: '/astrology/',
      desc: 'Explore Western sun signs and Vedic Moon Rashi relationship principles.',
      icon: Compass,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      title: 'Crush Calculator',
      sub: 'Secret Crush Chemistry',
      path: '/crush-calculator/',
      desc: 'Test secret crush compatibility, confession readiness, and conversational spark.',
      icon: Heart,
      color: 'text-pink-600 bg-pink-50 border-pink-200',
    },
    {
      title: 'Name Compatibility Test',
      sub: 'Phonetic Harmony Check',
      path: '/name-compatibility/',
      desc: 'Analyze letter resonance, vowel-consonant balance, and spoken melody between names.',
      icon: Users,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      title: 'Name Numerology Calculator',
      sub: 'Pythagorean & Chaldean',
      path: '/numerology/name-numerology/',
      desc: 'Convert name letters to destiny numbers and calculate numerical couple harmony.',
      icon: Sparkles,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      title: 'Love Percentage on Paper',
      sub: 'Classic Notebook Guide',
      path: '/love-percentage-on-paper/',
      desc: 'Learn how to calculate love percentage on paper with step-by-step addition rules.',
      icon: Sparkles,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      title: 'Kundali Matching',
      sub: '36 Guna Milan Check',
      path: '/kundali-matching/',
      desc: 'Check 36-guna Kundli Milan, dosha matching and marriage compatibility the traditional Vedic way.',
      icon: Gem,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      title: 'Love Horoscope',
      sub: 'Daily Love Reading',
      path: '/love-horoscope/',
      desc: 'Read your daily love horoscope for your zodiac sign, for singles and couples, in English or Hindi.',
      icon: Sparkles,
      color: 'text-pink-600 bg-pink-50 border-pink-200',
    },
    {
      title: 'When Will I Get Married',
      sub: 'Marriage Age Prediction',
      path: '/when-will-i-get-married/',
      desc: 'Find your likely marriage age window from your birth date using Vedic planetary sub-periods.',
      icon: Calendar,
      color: 'text-rose-600 bg-rose-50 border-rose-200',
    },
    {
      title: 'Life Path Calculator',
      sub: 'Numerology Life Path',
      path: '/life-path-calculator/',
      desc: 'Calculate your Life Path number from your birth date and see how two life paths match.',
      icon: Percent,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      title: 'Birth Chart Calculator',
      sub: 'Natal Chart Reading',
      path: '/birth-chart-calculator/',
      desc: 'Draw your full birth chart and read the planetary placements shaping your love life.',
      icon: Compass,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      title: 'Zodiac Signs',
      sub: 'All 12 Sun Signs',
      path: '/zodiac-signs/',
      desc: 'Explore all 12 zodiac signs and check love compatibility between any two signs.',
      icon: Heart,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
  ];

  const faqs = [
    {
      q: 'Is the love calculator accurate?',
      a: 'No. It is not scientifically accurate, and it is built for fun and entertainment only. The score comes from a fixed rule applied to two names, and no rule applied to names can measure feelings, trust or compatibility.',
    },
    {
      q: 'How is the love percentage calculated by name?',
      a: 'The two names are sorted alphabetically and run through a djb2-style hash, then mapped to a score from 54% to 98%. The same two names always give the same score, and swapping the order changes nothing.',
    },
    {
      q: 'Does the order of the names matter?',
      a: 'No. The engine sorts the names before hashing them, so Priya and Rahul give the same score as Rahul and Priya. Some older calculators do change the score when the order changes, because they use a positional method where order matters by design.',
    },
    {
      q: 'Why do different love calculators give different results?',
      a: 'Each site uses a different method, a different range and different score bands. Romeo and Juliet score 55% by TRUE LOVE and 98% by LOVES, so the method decides the number, not the names.',
    },
    {
      q: 'Can a love calculator predict my future relationship?',
      a: 'No. It cannot predict a marriage, a break-up or any future event. It gives a playful number from two names, and the future of a relationship depends on the two people in it.',
    },
    {
      q: 'What does a 100% love score mean?',
      a: 'On this site it cannot happen: the formula tops out at 98%. On sites that show 100%, it means the top of their scale, which is a strong connection in their own bands, not a guarantee of anything in real life.',
    },
    {
      q: 'Can I use the love calculator for a crush, a friend or a spouse?',
      a: 'Yes. You can enter any two names, including a crush, a partner, a spouse or a best friend. The tool works the same way for every kind of bond, and the bond type you pick feeds the result.',
    },
    {
      q: 'Is my data safe on this site?',
      a: 'Yes. The calculation runs in your browser, no names are stored, no cookies are set and no analytics run. The only third-party request is the Google Fonts file that loads the display typeface.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FAQPage',
        'mainEntity': faqs.map((faq) => ({
          '@type': 'Question',
          'name': faq.q,
          'acceptedAnswer': {
            '@type': 'Answer',
            'text': faq.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="w-full overflow-x-hidden">
      <SEOHead
        title="Love Calculator by Name: Free Test and Score | Calculate Love"
        description="Love calculator by name: a free love percentage in seconds, the methods, the score bands and the limits."
        canonicalPath="/"
        schemaJson={schemaJson}
      />

      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 pt-6 pb-12 sm:pt-10 sm:pb-16 max-w-5xl mx-auto text-center">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-72 sm:h-96 bg-rose-200/40 rounded-full blur-3xl -z-10 pointer-events-none" />

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-4 border border-rose-200/80 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
          <span>Free Love, Astrology &amp; Numerology Calculators</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight font-display mb-4 text-balance">
          Love Calculator: Free Love Percentage Test by Name
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-4 sm:mb-5 text-balance">
          A love calculator takes two names and returns a love percentage in seconds. It is the simplest compatibility check on the internet: type your name, type the name of your crush or partner, and a number appears. That number is a game, not a measurement, and this page explains what it means, how it is worked out, and what else on this site can tell you about a match.
        </p>

        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6 sm:mb-8">
          Use the calculator at the top of this page, then follow the{' '}
          <a href="#how-to-use" className="text-rose-600 hover:underline font-semibold">
            3 steps to calculate love
          </a>{' '}
          below to get your score and read what it means.
        </p>

        {/* Action Buttons - 3 horizontal buttons on tablet/desktop, stacked on small mobile */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto">
          <a
            href="/love-calculator/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/love-calculator/');
            }}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 active:scale-[0.99] text-white font-bold text-sm shadow-md shadow-rose-600/15 transition-all flex items-center justify-center gap-2 min-h-[46px]"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>Test Love Calculator</span>
          </a>

          <a
            href="/name-compatibility/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/name-compatibility/');
            }}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-rose-50/50 border border-rose-200 text-rose-700 font-bold text-sm transition-all flex items-center justify-center gap-2 min-h-[46px] shadow-2xs"
          >
            <Users className="w-4 h-4 text-rose-600" />
            <span>Name Compatibility</span>
          </a>

          <a
            href="/flames-calculator/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/flames-calculator/');
            }}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 font-bold text-sm transition-all flex items-center justify-center gap-2 min-h-[46px] shadow-2xs"
          >
            <Flame className="w-4 h-4 text-amber-500" />
            <span>Play FLAMES Online</span>
          </a>
        </div>
      </section>

      {/* Interactive Quick Calculator Hero Card */}
      <section className="px-4 sm:px-6 max-w-5xl mx-auto mb-10 sm:mb-12">
        {isCalculating ? (
          <CalculationLoader
            name1={quickName1}
            name2={quickName2}
            type="love"
            onComplete={() => {
              const res = calculateLoveScore(quickName1, quickName2, 'general', {
                age1,
                age2,
                bondType,
                vibe,
              });
              setQuickResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !quickResult ? (
          <div className="bg-white rounded-3xl border border-rose-200/90 shadow-xl p-4 sm:p-6 md:p-7 pb-5 sm:pb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

            <div className="text-center max-w-xl mx-auto mb-4">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Instant Love Calculator: Check True Compatibility
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Enter two names into our free tool to calculate love percentage &amp; get genuine relationship advice
              </p>
            </div>

            <form onSubmit={handleQuickCalculate} className="space-y-4 sm:space-y-5">
              {/* Row 1: Names & Ages spread across width on desktop (4 columns on lg) */}
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="hpName1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="hpName1"
                      type="text"
                      value={quickName1}
                      onChange={(e) => setQuickName1(e.target.value)}
                      placeholder="e.g. Rahul"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px] box-border"
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hpName2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Partner / Crush Name
                    </label>
                    <input
                      id="hpName2"
                      type="text"
                      value={quickName2}
                      onChange={(e) => setQuickName2(e.target.value)}
                      placeholder="e.g. Pooja"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px] box-border"
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hpAge1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Age (Optional)
                    </label>
                    <input
                      id="hpAge1"
                      type="number"
                      min="13"
                      max="99"
                      value={age1}
                      onChange={(e) => setAge1(e.target.value)}
                      placeholder="e.g. 23"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px] box-border"
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="hpAge2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Partner Age (Optional)
                    </label>
                    <input
                      id="hpAge2"
                      type="number"
                      min="13"
                      max="99"
                      value={age2}
                      onChange={(e) => setAge2(e.target.value)}
                      placeholder="e.g. 24"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px] box-border"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Dynamics & Personalization (Stage & Vibe in 2 columns across width) */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-rose-50/40 border border-rose-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Current Stage */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="hpMobileBondSelect" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Current Bond Stage
                      </label>
                      <span className="text-[10px] text-slate-400 hidden sm:inline">Select stage</span>
                    </div>

                    {/* Mobile Dropdown (space-saving) */}
                    <div className="block sm:hidden">
                      <select
                        id="hpMobileBondSelect"
                        value={bondType}
                        onChange={(e) => setBondType(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:border-rose-500 min-h-[42px]"
                      >
                        <option value="Crush">Crush 🤫</option>
                        <option value="Dating">Dating 💖</option>
                        <option value="Best Friends">Besties 🥰</option>
                        <option value="Planning Marriage">Engaged 💍</option>
                        <option value="Married">Married 🏠</option>
                      </select>
                    </div>

                    {/* Desktop Pills */}
                    <div className="hidden sm:flex flex-wrap gap-1.5">
                      {[
                        { id: 'Crush', label: 'Crush 🤫' },
                        { id: 'Dating', label: 'Dating 💖' },
                        { id: 'Best Friends', label: 'Besties 🥰' },
                        { id: 'Planning Marriage', label: 'Engaged 💍' },
                        { id: 'Married', label: 'Married 🏠' },
                      ].map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBondType(b.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all min-h-[34px] ${
                            bondType === b.id
                              ? 'bg-rose-600 text-white font-bold shadow-xs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Couple Vibe */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="hpMobileVibeSelect" className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                        Favourite Couple Vibe
                      </label>
                      <span className="text-[10px] text-slate-400 hidden sm:inline">Select vibe</span>
                    </div>

                    {/* Mobile Dropdown (space-saving) */}
                    <div className="block sm:hidden">
                      <select
                        id="hpMobileVibeSelect"
                        value={vibe}
                        onChange={(e) => setVibe(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:border-rose-500 min-h-[42px]"
                      >
                        <option value="Chai & Late Night Talks">Chai & Late Night Talks ☕</option>
                        <option value="Spontaneous Long Drives">Spontaneous Long Drives 🚗</option>
                        <option value="Movie & Food Marathons">Food & Movie Marathons 🍕</option>
                        <option value="Chill & Sukoon">Quiet Sukoon & Peace ✨</option>
                      </select>
                    </div>

                    {/* Desktop Segmented Buttons */}
                    <div className="hidden sm:grid grid-cols-2 gap-1.5">
                      {[
                        { id: 'Chai & Late Night Talks', label: 'Chai & Talks ☕', desc: 'Deep talks' },
                        { id: 'Spontaneous Long Drives', label: 'Long Drives 🚗', desc: 'Road trips' },
                        { id: 'Movie & Food Marathons', label: 'Food & Movies 🍕', desc: 'Cozy dates' },
                        { id: 'Chill & Sukoon', label: 'Quiet Sukoon ✨', desc: 'Peace & trust' },
                      ].map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setVibe(v.id)}
                          className={`p-2 rounded-xl text-left border transition-all text-xs ${
                            vibe === v.id
                              ? 'border-rose-500 bg-white text-rose-900 shadow-xs ring-1 ring-rose-300 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="font-semibold block truncate text-[11px]">{v.label}</span>
                          <span className="text-[10px] text-slate-400 block truncate">{v.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {quickError && (
                <p className="text-xs text-rose-600 font-medium text-center">{quickError}</p>
              )}

              {/* Row 3: Action Button at the end of the system with snug spacing */}
              <div className="pt-2 flex flex-col items-center">
                <button
                  type="submit"
                  className="w-full max-w-md py-3.5 px-8 rounded-2xl bg-gradient-to-r from-rose-600 via-pink-600 to-rose-600 hover:from-rose-700 hover:to-pink-700 active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-md shadow-rose-600/20 min-h-[48px]"
                >
                  <span>Calculate Love with Real Love Calculator</span>
                  <Heart className="w-4 h-4 fill-white animate-pulse" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 mt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Deterministic tool to calculate love · Zero data logged · 100% Private</span>
                </div>
              </div>
            </form>
          </div>
        ) : (
          <ResultCard
            result={quickResult}
            onReset={() => {
              setQuickName1('');
              setQuickName2('');
              setAge1('');
              setAge2('');
              setQuickResult(null);
            }}
            onShare={() => {}}
          />
        )}
      </section>

      {/* Popular Tools Grid */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
            Choose Your Match Intent
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
            Popular Relationship &amp; Love Calculator Tools
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Each tool is specifically calibrated to calculate love, check your love match by name, evaluate friendship loyalty, and explore relationship compatibility stages.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {secondaryTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.path}
                href={tool.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(tool.path);
                }}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-rose-300 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${tool.color} border flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-400 group-hover:text-rose-500 transition-colors">
                      {tool.sub}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors mb-1 font-display">
                    {tool.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {tool.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-rose-600 font-semibold">
                  <span>Start Test</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Article Section: What Is a Love Calculator? */}
      <section id="what-is-a-love-calculator" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              What Is a Love Calculator?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              A love calculator is an online tool that turns two names into a compatibility percentage. It asks for your name and the name of the person you are curious about, runs a fixed rule over the letters, and shows a score, usually between 0% and 100%. People use it on a crush, a partner, a spouse or a friend, and the result takes seconds to appear.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The idea is older than the modern web. The first love calculator was created in November 1996 by Thijs Kinkhorst and Matthijs Sypkens Smit, first in JavaScript and later in Perl, and its domain, lovecalculator.com, was registered on 15 February 1998. What began as a small web toy became a habit: people now check a name pair before a first date, on Valentine&apos;s Day, or just for fun with friends.
            </p>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display mt-6 mb-3">
              Love calculator, love meter or love tester: the same tool
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              People search for this tool under different names, and that is all it comes down to: the same idea with different words. A love calculator gives a quick compatibility number, a love meter shows the same number as a gauge or dial, and a love tester frames the same check as putting a crush to the test. Whichever term you use, you land on the same calculation here.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: How to Use the Love Calculator in 3 Steps */}
      <section id="how-to-use" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-3 border border-rose-100">
                Step-by-Step Guide
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
                How to Use the Love Calculator in 3 Steps
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                The tool on this page needs no sign-up and no download. It works on a phone, a tablet or a computer, and it gives the result at once.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0">
                    01
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">Enter your name</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Type your first name in the first box. A full name works too, and the result changes with the exact spelling you type.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0">
                    02
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">Enter the other person&apos;s name</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Type the name of your crush, partner, spouse or friend in the second box. You can also add the two ages, pick a bond type such as crush, dating, friends, engaged or married, and choose a vibe such as chai and late night talks.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-xs shrink-0">
                    03
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900">Tap Calculate and read the result</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      The score appears with a short reading and four breakdown bars for communication, emotional harmony, passion and longevity. You can share the result card or download it as a free love certificate.
                    </p>
                  </div>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                That is the whole process. The rest of this page explains what the number means and where it comes from.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/love-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator/');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center gap-2 min-h-[40px]"
                >
                  <span>Try the Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="/love-percentage-on-paper/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-percentage-on-paper/');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs inline-flex items-center gap-2 min-h-[40px]"
                >
                  <span>Read the Paper Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div>
              <img
                src={homeHowToImage}
                alt="How to calculate love percentage in three steps with CalculateLove"
                className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
                loading="lazy"
              />
              <p className="text-center text-[11px] text-slate-500 mt-2 font-medium italic">
                Three steps: names, details, and your love score
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Section: How This Love Calculator Works */}
      <section id="how-it-works" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              How This Love Calculator Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Love calculator scores on this site come from a seeded hash, not from a random draw. The engine sorts the two names alphabetically, so the order you type them in makes no difference, then runs them through a djb2-style hash. The hash is turned into a score with a simple formula: 54 plus the hash remainder out of 45. That is why every score lands between 54% and 98%.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Running the engine on the two names alone gives Aarav and Diya 81% and Rahul and Priya 68%, and swapping the order of the names changes nothing. Even the same name twice gets a score: Rahul and Rahul gives 91%. The tool scores any two names you type, which is the first sign that the number is a game and not a reading of two real people.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The extra inputs change the result in two different ways. The bond type and the vibe feed the hash as a salt, so picking a different bond or vibe gives a different score for the same two names. The two ages do not enter the hash at all, but ages within 3 years of each other add up to 2 points, capped at 98%, and the small bonus is decided by age alone.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The result card also shows four progress bars, the core pillars of the reading: communication, emotional harmony, passion and longevity. They are not four separate measurements. All four are derived from the same hash, so they move together with the main score. Treat them as a fuller picture of one number, not as four independent readings.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The new features on this page are the four breakdown bars and the free love certificate card.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: What Your Love Percentage Means */}
      <section id="what-your-score-means" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={homeLoveMeterImage}
                alt="Love meter showing a love score on the CalculateLove love tester"
                className="w-full h-auto rounded-2xl border border-slate-200 shadow-sm"
                loading="lazy"
              />
              <p className="text-center text-[11px] text-slate-500 mt-2 font-medium italic">
                Your love percentage, with the score bands explained below
              </p>
            </div>

            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-3 border border-rose-100">
                Love Meter &amp; Tester
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
                What Your Love Percentage Means
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                The score is a band, not a grade. Each band describes a flavour of connection, and no band is a verdict on a real relationship.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto my-6">
            <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Love score bands and what each one means</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Love score</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it means</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What to do with it</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">90-100%</td>
                  <td className="px-4 py-2 text-slate-700">Soulmates in the making: a strong, easy bond</td>
                  <td className="px-4 py-2 text-slate-700">Enjoy it, and keep showing up for each other</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">70-89%</td>
                  <td className="px-4 py-2 text-slate-700">A strong and promising bond with real chemistry</td>
                  <td className="px-4 py-2 text-slate-700">Keep talking openly and the bond grows</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">50-69%</td>
                  <td className="px-4 py-2 text-slate-700">Room to grow: attraction with rough edges</td>
                  <td className="px-4 py-2 text-slate-700">Put effort into communication and patience</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Below 50%</td>
                  <td className="px-4 py-2 text-slate-700">A learning experience, not a failure</td>
                  <td className="px-4 py-2 text-slate-700">Treat it as a nudge to talk, not a reason to quit</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The calculator on this page never shows a score below 54%, because its formula starts at 54. Other sites use different ranges: some show 0% to 100%, some stop at 99%. A score of 54% here is the lowest this tool can give, which is worth knowing before you read too much into a low number.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              There is no standard set of score bands. Astroyogi splits the scale at 90-100, 70-89, 50-69 and below 50, while Vedaz splits it at 0-20, 21-40, 41-60, 61-80, 81-99 and 100. Two sites can call the same number by different names, which is another reason to treat the band as a rough label rather than a diagnosis. Decoding your love percentage and the grid stats means reading the band and the breakdown bars together, not taking one number alone.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: The Methods Behind Love Calculators */}
      <section id="methods" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              The Methods Behind Love Calculators
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Most name tools use one of four methods. They all turn letters into a number, but the rule they use decides the score, so the method matters more than the names.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The four methods name tools use to turn letters into a score</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Method</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">How it works</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Score range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">LOVES counting</td>
                    <td className="px-4 py-2 text-slate-700">Count the letters L, O, V, E and S in both names, then add neighbouring digits until two remain</td>
                    <td className="px-4 py-2 text-slate-700">0-99%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">TRUE LOVE counting</td>
                    <td className="px-4 py-2 text-slate-700">Count TRUE for the first digit and LOVE for the second, then put the two digits side by side</td>
                    <td className="px-4 py-2 text-slate-700">0-99%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Sum and modulus</td>
                    <td className="px-4 py-2 text-slate-700">Turn each letter into a number (a=1 to z=26), add them up, and use modulo to fit 0-100</td>
                    <td className="px-4 py-2 text-slate-700">0-100%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Seeded hash</td>
                    <td className="px-4 py-2 text-slate-700">Turn the two names into a seed number and feed it to a fixed formula, so the same names always give the same score</td>
                    <td className="px-4 py-2 text-slate-700">Depends on the formula</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The LOVES method is the one most people learn on paper. Aarav and Diya give 33% by LOVES: the counts are 0, 0, 1, 0, 0, which reduce to 0, 1, 1, 0, then 1, 2, 1, then 3, 3. The TRUE LOVE method works differently: Arjun and Meera give 52%, because the TRUE count is 5 and the LOVE count is 2, and the two digits sit side by side.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Numerology adds another layer. In Pythagorean numerology each letter maps to a number: A, J and S are 1; B, K and T are 2; C, L and U are 3; D, M and V are 4; E, N and W are 5; F, O and X are 6; G, P and Y are 7; H, Q and Z are 8; I and R are 9. Rahul adds to 24 and reduces to 6, while Priya adds to 33, a master number in this system.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              One detail changes hand results. When two neighbouring numbers add to 10 or more, one convention adds the digits, so 12 becomes 3, and another writes both digits, so 12 stays 12. The two conventions give different answers from the same names, which is why two people doing the same sum on paper can disagree.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              This site uses the seeded hash, not LOVES or TRUE LOVE. Those two are hand methods that other sites use, and they are explained here so you can do them on paper, not because this tool runs them.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Why Different Calculators Give Different Scores */}
      <section id="why-scores-differ" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Why Different Calculators Give Different Scores
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The same names can score 55% on one site and 98% on another, and both sites are following their own rules correctly. Romeo and Juliet score 55% by TRUE LOVE but 98% by LOVES: the TRUE count is 5 and the LOVE count is 5, while the LOVES rows run 1, 2, 0, 2, 0, then 3, 2, 2, 2, then 5, 4, 4, then 9, 8. Same names, different method, different score.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Each site picks its own method, its own range and its own bands. One site maps its hash to 54-98%, another to 0-100%, and a third adds birth dates or zodiac signs to the mix. The scores cannot be compared across sites, because they are not measuring the same thing. They are not measuring anything about the people at all: they are different arithmetic applied to the same letters.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The LOVES game itself has a quirk worth knowing. Iain Johnston showed in 2016 that it does not always finish: no pairs of top-50 UK first names loop forever, but adding middle names can make the reduction loop without end. A hand method that sometimes never ends is a reminder that these are parlour games with rules, not instruments.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Is a Love Calculator Accurate? */}
      <section id="is-it-accurate" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Is a Love Calculator Accurate?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              No love calculator is accurate in the scientific sense, because there is no validated measure of love for it to be accurate against. The tools are entertainment software that turns names into a number, and every honest one says so. The number can still be fun, and it can start a conversation, but it cannot tell you whether a relationship will last.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Calculator.net publishes its own examples, and they show the point better than any warning. Its tool gives Joe Biden and Jill Tracy Jacobs 96%, Donald Trump and Melanija Knavs 12%, George W. Bush and Monica Lewinsky 4%, Bill Clinton and Monica Lewinsky 90%, Dog and Duck 22%, and Dog and Dog 96%.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Example scores published by calculator.net</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Names</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Score on calculator.net</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Joe Biden and Jill Tracy Jacobs</td>
                    <td className="px-4 py-2 text-slate-700">96%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Donald Trump and Melanija Knavs</td>
                    <td className="px-4 py-2 text-slate-700">12%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">George W. Bush and Monica Lewinsky</td>
                    <td className="px-4 py-2 text-slate-700">4%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Bill Clinton and Monica Lewinsky</td>
                    <td className="px-4 py-2 text-slate-700">90%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Dog and Duck</td>
                    <td className="px-4 py-2 text-slate-700">22%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Dog and Dog</td>
                    <td className="px-4 py-2 text-slate-700">96%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              A tool that gives two dogs 96% is not reading hearts. It is running letters through a formula, and the formula does not know or care what the names belong to. That is the honest way to read any score, including the one on this page.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Beware the accuracy claims. A site that calls its score 100% accurate, or 99.9% accurate, is not telling the truth, because no test exists that could check such a claim. Real love has no ruler, so no calculator can be graded against one. If a score makes you happy, enjoy it; if it worries you, ignore it and trust what you know about the person instead.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: What Actually Predicts a Lasting Relationship */}
      <section id="what-predicts-love" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              What Actually Predicts a Lasting Relationship
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              A name tool cannot tell you whether a relationship will last, but decades of research can point at what does matter. The strongest findings are about how couples treat each other day to day, not about how their names line up.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              John Gottman and Robert Levenson followed couples for years and found four behaviours, the Four Horsemen, that predicted which couples were still married 14 years later: criticism, contempt, defensiveness and stonewalling. Contempt, the habit of treating a partner as beneath you, was the strongest warning sign of the four.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Stable couples also keep about five positive interactions for every negative one during conflict, while couples heading for divorce drop near 1:1. The ratio is a habit, not a gift: couples who repair quickly after a fight, who turn toward each other in small moments, and who stay curious about each other keep the balance high.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The famous 90% figure needs a caveat. Gottman&apos;s early work is often quoted as predicting divorce with over 90% accuracy, but independent researchers argue the original predictions were fitted to the same sample rather than tested on new couples. The behaviours matter; the headline number should be read with care.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Similarity is weaker than people expect. Joel and colleagues showed in 2017 that a machine-learning model fed more than 100 self-reported traits predicted exactly 0% of speed-dating compatibility. Van Scheppingen and colleagues found in 2019, in a longitudinal sample of 4,464 romantic couples, that personality similarity explained only a small share of relationship well-being.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Dyrenforth and colleagues found in 2010, across nationally representative samples from Australia, the UK and Germany, that couple similarity explained less than 0.5% of the variance in relationship satisfaction. Eastwick and colleagues found in 2025, across 43 countries and 10,358 people, that matching a partner to stated ideals explained only 2-4% of relationship quality.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Definitions of love differ across cultures and countries, which is one reason no single test can define it. Love is generally described as a strong affection for another person, whether maternal, romantic or based on admiration, and it is sometimes extended to objects, causes or food.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Approaching love through a number gets the order backwards. Start with how two people treat each other, and use the score only as a reason to talk.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The psychology of the spark is a mix of biology and habit. We are drawn to people like us, because similarity feels safe, and also to people unlike us, because difference feels exciting.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The pattern is consistent: liking the same things helps a little, but how you handle conflict, how you repair after a row, and whether you stay kind under stress matter far more. No calculator measures any of that, which is why the score is a starting point for a conversation rather than a verdict.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Love Compatibility by Zodiac Sign */}
      <section id="zodiac-compatibility" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Love Compatibility by Zodiac Sign
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Zodiac compatibility sorts the twelve signs into four elements, and each element pairs naturally with two others. Fire signs are Aries, Leo and Sagittarius; Earth signs are Taurus, Virgo and Capricorn; Air signs are Gemini, Libra and Aquarius; Water signs are Cancer, Scorpio and Pisces.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The four zodiac elements, their signs and natural pairings</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Pairs naturally with</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Style</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Aries, Leo, Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Fire and Air</td>
                    <td className="px-4 py-2 text-slate-700">Passionate, energetic, adventurous</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Taurus, Virgo, Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Earth and Water</td>
                    <td className="px-4 py-2 text-slate-700">Practical, dependable, loyal</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Air</td>
                    <td className="px-4 py-2 text-slate-700">Gemini, Libra, Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Air and Fire</td>
                    <td className="px-4 py-2 text-slate-700">Intellectual, communicative, social</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Water</td>
                    <td className="px-4 py-2 text-slate-700">Cancer, Scorpio, Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Water and Earth</td>
                    <td className="px-4 py-2 text-slate-700">Emotional, intuitive, caring</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              A calculator by zodiac sign adds the Sun signs to the name result, which gives a second angle on the same pair. It still does not measure a real relationship: the signs are a shared language for talking about personality, not a test of it. For a full sign-by-sign breakdown, see the{' '}
              <a
                href="/love-compatibility-by-zodiac-sign/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-compatibility-by-zodiac-sign/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                zodiac sign compatibility
              </a>{' '}
              guide, which covers every pairing in detail.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Sun sign matching has a limit worth knowing. The Sun sign is fixed by the date alone on about 29 days out of 30, but the Moon sign is open on 44% of dates without a birth time, and the rising sign always needs a time and a place. A date-only check can place the Sun sign with confidence, but it cannot place the Moon or rising sign, so treat any reading that claims all three from a date alone with doubt.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Kundli Milan vs the Love Calculator */}
      <section id="kundli-milan-vs-love-calculator" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-2">
              Tradition &amp; Modern Science
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Kundli Milan vs the Love Calculator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Kundli Milan and a name calculator answer different questions. Kundli Milan compares two birth charts before marriage, using the Moon&apos;s position at birth, the Janma Rashi (Moon sign) and the Nakshatra (birth star). A name calculator compares two names through a fixed rule. One is an astrological reading, the other is a game, and they are not interchangeable.
            </p>

            <div className="overflow-x-auto my-6">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Kundli Milan compared with the name calculator</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold"> </th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Kundli Milan</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Love calculator</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">What it needs</td>
                    <td className="px-4 py-2 text-slate-700">Date, exact time and place of birth for both people</td>
                    <td className="px-4 py-2 text-slate-700">Two names, optionally ages, bond type and vibe</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">What it measures</td>
                    <td className="px-4 py-2 text-slate-700">Guna Milan, the 36-point Ashtakoota system</td>
                    <td className="px-4 py-2 text-slate-700">A hash of the two names</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Score range</td>
                    <td className="px-4 py-2 text-slate-700">0-36 gunas</td>
                    <td className="px-4 py-2 text-slate-700">54-98% on this site</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Best for</td>
                    <td className="px-4 py-2 text-slate-700">Marriage matching in the Vedic tradition</td>
                    <td className="px-4 py-2 text-slate-700">Fun, curiosity and conversation</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">What it cannot do</td>
                    <td className="px-4 py-2 text-slate-700">Give a final answer on a marriage</td>
                    <td className="px-4 py-2 text-slate-700">Measure real love or predict a future</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Guna Milan scores eight kootas out of 36: Varna 1, Vashya 2, Tara 3, Yoni 4, Graha Maitri 5, Gana 6, Bhakoot 7 and Nadi 8. Traditionally, below 18 is not advised, 18 to 24 is average and acceptable, 25 to 32 is good, and 33 to 36 is excellent. The system is old, but the tidy 36-point scoresheet is traced to the muhurta tradition, with the best-dated text the Muhurta Chintamani of 1601.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Guna Milan is a first screen, not a final answer. It uses only the Moon, not the full birth chart, the 7th house or dasha periods, so two charts can share a high guna score and still differ widely in a full reading. Families who take it seriously follow it with a full chart reading, not with a single number.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              A calculator by name and date of birth sits between the two. It takes the birth dates as well as the names, which lets it add a life path number or a Sun sign to the name result. For a fuller look at what birth dates can and cannot tell you, see the guide to{' '}
              <a
                href="/blog/love-compatibility-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog/love-compatibility-by-date-of-birth/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                compatibility by birth date
              </a>
              .
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              Indian names deserve a note of their own. In most families a name is chosen through Jyotish, Vedic astrology, with attention to the child&apos;s nakshatra at birth, their rashi, and the vibrational weight of each syllable. A Western alphabet chart misses that entirely, which is why a name tool built for Indian names should say which system it uses instead of pretending all names work the same way.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="/kundali-matching/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali-matching/');
                }}
                className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 min-h-[38px] border border-rose-200"
              >
                <Gem className="w-3.5 h-3.5 text-rose-600" />
                <span>Kundli Matching (36 Guna)</span>
              </a>

              <a
                href="/name-compatibility/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/name-compatibility/');
                }}
                className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 min-h-[38px] border border-rose-200"
              >
                <Users className="w-3.5 h-3.5 text-rose-600" />
                <span>Name Compatibility Test</span>
              </a>

              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 min-h-[38px]"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-600" />
                <span>Life Path Birth Date Test</span>
              </a>

              <a
                href="/love-or-arranged-marriage-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-or-arranged-marriage-calculator/');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 min-h-[38px]"
              >
                <Gem className="w-3.5 h-3.5 text-purple-600" />
                <span>Marriage Preference Check</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Article Section: The Five Love Languages and the 36 Questions */}
      <section id="love-languages-and-36-questions" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-2">
            Conversation, Not Calculation
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-3">
            The Five Love Languages and the 36 Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 max-w-3xl">
            A percentage tells you nothing about how two people actually show love. Two tools on this site go further: the love language test and the 36 questions. Both are about conversation, not calculation.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            <div className="p-5 rounded-2xl bg-purple-50/40 border border-purple-100 flex flex-col justify-between">
              <div>
                <img
                  src={homeFiveLanguagesImage}
                  alt="Five love languages: words of affirmation, quality time, receiving gifts, acts of service and physical touch"
                  className="w-full h-auto rounded-2xl border border-purple-100 shadow-2xs mb-4"
                  loading="lazy"
                />
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2">The five love languages</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Gary Chapman set out the five love languages in his 1992 book The Five Love Languages: words of affirmation, quality time, receiving gifts, acts of service and physical touch. The idea is simple: people tend to give love in the way they prefer to receive it, and couples struggle when they speak different languages without knowing it.
                </p>
                <ul className="space-y-2 mb-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-relaxed"><strong>Words of affirmation:</strong> spoken or written appreciation, compliments and encouragement.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-relaxed"><strong>Quality time:</strong> undivided attention, a walk without phones, a proper conversation over dinner.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-relaxed"><strong>Receiving gifts:</strong> visible tokens of thought, where the meaning matters far more than the price.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-relaxed"><strong>Acts of service:</strong> practical help, such as cooking dinner or taking a dreaded job off a partner&apos;s plate without being asked.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-600 leading-relaxed"><strong>Physical touch:</strong> everyday affection, from holding hands to a hug at the door.</span>
                  </li>
                </ul>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The idea is popular, but it is not proven science. Empirical evidence does not strongly support its core claims, and a 2024 review in Current Directions in Psychological Science examined whether each person has one preferred language, whether there are exactly five, and whether matching languages raises satisfaction. Treat the five languages as a useful vocabulary for talking about needs, not as a diagnosis.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href="/love-language-test/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-language-test/');
                  }}
                  className="px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-xs flex items-center gap-1.5 min-h-[38px] border border-purple-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-purple-600" />
                  <span>Love Language Test</span>
                </a>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/40 border border-rose-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 mb-2">The 36 questions</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  The 36 questions work differently. They come from a 1997 study by Arthur Aron and colleagues at Stony Brook University, published in Personality and Social Psychology Bulletin, volume 23, issue 4, pages 363-377. Pairs of strangers took turns answering three sets of increasingly personal questions over about 45 minutes, then spent four minutes in silent eye contact, and afterwards they reported feeling noticeably closer than pairs who spent the same time on small talk.
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  The questions went viral through Mandy Len Catron&apos;s January 2015 New York Times Modern Love essay, To Fall in Love With Anyone, Do This. The headline promised love, but the study measures closeness, not love: its own scale was felt closeness, and one pair in the study reportedly got married, a footnote the authors included with some ruefulness. The questions are a good date-night exercise precisely because they build closeness through gradual, mutual self-disclosure, and that is what they should be used for.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href="/crush-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/crush-calculator/');
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center gap-1.5 min-h-[38px] border border-rose-200"
                >
                  <Heart className="w-3.5 h-3.5 text-rose-600" />
                  <span>Crush Calculator</span>
                </a>
                <a
                  href="/flames-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/flames-calculator/');
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 min-h-[38px]"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-500" />
                  <span>Play FLAMES</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Section: More Tools on This Site */}
      <section id="more-tools" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              More Tools on This Site
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              This site holds more than one way to check a match. Each tool looks at the same question from a different angle, and none of them pretends to measure real love.
            </p>

            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>FLAMES calculator:</strong> the classic school game. Write both names, strike out the letters they share, count what is left, then count round F, L, A, M, E, S until one letter remains: Friends, Love, Affection, Marriage, Enemies or Siblings.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Crush calculator:</strong> built for one-sided feelings, so the crush&apos;s name counts twice and the result comes with a six-sign quiz.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Name compatibility:</strong> a two-name check with a Pythagorean and Chaldean toggle, for couples who want the numerology angle.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Friendship calculator:</strong> ages and the meeting place feed the score, with bands from Steadfast Companions to Unbreakable Besties.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Love by date of birth:</strong> a life path and Sun sign reading from two birth dates.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Love language test:</strong> a short quiz that finds your leading love language.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Numerology calculator:</strong> Chaldean and Pythagorean charts from a name or a birth date, with a fortune number.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-600 leading-relaxed"><strong>Birth chart calculator:</strong> a Vedic chart from a birth date, time and place, with planets, houses and dasha periods.</span>
              </li>
            </ul>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              FLAMES deserves a closer look, because it is the oldest game on this list. It is a paper-and-pencil game popular among school-aged children, and the S is read as Siblings in the classic game and Soulmates in some modern versions. The answer depends only on the count of letters left after striking the shared ones, so two pairs of names with the same count always get the same word, and the answer repeats every 60 counts.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold mb-6 max-w-xl">
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">F = Friends (Dosti)</div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">L = Lovers (Pyaar)</div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">A = Affection (Care)</div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">M = Marriage (Shaadi)</div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">E = Enemies (Nok-Jhok)</div>
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">S = Siblings (Raksha)</div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              The{' '}
              <a
                href="/name-compatibility/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/name-compatibility/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                name compatibility
              </a>{' '}
              tool is the natural next step after this page: it takes the same two names and reads them through numerology instead of a hash, so you can compare the two answers side by side and see how much the method matters.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="/flames-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/flames-calculator/');
                }}
                className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs inline-flex items-center gap-2 min-h-[40px]"
              >
                <Flame className="w-3.5 h-3.5 fill-white" />
                <span>Play FLAMES Game Now</span>
              </a>
              <a
                href="/name-compatibility/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/name-compatibility/');
                }}
                className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs inline-flex items-center gap-2 min-h-[40px]"
              >
                <span>Check Name Compatibility</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Showcase: Official Love Compatibility Certificate Card */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="rounded-3xl overflow-hidden border border-rose-200/90 bg-gradient-to-br from-rose-50/50 via-white to-pink-50/40 shadow-xl p-6 sm:p-8 md:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Certificate Image Frame */}
            <div className="lg:col-span-5 relative group">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-amber-200/80 bg-slate-950">
                <img
                  src={loveCertificateImage}
                  alt="Official Love Compatibility Certificate Card generated by CalculateLove"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-amber-500/90 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1.5 backdrop-blur-xs">
                  <Award className="w-3.5 h-3.5" />
                  <span>HD Certificate</span>
                </div>
              </div>
              <p className="text-center text-[11px] text-slate-500 mt-2 font-medium italic">
                Sample preview of your customized Love Compatibility Certificate
              </p>
            </div>

            {/* Content */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/80 text-rose-800 text-xs font-bold border border-rose-200">
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Free WhatsApp Status &amp; Instagram Story Card</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tracking-tight text-balance">
                Get Your Official Love Compatibility Certificate Card (Free Download)
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                When you use the tool on this page, the result card can be shared straight to WhatsApp or downloaded as a free love certificate card. It carries both names, the overall percentage and the four breakdown bars, and it is made for WhatsApp status and Instagram stories, so sharing takes one tap.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-rose-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-semibold">Both Names and Your Score</strong>
                    <span className="text-slate-500 text-[11px]">Both partners&apos; names, the overall percentage and the four breakdown bars on one card.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-rose-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-semibold">1080×1350 High Resolution</strong>
                    <span className="text-slate-500 text-[11px]">Sharp enough for WhatsApp Status and Instagram Stories, with no watermark.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-rose-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-semibold">4-Pillar Score Breakdown</strong>
                    <span className="text-slate-500 text-[11px]">Communication, emotional harmony, passion and longevity, shown as four bars from the same score.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/80 border border-rose-100 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <strong className="text-slate-900 block font-semibold">100% Free, No Sign-Up</strong>
                    <span className="text-slate-500 text-[11px]">No account, no payment and no watermark: the card is free to download and share.</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md shadow-rose-600/20 min-h-[44px]"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Calculate Love &amp; Get Certificate Now</span>
                </button>

                <a
                  href="/love-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator/');
                  }}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-bold text-xs sm:text-sm inline-flex items-center gap-2 min-h-[44px]"
                >
                  <span>Explore the Full Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Section: Why Use This Love Calculator, and Why India Loves It */}
      <section id="why-use-it" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-white via-rose-50/20 to-white border border-rose-200/80 shadow-md">
          <div className="max-w-3xl">
            <span className="text-[11px] font-bold text-rose-600 uppercase tracking-wider block mb-2">
              Why Calculate Love
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Why Use This Love Calculator, and Why India Loves It
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
              The tool is free, with no sign-up and no hidden charges. It gives an instant result on any device, and the result card can be shared straight to WhatsApp or downloaded as a free love certificate card. There is nothing to install and nothing to pay for, which is the whole point of a five-second game. The top benefits are simple: free, instant, private and shareable.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs text-center">
                <span className="block text-xs sm:text-sm font-bold text-rose-600 mb-1">Free</span>
                <span className="block text-[11px] text-slate-500 leading-relaxed">No sign-up and no hidden charges.</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs text-center">
                <span className="block text-xs sm:text-sm font-bold text-rose-600 mb-1">Instant</span>
                <span className="block text-[11px] text-slate-500 leading-relaxed">A result in seconds, on any device.</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs text-center">
                <span className="block text-xs sm:text-sm font-bold text-rose-600 mb-1">Private</span>
                <span className="block text-[11px] text-slate-500 leading-relaxed">No account, no history, nothing stored.</span>
              </div>
              <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-2xs text-center">
                <span className="block text-xs sm:text-sm font-bold text-rose-600 mb-1">Shareable</span>
                <span className="block text-[11px] text-slate-500 leading-relaxed">One tap to WhatsApp or Instagram.</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Love calculators are popular in India across arranged and love marriages alike, and they are used by college students, working professionals and couples in cities from Delhi NCR and Mumbai to Jaipur. They are a popular icebreaker on WhatsApp groups and college campuses across India. India is full of different cultures, languages and love stories, and people here are curious about relationships whether the marriage was arranged by families or chosen by the couple. The tool fits both worlds: it is quick enough for a student checking a crush and gentle enough for a couple celebrating an anniversary.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The site is built for Indian users in small ways too. The result card speaks in Hinglish, with a tagline and a tip in the mix of Hindi and English that friends actually use with each other. The love horoscope is available in English and Hindi, and the kundali tools follow the Vedic tradition that families here already trust.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Love calculator trends today run on sharing, and shareability is built in: the result card is made for WhatsApp status and Instagram stories, so the social media flex takes one tap.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Real Calculators vs Fake Clickbait Meters */}
      <section id="real-vs-fake" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-slate-900 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl relative">
            <span className="inline-block px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-bold mb-3 border border-rose-500/30">
              Real vs Infatuation
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-display mb-4 text-balance">
              Real Calculators vs Fake Clickbait Meters
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              Not every love meter on the internet is honest. Some promise a 100% accurate result, some claim to read your future, and some ask for a phone number or a payment before they show a score. A real calculator does none of those things.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
                <h3 className="font-bold text-xs text-white mb-1">Says It Is for Fun</h3>
                <p className="text-[11px] text-slate-400">A real calculator says plainly that the result is for fun, and never claims to predict a marriage or a break-up.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Sparkles className="w-5 h-5 text-amber-400 mb-2" />
                <h3 className="font-bold text-xs text-white mb-1">Shows the Method</h3>
                <p className="text-[11px] text-slate-400">The method is written on the page, and the range is stated as 54% to 98%.</p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <Lock className="w-5 h-5 text-rose-400 mb-2" />
                <h3 className="font-bold text-xs text-white mb-1">No Sign-Up Wall</h3>
                <p className="text-[11px] text-slate-400">The score appears at once, with no phone number, payment or account asked first.</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              A real calculator says plainly that the result is for fun. It shows the score at once, it explains the method in a sentence or two, and it never asks for personal details beyond the two names. It does not claim to predict a marriage, a break-up or a future, and it does not hide the result behind a sign-up wall.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              A fake meter does the opposite. It leads with a big accuracy claim, it hides the method, and it uses the result to push a paid reading, a lucky charm or a subscription. The accuracy claim is the clearest tell: since no test exists that could check a love score, a 100% accurate claim cannot be true, and a site making it is selling something other than honesty.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              This site keeps the honest side of that line. The method is written on this page, the range is stated as 54% to 98%, and the result card can be downloaded free as a love certificate. If a score ever feels wrong, the page itself tells you why: the number comes from letters, not from the two people behind them.
            </p>
          </div>
        </div>
      </section>

      {/* Article Section: Is Your Score Private? */}
      <section id="privacy" className="px-4 sm:px-6 max-w-6xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-2">
              Your Privacy
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-4">
              Is Your Score Private?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              Your names never leave your device. The whole calculation runs in the browser, nothing is sent to a server, and no result is stored anywhere. There is no account, no sign-up and no history of past checks.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
              The site runs no analytics, sets no cookies and stores nothing in localStorage. That was checked against the site&apos;s own code: there are no tracking scripts, no advertising scripts and no network calls from the pages. The contact form is a mailto link, so even a message goes straight to an email address rather than through a server.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              One third-party request does exist, and the site&apos;s privacy policy states it plainly. The pages load display fonts from Google Fonts, so a browser requesting a font file may share its IP address and browser details with Google. The site itself receives nothing from that request, and it promises to update its policy first if cookies, analytics or ads are ever added.
            </p>
          </div>
        </div>
      </section>

      {/* High Volume FAQ Accordion Section */}
      <section className="px-4 sm:px-6 max-w-4xl mx-auto mb-16 sm:mb-20">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
            Common Inquiries
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Clear answers about the tool, how it works, and your privacy.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden transition-all shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-slate-900 hover:text-rose-600 transition-colors min-h-[48px]"
                >
                  <span className="leading-snug">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'transform rotate-180 text-rose-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 mt-1">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Article Section: Conclusion */}
      <section id="conclusion" className="px-4 sm:px-6 max-w-4xl mx-auto mb-16 sm:mb-20">
        <div className="p-6 sm:p-8 rounded-3xl bg-rose-50/50 border border-rose-100 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display mb-3">
            Conclusion
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            A love calculator is a small, honest pleasure: two names in, one number out, and a reason to talk about the relationship behind the names. This page gives you that number in seconds, explains the rule behind it, shows you what the score bands mean, and points you at the tools that go further, from FLAMES and kundali matching to the five love languages and the 36 questions.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Use the score the way it was built to be used. Share it with the person it names, laugh at it together, and then put the phone down and have the conversation that actually matters. The number is a starting point, not a verdict, and the relationship is built in the hours after the calculation, not in the percentage itself.
          </p>
        </div>
      </section>

      {/* Latest Blog Guides */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Latest Relationship Guides
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Read editorial breakdowns on how our Love Calculator works, dating advice, and compatibility.
            </p>
          </div>
          <a
            href="/blog/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog/');
            }}
            className="text-xs font-semibold text-rose-600 hover:underline"
          >
            View all guides →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}/`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}/`);
              }}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 hover:shadow-sm transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-2">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-rose-600 transition-colors mb-2 line-clamp-2 leading-snug font-display">
                  {post.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {post.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-rose-600 font-semibold">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Popular Love & Compatibility Testing Guides */}
      <section className="px-4 sm:px-6 max-w-6xl mx-auto mb-16">
        <div className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm">
          <div className="max-w-3xl mb-6">
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-2">
              Popular Compatibility Guides &amp; Methods
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 font-display mb-3">
              Specialized Tools to Calculate Love, Crush Chemistry &amp; Paper Games
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              From secret crush meters and phonetic name compatibility tests to ancient Pythagorean name numerology and nostalgic school notebook love tests on paper, Calculate Love provides dedicated tools to calculate love for every relationship stage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/name-compatibility/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/name-compatibility/');
              }}
              className="p-4 rounded-2xl bg-rose-50/40 border border-rose-100 hover:border-rose-200 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-rose-600 block mb-1">
                  Name Compatibility Test
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Test couple name matching, phonetic sound vibrations, and vowel harmony between two names.
                </p>
              </div>
              <span className="text-xs text-rose-600 font-semibold mt-3 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Check Name Match →
              </span>
            </a>

            <a
              href="/crush-calculator/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/crush-calculator/');
              }}
              className="p-4 rounded-2xl bg-pink-50/40 border border-pink-100 hover:border-pink-200 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-pink-600 block mb-1">
                  Crush Calculator &amp; Finder
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Secret crush detector test evaluating mutual eye contact vibes and confession readiness.
                </p>
              </div>
              <span className="text-xs text-pink-600 font-semibold mt-3 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Calculate Crush Score →
              </span>
            </a>

            <a
              href="/numerology/name-numerology/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/numerology/name-numerology/');
              }}
              className="p-4 rounded-2xl bg-purple-50/40 border border-purple-100 hover:border-purple-200 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-purple-600 block mb-1">
                  Name Numerology Calculator
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Pythagorean &amp; Chaldean name number calculation for couple destiny number compatibility.
                </p>
              </div>
              <span className="text-xs text-purple-600 font-semibold mt-3 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Calculate Name Numbers →
              </span>
            </a>

            <a
              href="/love-percentage-on-paper/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/love-percentage-on-paper/');
              }}
              className="p-4 rounded-2xl bg-amber-50/40 border border-amber-100 hover:border-amber-200 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-bold text-amber-700 block mb-1">
                  Love Percentage on Paper
                </span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Classic school notebook pen-and-paper guide with letter cancellation and pairwise addition rules.
                </p>
              </div>
              <span className="text-xs text-amber-700 font-semibold mt-3 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                Read Paper Guide →
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
