import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { calculateFlames } from '../lib/calculatorEngine';
import { FlamesResult } from '../types';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import { CalculateLoveLogo } from '../components/CalculateLoveLogo';
import { CalculationLoader } from '../components/CalculationLoader';
import {
  Flame,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Copy,
  Check,
  Download,
  Lightbulb,
  Heart,
  CheckCircle2,
  Smile,
  Users,
  Gem,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import flamesImage from '../assets/images/flames_notebook_game_1790774216847.webp';
import flamesWorkedExampleImage from '../assets/images/flames-calculator-how-to-calculate.webp';
import flamesTwinFlameImage from '../assets/images/flames-calculator-twin-flame-vs-flames.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const FlamesPage: React.FC<Props> = ({ onNavigate }) => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [age1, setAge1] = useState('');
  const [age2, setAge2] = useState('');

  const [result, setResult] = useState<FlamesResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  const websiteUrl = 'https://calculatelove.online';
  const dobToolPath = '/love-calculator-by-date-of-birth/';

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) {
      setError('Please provide names for both individuals.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setName1('');
    setName2('');
    setAge1('');
    setAge2('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const getFlamesCardOptions = () => {
    if (!result) throw new Error('No result');
    return {
      type: 'flames' as const,
      names: { person1: result.person1, person2: result.person2 },
      letter: result.resultLetter,
      outcome: result.resultWord,
      tagline: result.hinglishTagline,
      suggestion: result.hinglishSuggestion,
      tip: result.hinglishTip,
      details: `${result.resultWord} · ${result.remainingCount} Remaining Letters`,
    };
  };

  const triggerDownload = (blob: Blob) => {
    if (!result) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FLAMES-${result.person1}-${result.person2}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const tryCopyImageBlob = async (blob: Blob): Promise<boolean> => {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      try {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  };

  const handleWhatsAppImageShare = async () => {
    if (!result) return;
    setDownloading(true);
    setNotice(null);
    try {
      const blob = await generateCardImageBlob(getFlamesCardOptions());
      const file = new File([blob], `${result.person1}-${result.person2}-flames-card.png`, {
        type: 'image/png',
      });

      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${result.person1} & ${result.person2} FLAMES Match: ${result.resultWord}`,
          text: `Check out our FLAMES card! Play free at: ${websiteUrl}`,
        });
      } else {
        triggerDownload(blob);
        tryCopyImageBlob(blob);
        setNotice('FLAMES card downloaded & copied! Paste (Ctrl+V) directly in your WhatsApp chat.');
        setTimeout(() => {
          window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out our FLAMES Result! Test free at: ${websiteUrl}`)}`;
        }, 1500);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setNotice('Sharing error. Downloading card image instead.');
      }
    } finally {
      setDownloading(false);
    }
  };

  const handleDownloadImage = async () => {
    if (!result) return;
    setDownloading(true);
    try {
      const blob = await generateCardImageBlob(getFlamesCardOptions());
      triggerDownload(blob);
      setNotice('FLAMES certificate card downloaded!');
    } catch {
      setNotice('Could not download image.');
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyCardImage = async () => {
    if (!result) return;
    setDownloading(true);
    try {
      const blob = await generateCardImageBlob(getFlamesCardOptions());
      const ok = await tryCopyImageBlob(blob);
      if (ok) {
        setCopiedImage(true);
        setNotice('Card image copied to clipboard!');
        setTimeout(() => setCopiedImage(false), 3000);
      } else {
        triggerDownload(blob);
        setNotice('Card downloaded to device!');
      }
    } catch {
      setNotice('Could not copy image.');
    } finally {
      setDownloading(false);
    }
  };

  // FLAMES result by leftover-letter count, N = 1 to 30.
  // Verified against the calculator's own elimination (Josephus step N on F-L-A-M-E-S).
  const flamesCountChart: Array<{ count: number; letter: string; word: string }> = [
    { count: 1, letter: 'S', word: 'Siblings' },
    { count: 2, letter: 'E', word: 'Enemies' },
    { count: 3, letter: 'F', word: 'Friends' },
    { count: 4, letter: 'E', word: 'Enemies' },
    { count: 5, letter: 'F', word: 'Friends' },
    { count: 6, letter: 'M', word: 'Marriage' },
    { count: 7, letter: 'E', word: 'Enemies' },
    { count: 8, letter: 'A', word: 'Affection' },
    { count: 9, letter: 'E', word: 'Enemies' },
    { count: 10, letter: 'L', word: 'Lovers' },
    { count: 11, letter: 'M', word: 'Marriage' },
    { count: 12, letter: 'A', word: 'Affection' },
    { count: 13, letter: 'A', word: 'Affection' },
    { count: 14, letter: 'F', word: 'Friends' },
    { count: 15, letter: 'M', word: 'Marriage' },
    { count: 16, letter: 'F', word: 'Friends' },
    { count: 17, letter: 'A', word: 'Affection' },
    { count: 18, letter: 'F', word: 'Friends' },
    { count: 19, letter: 'L', word: 'Lovers' },
    { count: 20, letter: 'E', word: 'Enemies' },
    { count: 21, letter: 'F', word: 'Friends' },
    { count: 22, letter: 'E', word: 'Enemies' },
    { count: 23, letter: 'F', word: 'Friends' },
    { count: 24, letter: 'E', word: 'Enemies' },
    { count: 25, letter: 'E', word: 'Enemies' },
    { count: 26, letter: 'M', word: 'Marriage' },
    { count: 27, letter: 'S', word: 'Siblings' },
    { count: 28, letter: 'A', word: 'Affection' },
    { count: 29, letter: 'S', word: 'Siblings' },
    { count: 30, letter: 'A', word: 'Affection' },
  ];

  const faqs = [
    {
      question: 'What is the full form of FLAMES?',
      answer:
        'The love test full form is Friends, Lovers, Affection, Marriage, Enemies and Siblings. Some people read A as Affectionate and S as Sister, but the counting is the same. In modern versions S sometimes means Soulmates instead of Siblings.',
    },
    {
      question: 'What is the FLAMES game and how does it work?',
      answer:
        'FLAMES is the school notebook game. Two names go in, their shared letters are struck out, and the leftover count walks round F-L-A-M-E-S until a single letter survives. That letter is the result. The game takes about a minute on paper and one second online.',
    },
    {
      question: 'Is the FLAMES calculator accurate?',
      answer:
        'No. FLAMES is a paper game, not a test, so it cannot predict a real relationship or tell you how someone feels. Only a real conversation can do that. A flames calculator love result is the one most people hope for, and it is still fun to share even when you know it is only letters.',
    },
    {
      question: 'What does A stand for in FLAMES?',
      answer:
        'A stands for Affection: warmth and care that is more than friendship but not quite love. Some versions say Affectionate, Adore or Admiration. The letter is the same and the counting is the same.',
    },
    {
      question: 'What does S stand for, Siblings or Soulmates?',
      answer:
        'In the classic 1990s game S stands for Siblings, a brother-and-sister bond. Modern versions often read it as Soulmates instead. This calculator uses Siblings.',
    },
    {
      question: 'Should I use first names or full names?',
      answer:
        'First names are enough, and that is how most people play it. Full names, nicknames or middle names change the letter count, so they can change the result. Pick one style and use it for both people.',
    },
    {
      question: 'What happens if both names cancel out?',
      answer:
        'Identical names, or anagrams like Amit and Mati, cancel out completely. With a count of zero the paper game cannot start. Add a surname or a middle name to one or both names and play again. On this calculator a count of 0 is treated as 6, which lands on Marriage.',
    },
    {
      question: 'Does the order of names matter?',
      answer:
        'No. Crossing out works the same both ways, so the total left over is the same whichever name you write first. Swapping the names never changes the result.',
    },
    {
      question: 'Can I use nicknames?',
      answer:
        'Yes. The game only looks at letters, so a nickname or a pet name works just as well as a full name. It will usually give a different answer, because the spelling is different.',
    },
    {
      question: 'How to check FLAMES between two names?',
      answer:
        'Type both names into the calculator above and press Calculate FLAMES. That is how to find out your result in one second. The result appears at once, with the count and the elimination shown. You can also check it by hand with the steps above.',
    },
    {
      question: 'Can FLAMES give a love percentage?',
      answer:
        'No. FLAMES gives one of six words, never a number. A love test percentage comes from a different game, the TRUE LOVE count, or from a love meter that turns two names into a score. This page gives the FLAMES letter only.',
    },
    {
      question: 'Is the FLAMES calculator free to play online?',
      answer:
        'Yes, and it costs nothing. There is no signup and no download, and the calculation runs in your browser. Your names are never sent to a server or stored anywhere. You can also find FLAMES apps on Google Play, but this page needs nothing installed.',
    },
    {
      question: 'Are the names I enter saved?',
      answer:
        'No. Nothing you type leaves your browser: the counting happens on your own device, and this page stores no names. Closing the page clears everything.',
    },
    {
      question: 'Is FLAMES the same as a love calculator?',
      answer:
        'No. A love calculator turns two names into a percentage score, while FLAMES turns them into one of six words. The two answers come from different counts, so they do not have to agree. Neither game knows anything about the two people behind the names.',
    },
    {
      question: 'What is the game where a name decides your future?',
      answer:
        'That game is FLAMES: you take a person\'s name and a second name, and the count determines which of six futures the letters point to. It is the same game this page plays.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'FLAMES Calculator: FLAMES Game Online',
    'url': 'https://calculatelove.online/flames-calculator/',
    'description': 'Flames calculator by name: cross out shared letters, count what is left and land on one of six results.',
    'applicationCategory': 'EntertainmentApplication',
    'operatingSystem': 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Flames Calculator by Name: Free Love Test and Percentage"
        description="Flames calculator by name: cross out shared letters, count what is left and land on one of six results."
        canonicalPath="/flames-calculator/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'FLAMES Calculator' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-5xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200 shadow-2xs">
          <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
          <span>Nostalgic FLAMES Calculator &amp; FLAMES Game Online</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          FLAMES Calculator: Free FLAMES Game by Name Online
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          A flames calculator takes two names, strikes out the letters they share, counts what is left and counts round F-L-A-M-E-S until one letter survives. That letter names the relationship: Friends, Love, Affection, Marriage, Enemies or Siblings. It is the same game Indian schoolchildren played on the last page of their notebooks, now done in one second. Type two names below and the result appears at once, with every step shown.
        </p>
      </div>

      {/* Wide Calculator Dashboard */}
      <div className="w-full mb-16">
        {isCalculating ? (
          <CalculationLoader
            name1={name1}
            name2={name2}
            type="flames"
            onComplete={() => {
              const res = calculateFlames(name1, name2, { age1, age2 });
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-rose-200/90 shadow-lg p-5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-500 to-pink-500" />

            <form onSubmit={handleCalculate}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Names, Ages, Submit */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <p className="text-base font-extrabold text-slate-900 font-display">
                      Enter Names for FLAMES Calculator
                    </p>
                    <p className="text-xs text-slate-500">
                      Automated 1-to-1 letter strikeout for accurate flames name matching &amp; compatibility
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label htmlFor="flameName1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Real Name / Nickname <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="flameName1"
                        type="text"
                        value={name1}
                        onChange={(e) => setName1(e.target.value)}
                        placeholder="e.g. Aryan"
                        maxLength={40}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[44px] box-border"
                        required
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="flameName2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Crush / Partner Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        id="flameName2"
                        type="text"
                        value={name2}
                        onChange={(e) => setName2(e.target.value)}
                        placeholder="e.g. Diya"
                        maxLength={40}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[44px] box-border"
                        required
                      />
                    </div>
                  </div>

                  {/* Ages */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label htmlFor="flAge1" className="block text-[11px] font-medium text-slate-600 mb-1 truncate">
                        Your Age (Optional)
                      </label>
                      <input
                        id="flAge1"
                        type="number"
                        min="10"
                        max="99"
                        value={age1}
                        onChange={(e) => setAge1(e.target.value)}
                        placeholder="e.g. 21"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-rose-500 min-h-[42px]"
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="flAge2" className="block text-[11px] font-medium text-slate-600 mb-1 truncate">
                        Crush Age (Optional)
                      </label>
                      <input
                        id="flAge2"
                        type="number"
                        min="10"
                        max="99"
                        value={age2}
                        onChange={(e) => setAge2(e.target.value)}
                        placeholder="e.g. 21"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-rose-500 min-h-[42px]"
                      />
                    </div>
                  </div>

                  {/* Informative Micro-card on Desktop to eliminate empty space */}
                  <div className="hidden lg:flex items-center gap-3 p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/80 text-xs text-amber-950">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                    <p className="text-[11px] leading-relaxed">
                      <strong>Deterministic FLAMES Name Matching:</strong> Our <strong>flames name calculator</strong> eliminates identical characters 1-by-1 symmetrically, running circular elimination until exactly 1 letter survives.
                    </p>
                  </div>
                </div>

                {/* Right Column: FLAMES Legend */}
                <div className="lg:col-span-5 bg-amber-50/50 p-4 sm:p-5 rounded-2xl border border-amber-200 space-y-3">
                  <div className="border-b border-amber-200/80 pb-2">
                    <p className="text-xs font-bold text-amber-950 uppercase tracking-wider">
                      FLAMES Full Form &amp; Meaning Guide
                    </p>
                    <p className="text-[11px] text-amber-800">
                      Discover the authentic flames name game meaning behind each letter
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold">F</span>
                      <span>Friends</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center font-bold">L</span>
                      <span>Lovers</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-pink-50 text-pink-700 flex items-center justify-center font-bold">A</span>
                      <span>Affection</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center font-bold">M</span>
                      <span>Marriage</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center font-bold">E</span>
                      <span>Enemies</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-amber-100 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">S</span>
                      <span>Siblings</span>
                    </div>
                  </div>
                </div>
              </div>

              {error && <p className="text-xs text-rose-600 font-medium text-center">{error}</p>}

              {/* Bottom Centered Button across the entire card */}
              <div className="pt-4 border-t border-slate-100 flex flex-col items-center">
                <button
                  type="submit"
                  className="w-full max-w-md py-4 px-8 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-lg shadow-rose-600/15 min-h-[50px]"
                >
                  <span>Calculate FLAMES Love Match</span>
                  <Flame className="w-4 h-4 fill-white" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 mt-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Exact flames name game calculator with cyclic countdown · 100% Private in browser</span>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Wide Result Card */
          <div className="relative bg-gradient-to-b from-white via-amber-50/20 to-white rounded-3xl border-2 border-rose-200 shadow-xl overflow-hidden p-5 sm:p-7 md:p-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-500 to-pink-500" />

            <div className="flex items-center justify-between border-b border-rose-100 pb-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase tracking-widest font-mono">
                <CalculateLoveLogo size={22} />
                <span>calculatelove.online</span>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2.5 py-0.5 rounded-full">
                FLAMES Calculator Result Certificate
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Hero Outcome & Actions */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold mb-2 shadow-xs">
                    <span>{result.person1}</span>
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>{result.person2}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display mt-1">
                    {result.resultWord}
                  </h3>
                  <p className="text-xs text-rose-600 font-semibold mt-0.5">
                    {result.hinglishTagline}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-rose-50/90 to-amber-50/50 rounded-3xl border border-rose-200 shadow-inner">
                  <div className="w-20 h-20 rounded-2xl bg-white border-2 border-rose-300 shadow-md flex items-center justify-center text-4xl font-extrabold text-rose-600 font-display mb-2">
                    {result.resultLetter}
                  </div>
                  <span className="text-lg font-bold text-slate-900">{result.resultWord}</span>
                  <p className="text-xs text-center text-slate-600 max-w-sm mt-2 leading-relaxed">
                    {result.meaning}
                  </p>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleWhatsAppImageShare}
                    disabled={downloading}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Share FLAMES Card on WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadImage}
                      disabled={downloading}
                      className="py-2.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-rose-200 min-h-[40px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Save PNG</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyCardImage}
                      disabled={downloading}
                      className="py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-slate-200 min-h-[40px]"
                    >
                      {copiedImage ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedImage ? 'Copied!' : 'Copy Card'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Play Another FLAMES Round</span>
                  </button>
                </div>

                {notice && (
                  <div className="p-2.5 rounded-xl bg-slate-900 text-white text-[11px] text-center animate-in fade-in leading-relaxed">
                    {notice}
                  </div>
                )}
              </div>

              {/* Right Column: Prediction, Steps Visualizer */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50/50 border border-amber-200/80 shadow-xs space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 shrink-0" />
                    <span>FLAMES Result &amp; Relationship Insights</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {result.hinglishSuggestion}
                  </p>
                  <div className="pt-2 border-t border-amber-200/60 flex items-start gap-1.5 text-[11px] text-amber-950 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{result.hinglishTip}</span>
                  </div>
                </div>

                {/* Step-by-Step Elimination Table */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    FLAMES Name Matching: Step-by-Step Mathematical Elimination
                  </h4>

                  <div className="p-3 bg-slate-50 rounded-xl font-mono text-xs text-slate-700 leading-relaxed space-y-1">
                    <div>1. Cancelled letters: <span className="font-bold text-rose-600">{result.steps.cancelledLetters.join(', ') || 'None'}</span></div>
                    <div>2. Remaining letters count: <span className="font-bold text-amber-700">{result.remainingCount}</span></div>
                    <div>3. Circular elimination count: <span className="font-bold text-indigo-700">{result.remainingCount}</span></div>
                  </div>

                  <div className="space-y-1 pt-1 text-xs">
                    {result.steps.eliminationRounds.map((round, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-100 text-[11px]">
                        <span className="font-mono text-slate-600">Round {idx + 1}: Struck out &apos;{round.letterEliminated}&apos;</span>
                        <span className="font-mono font-bold text-rose-600">[{round.remainingLetters.join(', ')}]</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-rose-500 bg-rose-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          The calculator sits at the top of this page: type two names and your result appears at once.{' '}
          <a href="#how-flames-calculator-works" className="text-rose-600 hover:underline font-semibold">
            See how the counting works
          </a>
          {' '}if you want the method explained first.
        </p>
      </blockquote>

      {/* Unique In-Depth Editorial Showcase & Guide Section */}
      <div className="mt-12 space-y-12 [&_p]:text-justify">
        {/* Section 1: What is FLAMES? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>The Six Destinies</span>
            </div>
            <h2 id="what-is-flames" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What is FLAMES?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              FLAMES is a name game. You write two names, cross out the letters both names share, count what is left and count round the six letters F-L-A-M-E-S until one remains. The surviving letter is your answer.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              A flames calculator is simply the online version of that game: it does the crossing out and the counting for you. Three of the six results are romantic, Lovers, Affection and Marriage, and the other three are Friends, Enemies and Siblings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-amber-600 text-white font-black text-sm flex items-center justify-center">F</span>
                <h3 className="font-bold text-sm text-slate-900">Friends</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Friends means an easy, loyal bond with no romance in it. Plenty of love stories start here, so it is a good result even when it is not the one you hoped for.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-rose-600 text-white font-black text-sm flex items-center justify-center">L</span>
                <h3 className="font-bold text-sm text-slate-900">Lovers</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Lovers is the result most people play for: a romantic love match. It is also the rarest result, which is part of why it feels special.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-pink-50/50 border border-pink-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-pink-600 text-white font-black text-sm flex items-center justify-center">A</span>
                <h3 className="font-bold text-sm text-slate-900">Affection</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Affection is warmth and care that has not become a relationship yet. It is more than friendship and less than love, and it survives distance well.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-purple-600 text-white font-black text-sm flex items-center justify-center">M</span>
                <h3 className="font-bold text-sm text-slate-900">Marriage</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Marriage is the long-term result, the one that gets the loudest reaction in a classroom. It says the letters point to a future together, not that a wedding is booked.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-red-50/50 border border-red-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-red-600 text-white font-black text-sm flex items-center justify-center">E</span>
                <h3 className="font-bold text-sm text-slate-900">Enemies</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enemies means playful rivalry, two strong personalities who argue a lot. It is the most common result, so do not panic if it lands here.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200/80 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-indigo-600 text-white font-black text-sm flex items-center justify-center">S</span>
                <h3 className="font-bold text-sm text-slate-900">Siblings</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Siblings means a brother-and-sister bond: teasing, loyalty and no romance. It is the result nobody wants from a crush, and the second rarest after Lovers.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The words behind the letters vary from school to school. Some read A as Affectionate and S as Sister, and in the Philippines the game is often played as Friends, Lovers, Anger, Marriage, Engagement and Soulmates. In Hindi the six results are दोस्त, प्रेमी, लगाव, शादी, दुश्मन and भाई-बहन. The counting stays the same everywhere; only the words change.
          </p>
        </section>

        {/* Section 2: How the flames calculator works */}
        <section className="bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="how-flames-calculator-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How the flames calculator works
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Flames calculator results depend only on how many letters are left, not on which letters they are. Two pairs of names with the same count always get the same word. That is why the whole game fits in one chart, which you will find below.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
              Here is how to find FLAMES between two names. Here is how to do it on paper, step by step.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>Write both names in small letters, leaving out spaces, dots and hyphens.</li>
            <li>Strike out every letter the two names share, one for one. If one name has two Ns and the other has one, only one N is struck.</li>
            <li>Count the letters left in both names and add them together. That number is the count.</li>
            <li>Write F-L-A-M-E-S and count that many places round it, starting at F. Cross out the letter you land on.</li>
            <li>Start the next count on the letter after the one you crossed out, skipping crossed-out letters. Repeat until one letter is left: that letter is your result.</li>
          </ol>
        </section>

        {/* Section 2b: Worked Example: How to Calculate FLAMES */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={flamesWorkedExampleImage}
              alt="Two friends writing the names Liam and Emma in a school notebook to calculate FLAMES, with matching letters crossed out and the FLAMES letters circled"
              width={1200}
              height={675}
              loading="lazy"
              className="w-full h-auto"
            />
          </div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Worked Example</span>
            </div>
            <h2 id="worked-example-liam-emma" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Worked example: Liam and Emma
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Liam and Emma share the letters A and M, so 4 letters are left. Counting 4 round F-L-A-M-E-S strikes M, then L, then F, then A, then S, leaving E. Liam and Emma land on Enemies.
            </p>
            <div className="mt-4 p-4 bg-slate-50 rounded-xl font-mono text-xs text-slate-700 leading-relaxed space-y-1 border border-slate-100">
              <div>Liam + Emma</div>
              <div>Shared letters crossed out, one for one: <span className="font-bold text-rose-600">A, M</span></div>
              <div>Letters left: L, I, E, M, count N = <span className="font-bold text-amber-700">4</span></div>
              <div>Count 4 around F-L-A-M-E-S: M out, then L, F, A, S</div>
              <div>Letter left standing: <span className="font-bold text-rose-600">E, Enemies</span></div>
            </div>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              Two more pairs show how the count decides everything. Aditi and Rohan share only A, leaving 8 letters, and 8 lands on Affection. Rahul and Priya share R and A, leaving 6 letters, and 6 lands on Marriage. Famous pairs follow the same rule: Romeo and Juliet leave 9 letters and land on Enemies, while Jack and Rose leave 8 and land on Affection.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              That is the whole method a flames calculator follows, and it never changes.
            </p>
          </div>
        </section>

        {/* Section 2c: FLAMES Result Chart (count to result) */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Look It Up</span>
            </div>
            <h2 id="flames-result-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              FLAMES result chart: every count from 1 to 30
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              FLAMES is a compatibility game, so the answer depends only on the count and the whole game fits in one table. Find your count below and read across. The pattern repeats every 60 counts, and 60 is the smallest repeat: counts 61 to 90 give the same results as counts 1 to 30.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Letters left after cancellation, and the FLAMES result each count gives</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Letters left</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Letter</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Result</th>
                </tr>
              </thead>
              <tbody>
                {flamesCountChart.map((row) => (
                  <tr key={row.count} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">{row.count}</td>
                    <td className="px-4 py-2 font-bold text-rose-600">{row.letter}</td>
                    <td className="px-4 py-2 text-slate-700">{row.word}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              What the Chart Shows
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Enemies is the most common result, landing on 8 of the 30 counts, while Lovers is the rarest, landing on only 2. Siblings is almost as rare: between 2 and 20 letters left, no count ends on S at all. The first cut depends only on the count modulo 6, since the ring has six letters.
            </p>
            <h4 className="text-base sm:text-lg font-extrabold text-slate-900 font-display">
              The Pattern Repeats Every 60 Counts
            </h4>
            <p className="text-sm text-slate-600 leading-relaxed">
              The pattern repeats every 60 counts, and 60 is the smallest repeat: counts 61 to 90 give the same results as counts 1 to 30. As the letters are struck out, the circle shrinks through 6, 5, 4, 3 and 2 letters, and 60 is the smallest number that divides evenly by all of them. Add 60 to any count and every round lands on the same letter, so the whole game, for any two names, lives inside one 60-count cycle.
            </p>
          </div>
        </section>

        {/* Section 3: The flames calculator by name */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-700 uppercase tracking-wider">
            <Users className="w-4 h-4 text-rose-600" />
            <span>Name Rules &amp; Tips</span>
          </div>
          <h2 id="flames-calculator-by-name" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
            The flames calculator by name
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            FLAMES is a name game, nothing more. No date of birth, no kundli and no questionnaire goes into it. It works only from the spelling of the two names you type, which is also why the same pair always gives the same letter.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Use first names, the way the game was played on paper. Full names still work, but longer names share more letters, so the count changes and the result often changes too. The only rule that matters is consistency: use the same kind of name for both people, because comparing a nickname against a full legal name compares two different things.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Priya and Priya Sharma are two different inputs, and the game has no way of knowing they are the same person. Nicknames work the same way: Priyanka and Pri are two different spellings, so they usually land on different results. Small changes matter too: Priya and Pria can land on different letters, which is the fastest proof that spelling, not feeling, decides the answer.
          </p>
        </section>

        {/* Flames calculator percentage: the honest answer */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="max-w-3xl space-y-4">
            <h2 id="flames-percentage" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Flames calculator percentage: the honest answer
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Classic FLAMES gives no percentage. It gives one letter, and there is no number out of 100 at the end of the game. If a site shows a percentage next to a FLAMES result, that number comes from a different game, not from FLAMES.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The percentage most sites use comes from the TRUE LOVE counting game. You write TRUE LOVE under both names, count how many times each of those letters appears, and add neighbouring digits pair by pair until two digits are left. John and Jane, for example, reduce to 61 percent. That is a love percentage game with its own rules, and it has nothing to do with the FLAMES count.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you want a percentage from two names, try the{' '}
              <a
                href="/love-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                love calculator by name
              </a>. It turns the same two names into a score out of 100, while FLAMES turns them into one of six words. Both are games, and neither measures a real relationship.
            </p>
          </div>
        </section>

        {/* Section 4: Love FLAMES by date of birth */}
        <section className="bg-gradient-to-br from-amber-50/40 via-white to-rose-50/30 rounded-3xl border border-amber-200/90 p-6 sm:p-10 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-amber-600" />
            <span>Alternative Compatibility Methods</span>
          </div>
          <h2 id="love-flames-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display">
            Love FLAMES by date of birth
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Classic FLAMES cannot use a birth date. The method counts letters, and there is nothing in it that could consume a number, so a birthday changes nothing. If a site asks for a date of birth and calls the result FLAMES, it is playing a different game with the same name.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Date-of-birth versions work with digits instead of letters. Write both birth dates as digits, cross out the digits both dates share, count what is left and count through F-L-A-M-E-S the same way. For example, 14 02 1998 and 26 01 2000 leave 10 digits, which lands on Lovers. Some versions instead add the digits of each date down to one number and match it to a letter.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Birth dates belong to astrology, not to FLAMES. If you want a reading from two birth dates, try the{' '}
            <a
              href="/love-calculator-by-date-of-birth/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/love-calculator-by-date-of-birth/');
              }}
              className="text-rose-600 hover:underline font-semibold"
            >
              date of birth calculator
            </a>
            {' '}instead. It works from the dates themselves, which FLAMES never does.
          </p>
          <div className="p-4 rounded-2xl bg-white border border-amber-200/80 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-slate-900">
                Want to calculate compatibility by birth dates?
              </h3>
              <p className="text-xs text-slate-500">
                Check birth-date harmony alongside your <strong>flames calculator</strong> result.
              </p>
            </div>
            <a
              href={dobToolPath}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(dobToolPath);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-rose-600 text-white font-bold text-xs hover:from-amber-700 hover:to-rose-700 transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <span>Test DOB Love Calculator</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Is FLAMES accurate? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="max-w-3xl space-y-4">
            <h2 id="is-flames-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is FLAMES accurate?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES is a real game and a fake test. The arithmetic is genuine: the procedure is fixed, the same two names always give the same result, and you can redo it on paper and land on the same letter. What it cannot do is tell you anything about two people, because it reads the spelling of two names and nothing else.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The psychology behind the game is simple: people look for patterns, and a name game gives them one to talk about. A result becomes a reason to message a crush or laugh with friends, and that reaction is the real point. No true love test can measure real love, because letters carry no information about compatibility or how two people treat each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Three tips to improve relationship harmony after any result: talk to the person instead of trusting the letters, treat an Enemies result as a joke rather than a verdict, and never let a game decide a real conversation. Real relationship harmony comes from how two people talk and listen, not from a count.
            </p>
          </div>
        </section>

        {/* FLAMES rules and why other sites disagree */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="max-w-3xl space-y-4">
            <h2 id="flames-rules-variations" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              FLAMES rules and why other sites disagree
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES has no official rulebook, so different schools play it a little differently. Three rule changes explain nearly every disagreement between sites. None of them is wrong; they are just different games, so agree on the rules before you start. ROHAN and LENNA show it best: one-for-one crossing out gives Marriage, and every-copy crossing out gives Friends.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Crossing-out rule, the ROHAN and LENNA result, and the FLAMES letter it gives</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Crossing-out rule</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">ROHAN and LENNA</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 bg-white">
                    <td className="px-4 py-2 text-slate-700">One for one</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6 letters left</td>
                    <td className="px-4 py-2 font-bold text-rose-600">Marriage</td>
                  </tr>
                  <tr className="border-t border-slate-100 bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Every copy</td>
                    <td className="px-4 py-2 font-mono text-slate-700">5 letters left</td>
                    <td className="px-4 py-2 font-bold text-rose-600">Friends</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The most common slip on paper is restarting each count at F. Always start the next count on the letter after the one you crossed out, or every result shifts. Romeo and Juliet land on Enemies by the usual rule and on Marriage if every count restarts at F. Some groups also drop the S and play with five letters, FLAME, which is a different game entirely.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If both names use exactly the same letters, nothing is left to count, so the paper game has no answer. Players add a surname and play again. On this calculator a count of 0 is treated as 6, which lands on Marriage, while other sites answer differently: some say no result and some say Siblings.
            </p>
          </div>
        </section>

        {/* Section 5: Where the FLAMES game came from */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={flamesImage}
              alt="Nostalgic school notebook open with pen doodles hearts and hand-drawn FLAMES game letters"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto"
            />
          </div>
          <div className="max-w-3xl space-y-4">
            <h2 id="where-flames-came-from" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Where the FLAMES game came from
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES spread through Indian school culture in the 1980s and 1990s, passed from notebook to notebook with no single inventor and no published origin. It travelled to other countries through diaspora communities and shared classroom traditions, and moved online in the 2000s. The game has no owner, which is why small variations grew up in every school.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES outlasted MASH, HOPE and CAMEL because it finishes in under a minute with only a pen. MASH predicts a whole future life, a house, a spouse, a job and children, while FLAMES answers one question about two names. That speed is why it crossed a classroom in an afternoon.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Love test games like FLAMES all run on paper. Here is how to play the best-known ones:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
              <li>MASH (Mansion, Apartment, Shack, House): list four choices in each category, then count round them with a spiral number until one future is left.</li>
              <li>HOPE (Hate, Order, Passion, Enemy): the HOPE love game uses a four-letter elimination cycle, the same idea as FLAMES with fewer letters.</li>
              <li>CAMEL: a classroom acronym romance game from the same trio of paper fortune games.</li>
              <li>Cootie catcher: a folded paper fortune teller with eight flaps, each hiding a prediction.</li>
              <li>TRUE LOVE percentage game: count the letters of TRUE LOVE and add down to two digits.</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Other love games like the cootie catcher need folding, not counting. FLAMES needs only two names and a pen.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES also works for other occasions: friendships, family bonds, work icebreakers and parties. People play it to test a friend, tease a sibling or break the ice with a coworker. The tool is the same; only the pair of names changes.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A flames calculator online runs in your browser: the result appears at once, nothing is stored, and you can send the result link to the other person. Play the love game online free, with no signup and no download.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The benefits of using an online tool are speed, privacy and sharing. FLAMES apps exist on Google Play too, but the web version needs no install and works on any phone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Some sites call their tool a FLAMES generator. It is the same game under another name: it generates one result from two names, nothing more.
            </p>
          </div>
        </section>

        {/* The counting trick behind FLAMES: the Josephus problem */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Two Thousand Years Old</span>
            </div>
            <h2 id="flames-josephus" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The counting trick behind FLAMES: the Josephus problem
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The elimination at the heart of FLAMES is a famous counting puzzle called the Josephus problem. It is named after Flavius Josephus, a Jewish historian of the first century. In Book 3 of The Jewish War he wrote that he and 40 soldiers were trapped in a cave at Yodfat in 67 CE, and drew lots to kill each other by counting every third man. Josephus and one other man were the last two left, and they surrendered to the Romans instead.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In 1612 Claude Gaspard Bachet de Meziriac worked out the counting: with 41 men and a step of three, the safe places are the 16th and the 31st. Josephus had placed himself in position 31. Programmers know the same puzzle as the Josephus permutation, and the survivor can be found without crossing anything out.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same counting-out idea powers the playground rhyme eeny meeny miny moe: each stressed syllable counts one person, and the last one counted is out. FLAMES works the same way, with a number instead of a rhyme. The same elimination is easy to rebuild in code: a C program for FLAMES and a Python program for FLAMES both do the same two things, cancel shared letters, then count round the ring.
            </p>
          </div>
        </section>

        {/* Section 6: FLAMES on screen: the TVF web series */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>On Screen</span>
            </div>
            <h2 id="flames-tv-series" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              FLAMES on screen: the TVF web series
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The game gave its name to a web series. Flames is a Hindi-language coming-of-age drama by The Viral Fever, starring Ritvik Sahore as Rajat and Tanya Maniktala as Ishita. Season 1 premiered on 5 January 2018, season 2 followed on 18 October 2019, season 3 arrived in October 2022 and season 4 on 21 December 2023.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The story follows two students at Sunshine Tuition Centre in west Delhi, and its tagline is Padhai aur Pyaar, studies and love. The show works because it treats the game the way players do: as a small ritual of teenage life, not as a prediction. If you grew up playing FLAMES in class, the first episode feels like going back.
            </p>
          </div>
        </section>

        {/* FLAMES is not a twin flame calculator */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-[1fr,280px] gap-6 items-start">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold border border-indigo-200">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>Not the Same Game</span>
              </div>
              <h2 id="twin-flame-calculator" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                FLAMES is not a twin flame calculator
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Despite the shared word, FLAMES has nothing to do with twin flames. A twin flame is a spiritual idea: two halves of the same soul, meant to reunite. FLAMES counts letters; twin flame readings read birth charts.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A free twin flame calculator works from birth dates, not names. It draws both birth charts and lays one over the other in a synastry chart, then reads where the charts pull together and where they clash. The readings prioritise the Vertex, the South Node and Pluto contacts to personal planets, not Venus or the Sun. Your birthday fixes the Sun and Moon positions; only the rising sign needs an exact birth time.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you want astrology rather than letters, try the{' '}
                <a
                  href="/birth-chart-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/birth-chart-calculator/');
                  }}
                  className="text-rose-600 hover:underline font-semibold"
                >
                  birth chart calculator
                </a>. Love calculators and astrology tools on this site work from birth dates instead, which is a different kind of evidence from spelling. FLAMES never asks for a birth date, and a birth chart never counts letters.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200 h-72 md:h-full min-h-[18rem]">
              <img
                src={flamesTwinFlameImage}
                alt="Two candle flames merging into one golden glow under a starry sky, titled Twin Flame vs FLAMES"
                width={1120}
                height={2240}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="flames-calculator" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['how-love-calculator-works', 'what-does-love-percentage-mean']} />
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
