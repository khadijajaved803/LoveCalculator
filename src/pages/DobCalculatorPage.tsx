import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { calculateDobCompatibility } from '../lib/calculatorEngine';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import { CalculateLoveLogo } from '../components/CalculateLoveLogo';
import { CalculationLoader } from '../components/CalculationLoader';
import {
  Calendar,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Copy,
  Check,
  Download,
  Lightbulb,
  Heart,
  Compass,
  Moon,
  Sun,
  BookOpen,
  Layers,
} from 'lucide-react';
import dobImage from '../assets/images/birth_chart_calendar_1792219741407.webp';
import ageGapCalendarsImage from '../assets/images/love-calculator-by-date-of-birth-age-gap-calendars.webp';
import ageGapTimelineImage from '../assets/images/love-calculator-by-date-of-birth-age-gap-timeline.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const DobCalculatorPage: React.FC<Props> = ({ onNavigate }) => {
  const [name1, setName1] = useState('');
  const [dob1, setDob1] = useState('');
  const [name2, setName2] = useState('');
  const [dob2, setDob2] = useState('');

  const [result, setResult] = useState<ReturnType<typeof calculateDobCompatibility> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  const websiteUrl = 'https://calculatelove.online';

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name1.trim() || !dob1 || !name2.trim() || !dob2) {
      setError('Please provide names and dates of birth for both individuals.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setName1('');
    setDob1('');
    setName2('');
    setDob2('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const ageDifference = (from: string, to: string): { years: number; months: number; days: number } => {
    const a = new Date(from);
    const b = new Date(to);
    const [start, end] = a <= b ? [a, b] : [b, a];
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();
    if (days < 0) {
      months -= 1;
      days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return { years, months, days };
  };

  const getDobCardOptions = () => {
    if (!result) throw new Error('No result');
    const gap = ageDifference(dob1, dob2);
    return {
      type: 'dob' as const,
      names: { person1: name1, person2: name2 },
      score: result.score,
      tagline: result.hinglishTagline,
      suggestion: result.hinglishSuggestion,
      tip: result.hinglishTip,
      details: `Life Path ${result.lp1} & Life Path ${result.lp2} · ${result.harmonyStatus} · Age gap ${gap.years}y ${gap.months}m ${gap.days}d`,
    };
  };

  const triggerDownload = (blob: Blob) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DOB-Compatibility-${name1}-${name2}.png`;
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
      const blob = await generateCardImageBlob(getDobCardOptions());
      const file = new File([blob], `${name1}-${name2}-dob-card.png`, {
        type: 'image/png',
      });

      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${name1} & ${name2} Birth Date Compatibility`,
          text: `Check out our DOB compatibility card! Test yours free at: ${websiteUrl}`,
        });
      } else {
        triggerDownload(blob);
        tryCopyImageBlob(blob);
        setNotice('DOB card downloaded & copied! Paste (Ctrl+V) directly in your WhatsApp chat.');
        setTimeout(() => {
          window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out our DOB compatibility card! Test free at: ${websiteUrl}`)}`;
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
      const blob = await generateCardImageBlob(getDobCardOptions());
      triggerDownload(blob);
      setNotice('DOB card downloaded successfully!');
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
      const blob = await generateCardImageBlob(getDobCardOptions());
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

  const faqs = [
    {
      question: 'Can I use a love calculator by date of birth?',
      answer:
        'Yes. The date alone is enough for a Life Path score, a Sun sign and a birth number. You do not need a birth time, a birth place or a name. The name is only a label on the result. If you want a fuller reading, add the birth time and place for a birth chart, or use kundali matching for the traditional Indian check.',
    },
    {
      question: 'What is a 100 love calculator?',
      answer:
        'A 100 love calculator is a tool that claims to return scores up to 100%. This tool is not one: its score runs from 72% to 98% by design, because it starts at 84 for a harmonious pair or 72 for any other pair and adds at most 14. A tool that returns 100% is claiming certainty from two birth dates, and no date-of-birth calculation can be certain.',
    },
    {
      question: 'Is love meter marriage compatibility real?',
      answer:
        'A love meter cannot prove a marriage will work. It can show whether two Life Path numbers are harmonious and whether the age difference is large, and kundali matching can show whether the Moon signs agree. But a marriage is decided by how two people talk, argue, forgive and share money, and none of that is in a birth date. Use the meter as a first look, not as a decision.',
    },
    {
      question: 'Can I share the result on WhatsApp?',
      answer:
        'Yes. The result page has a share button, and the score, the two Life Path numbers and the age difference are shown on one screen, so a screenshot works as well. Sharing the result is free, and the people you share it with do not need to enter their own dates to see it.',
    },
    {
      question: 'How do I calculate my astrology compatibility?',
      answer:
        'Start with the two Sun signs from the table above, then add the Moon signs if you know the birth times. The Sun sign shows how two people present themselves, and the Moon sign shows how they feel at home. For a fuller check, use a birth chart calculator, which needs the date, time and place of both people.',
    },
    {
      question: 'What is a good compatibility score?',
      answer:
        'On this tool, 90% or above is a strong result. The pair is harmonious and the date variation is high. From 84% to 89% is good. From 72% to 83% the numbers are not directly harmonious, so read the two Life Path meanings to see where the friction is. The score never goes below 72%, so even the lowest result here is a passing score.',
    },
    {
      question: 'Is this compatibility test free?',
      answer:
        'Yes. The calculator is free to use, with no sign-up and no payment. You can run it as many times as you like, for as many pairs as you like, and sharing the result is free too.',
    },
    {
      question: 'Will compatibility ensure a successful relationship?',
      answer:
        'No. Compatibility shows whether two numbers or two signs get on, but a relationship is built on how two people talk, argue, forgive and support each other. The 2020 Joel, Eastwick and Finkel study found that algorithms could barely predict the unique chemistry between two particular people. Treat a good score as a good start, not a guarantee.',
    },
    {
      question: 'Does compatibility matter more than love?',
      answer:
        'No. Compatibility is about how easily two people fit together, and love is about how much they want to. A couple with a low score can last if they talk honestly and work at it, and a couple with a high score can fail if they stop listening. The score measures the fit, not the feeling.',
    },
    {
      question: 'Should I make relationship decisions based only on a compatibility test?',
      answer:
        'No. A compatibility test is a first look, not a decision. If the score is low, talk to your partner about the friction it names before you decide anything. If the score is high, enjoy it, but do not skip the conversations that actually build a relationship. The test reads numbers; you have to read the person.',
    },
    {
      question: 'How do I find my soulmate by date of birth?',
      answer:
        'A date of birth cannot find a soulmate, because a soulmate is a person you meet, not a number you calculate. What a date-of-birth calculator can do is show whether two people you already know have harmonious Life Path numbers. If you want to check a person you have met, enter both birth dates and read the two Life Path meanings together.',
    },
    {
      question: 'Is love meter true?',
      answer:
        'A love meter is true in the sense that it follows its own method every time: the same two birth dates always give the same score. It is not true in the sense of a fact, because no birth date can prove how two people will get on. Read it as a numerology reading, not as a prediction.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Date of Birth Love Calculator & Life Path Compatibility Test',
    'url': 'https://calculatelove.online/love-calculator-by-date-of-birth/',
    'description': 'Love calculator by date of birth: Life Path numbers, a score and the age gap from two dates. Free and online.',
    'applicationCategory': 'EntertainmentApplication',
    'operatingSystem': 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Love Calculator by Date of Birth: Free and Real Astrology Online"
        description="Love calculator by date of birth: Life Path numbers, a score and the age gap from two dates. Free and online."
        canonicalPath="/love-calculator-by-date-of-birth/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'DOB Match' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-3 border border-rose-200">
          <Calendar className="w-3.5 h-3.5 text-rose-600" />
          <span>Numerology & Life Path Match</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Love Calculator by Date of Birth
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          A love calculator by date of birth turns two birth dates into a compatibility score. You enter two names and two birth dates, and the tool reads the digits of the dates to find a Life Path number for each person, then compares the two numbers and shows the age difference between them. It is a numerology reading, not a science test, and it is free to use.
        </p>
      </div>

      {/* Wide Calculator Dashboard */}
      <div className="w-full mb-16">
        {isCalculating ? (
          <CalculationLoader
            name1={name1}
            name2={name2}
            type="dob"
            onComplete={() => {
              const res = calculateDobCompatibility(name1, dob1, name2, dob2);
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-rose-200/90 shadow-lg p-5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-500" />

            <form onSubmit={handleCalculate}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Inputs & Submit */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h2 className="text-base font-extrabold text-slate-900 font-display">
                      Enter Names & Birth Dates
                    </h2>
                    <p className="text-xs text-slate-500">
                      Calculates exact Pythagorean Life Path numbers (1-9)
                    </p>
                  </div>

                  {/* Person 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label htmlFor="p1DobName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="p1DobName"
                        type="text"
                        value={name1}
                        onChange={(e) => setName1(e.target.value)}
                        placeholder="e.g. Rahul"
                        maxLength={40}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[44px] box-border"
                        required
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="dob1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Your Date of Birth
                      </label>
                      <input
                        id="dob1"
                        type="date"
                        value={dob1}
                        onChange={(e) => setDob1(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 min-h-[44px] box-border"
                        required
                      />
                    </div>
                  </div>

                  {/* Person 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label htmlFor="p2DobName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Partner&apos;s Name
                      </label>
                      <input
                        id="p2DobName"
                        type="text"
                        value={name2}
                        onChange={(e) => setName2(e.target.value)}
                        placeholder="e.g. Pooja"
                        maxLength={40}
                        className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[44px] box-border"
                        required
                      />
                    </div>
                    <div className="min-w-0">
                      <label htmlFor="dob2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Partner&apos;s Date of Birth
                      </label>
                      <input
                        id="dob2"
                        type="date"
                        value={dob2}
                        onChange={(e) => setDob2(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm text-slate-900 min-h-[44px] box-border"
                        required
                      />
                    </div>
                  </div>

                  {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-700 hover:to-indigo-700 active:scale-[0.99] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md min-h-[46px]"
                  >
                    <span>Calculate Birth Date Compatibility</span>
                    <Calendar className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Deterministic Life Path reduction · 100% Private in browser</span>
                  </div>
                </div>

                {/* Right Column: Numerology Triad Preview */}
                <div className="lg:col-span-5 bg-indigo-50/50 p-4 sm:p-5 rounded-2xl border border-indigo-100 space-y-3">
                  <div className="border-b border-indigo-100 pb-2">
                    <h3 className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                      Life Path Harmony Triads
                    </h3>
                    <p className="text-[11px] text-indigo-800">
                      Ancient Pythagorean number vibration groupings
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-white rounded-xl border border-indigo-100">
                      <span className="font-bold text-indigo-900 block">Triad 1-5-7 (Intellect & Freedom)</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">Driven by curious minds, leadership, and philosophical exploration.</p>
                    </div>

                    <div className="p-2.5 bg-white rounded-xl border border-indigo-100">
                      <span className="font-bold text-indigo-900 block">Triad 2-4-8 (Builders & Peacemakers)</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">Driven by dependability, security, structured loyalty, and dedication.</p>
                    </div>

                    <div className="p-2.5 bg-white rounded-xl border border-indigo-100">
                      <span className="font-bold text-indigo-900 block">Triad 3-6-9 (Creatives & Humanitarians)</span>
                      <p className="text-[11px] text-slate-500 mt-0.5">Driven by expressive joy, deep empathy, family devotion, and artistic soul.</p>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Wide Result Card */
          <div className="relative bg-gradient-to-b from-white via-rose-50/20 to-white rounded-3xl border-2 border-rose-200 shadow-xl overflow-hidden p-5 sm:p-7 md:p-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-500" />

            <div className="flex items-center justify-between border-b border-rose-100 pb-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase tracking-widest font-mono">
                <CalculateLoveLogo size={22} />
                <span>calculatelove.online</span>
              </div>
              <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full">
                DOB Life Path Certificate
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Names, Score, Actions */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold mb-2 shadow-xs">
                    <span>{name1}</span>
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span>{name2}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-1">
                    {result.harmonyStatus}
                  </h3>
                  <p className="text-xs text-rose-600 font-semibold mt-0.5">
                    {result.hinglishTagline}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-rose-50/90 to-white rounded-3xl border border-rose-200 shadow-inner">
                  <div className="relative flex items-center justify-center">
                    <svg className="w-36 h-36 sm:w-40 sm:h-40 transform -rotate-90">
                      <circle cx="80" cy="80" r="66" stroke="#ffe4e6" strokeWidth="12" fill="transparent" />
                      <circle
                        cx="80"
                        cy="80"
                        r="66"
                        stroke="#e11d48"
                        strokeWidth="12"
                        strokeDasharray={415}
                        strokeDashoffset={415 - (415 * result.score) / 100}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl sm:text-5xl font-extrabold text-slate-900 font-display tabular-nums">
                        {result.score}%
                      </span>
                      <span className="text-[10px] text-rose-600 font-bold uppercase tracking-widest mt-0.5">
                        Life Path Match
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-4 text-xs font-mono">
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-bold text-rose-800">
                      {name1}: Path {result.lp1}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 font-bold text-rose-800">
                      {name2}: Path {result.lp2}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleWhatsAppImageShare}
                    disabled={downloading}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Share DOB Card on WhatsApp</span>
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
                    <span>Test Another Birthday Match</span>
                  </button>
                </div>

                {notice && (
                  <div className="p-2.5 rounded-xl bg-slate-900 text-white text-[11px] text-center animate-in fade-in leading-relaxed">
                    {notice}
                  </div>
                )}
              </div>

              {/* Right Column: Archetypes & Reflection */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50/50 border border-amber-200/80 shadow-xs space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 shrink-0" />
                    <span>Numerology Ki Baat · Birth Harmony</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {result.hinglishSuggestion}
                  </p>
                  <div className="pt-2 border-t border-amber-200/60 flex items-start gap-1.5 text-[11px] text-amber-950 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{result.hinglishTip}</span>
                  </div>
                </div>

                {/* Life Path Archetypes Breakdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">{name1}</span>
                    <span className="font-extrabold text-slate-900 text-sm">Life Path {result.lp1}</span>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{result.meaning1}</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1">
                    <span className="text-[10px] text-slate-400 font-mono block uppercase">{name2}</span>
                    <span className="font-extrabold text-slate-900 text-sm">Life Path {result.lp2}</span>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">{result.meaning2}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-slate-600 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <Calendar className="w-3.5 h-3.5 text-rose-500" />
                    <span>Age Difference Between the Two Birth Dates</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {name1} and {name2} are {ageDifference(dob1, dob2).years} years, {ageDifference(dob1, dob2).months} months and {ageDifference(dob1, dob2).days} days apart. The age gap is shown here, but it does not change the score: the score comes only from the two Life Path numbers and the small date variation.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
                    <span>Pythagorean Reduction Principles</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Every date of birth reduces to a single root number from 1 to 9. Master numbers 11, 22 and 33 are reduced further to 2, 4 and 6, so the final Life Path is always 1 to 9. The score never goes below 72% and never reaches 99% or 100%.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-rose-500 bg-rose-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Use the{' '}
          <a href="#how-the-love-calculator-by-date-of-birth-works" className="text-rose-600 hover:underline font-semibold">
            free love calculator by date of birth
          </a>{' '}
          above: type two names and two birth dates, and you get a score from 72% to 98%, two Life Path numbers, and the age difference in years, months and days.
        </p>
      </blockquote>

      {/* Unique In-Depth Editorial Showcase & Guide Section */}
      <div className="mt-12 space-y-12">
        {/* Section 1: What is a love calculator by date of birth */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Calendar className="w-3.5 h-3.5 text-rose-600" />
              <span>The Basics</span>
            </div>
            <h2 id="what-is-a-love-calculator-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What is a love calculator by date of birth
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              This tool reads two birth dates and returns a compatibility score. It does not read names, faces or messages. It reads only the digits of the two dates, and from those digits it works out a Life Path number for each person. The two numbers are then compared, and the tool shows a score, the two Life Path numbers, and the age difference between the two birth dates.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A birth date holds only three things a calculator can read. The first is the two Life Path numbers, one from each date. The second is the two birth-day numbers, which come from the day of the month alone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The third is the gap between the dates, which is the age difference. Nothing else is in a date, and no honest calculator claims to read anything else from it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That makes it different from a name calculator, which reads letters, and from a birth-chart tool, which needs a time and a place. A date-of-birth calculator sits between them: it needs more than a name, but less than a full chart. It is also different from kundali matching, which reads the Moon and the planets from the birth details and scores the pair out of 36 gunas.
            </p>
          </div>
        </section>

        {/* Section 2: How the love calculator by date of birth works */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="how-the-love-calculator-by-date-of-birth-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How the love calculator by date of birth works
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Love calculator by date of birth tools work in three steps. First, each birth date is reduced to a Life Path number from 1 to 9. Second, the two Life Path numbers are compared against a harmony list. Third, a small variation is added from the two dates themselves, so two pairs with the same Life Path numbers can still get different scores.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>Enter two names and two birth dates. The names are labels only; the score comes from the dates.</li>
            <li>The tool adds up all the digits of each birth date and reduces the total to a single number from 1 to 9. That is the Life Path number.</li>
            <li>The two Life Path numbers are compared. If they are directly harmonious, the score starts at 84. If not, it starts at 72.</li>
            <li>A small number from 0 to 14 is added, worked out from the two dates together. The score is capped at 98, so it never goes above 98 and never below 72.</li>
          </ol>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-white/20 rounded-2xl overflow-hidden">
              <caption className="sr-only">The four steps of the date-of-birth calculation and what each one produces</caption>
              <thead>
                <tr className="bg-white/10 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Step</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What happens</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Result</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">1</td>
                  <td className="px-4 py-2 text-slate-300">Add the digits of each birth date</td>
                  <td className="px-4 py-2 text-slate-300">Two Life Path numbers, 1 to 9</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">2</td>
                  <td className="px-4 py-2 text-slate-300">Compare the two Life Path numbers</td>
                  <td className="px-4 py-2 text-slate-300">84 if harmonious, 72 if not</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">3</td>
                  <td className="px-4 py-2 text-slate-300">Add the small variation from the two dates</td>
                  <td className="px-4 py-2 text-slate-300">0 to 14 extra points</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">4</td>
                  <td className="px-4 py-2 text-slate-300">Cap the total</td>
                  <td className="px-4 py-2 text-slate-300">Final score from 72% to 98%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Take Rahul, born 14 August 1995, and Priya, born 22 March 1997. Add the digits of Rahul&apos;s date: 1 + 4 + 0 + 8 + 1 + 9 + 9 + 5 = 37, then 3 + 7 = 10, then 1 + 0 = 1. Rahul is Life Path 1. Priya&apos;s digits total 33, which this tool reduces to 6.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Life Path 1 is harmonious with 1, 5, 7 and 3, but not with 6, so the pair starts at 72 and the small date variation adds 11. Rahul and Priya score 83%. The age difference between them is 1 year, 7 months and 8 days.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Aarav, born 10 May 1998, and Diya, born 2 November 2000, are both Life Path 6. Aarav&apos;s digits total 33, which reduces to 6, and Diya&apos;s total 6. The same number on both sides is directly harmonious, so the pair starts at 84 and the date variation adds 9.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Aarav and Diya score 93%. Their age difference is 2 years, 5 months and 23 days.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Three things about this tool are worth knowing before you use it. First, the score never goes below 72% and never reaches 99% or 100%, because the method starts at 84 or 72 and adds at most 14. Second, the names you type do not change the score at all; they are labels on the result.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Third, the age difference is shown on the result, but it does not change the score either. The score comes only from the two Life Path numbers and the small date variation.
            </p>
          </div>
        </section>

        {/* Section 3: What your score means */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Reading the Result</span>
            </div>
            <h2 id="what-your-score-means" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What your score means
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A love calculator by date of birth score is always between 72% and 98%, so the bands are closer together than on calculators that run from 0% to 100%. A score in the 90s means the two Life Path numbers are directly harmonious and the date variation is high. A score in the 80s usually means a harmonious pair with a smaller variation, or a non-harmonious pair with a large one. A score in the 70s means the two numbers are not directly harmonious and the variation is small.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Score bands and what each one usually means</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it usually means</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">90% to 98%</td>
                  <td className="px-4 py-2 text-slate-700">The two Life Path numbers are directly harmonious and the date variation is high</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">84% to 89%</td>
                  <td className="px-4 py-2 text-slate-700">The two Life Path numbers are directly harmonious (scores of 84% to 86% can also come from a non-harmonious pair with a large variation)</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">72% to 83%</td>
                  <td className="px-4 py-2 text-slate-700">The two Life Path numbers are not directly harmonious</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The overlap matters. A score of 85% can come from a harmonious pair with a variation of 1, or from a non-harmonious pair with a variation of 13. So the number alone does not tell you which it is.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Read the two Life Path numbers on the result to see whether the pair is harmonious or not, and read the meanings in the next section to see where the two numbers agree and where they rub. Two people with the same Life Path number always sit in the harmonious band, because every number lists itself as harmonious.
            </p>
          </div>
        </section>

        {/* Section 4: Life Path numbers and compatibility */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Life Path Archetypes (1 to 9)</span>
            </div>
            <h2 id="life-path-numbers-and-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Life Path numbers and compatibility
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each Life Path number has a character of its own. The 1 is the leader, direct and independent. The 2 is the partner, patient and careful. The 3 is the talker, bright and expressive.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 4 is the builder, steady and practical. The 5 is the wanderer, restless and curious. The 6 is the carer, warm and responsible. The 7 is the thinker, quiet and deep.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 8 is the achiever, driven and organised. The 9 is the giver, kind and idealistic. No number is better than another; each one wants different things from a relationship.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Each Life Path number, its character, and the numbers it is directly harmonious with</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Life Path</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Character</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Directly harmonious with</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Leader, direct, independent</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1, 3, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Partner, patient, careful</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2, 4, 6, 8</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Talker, bright, expressive</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1, 3, 5, 6, 9</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Builder, steady, practical</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2, 4, 7, 8</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Wanderer, restless, curious</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1, 3, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Carer, warm, responsible</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2, 3, 6, 8, 9</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Thinker, quiet, deep</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1, 4, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Achiever, driven, organised</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2, 4, 6, 8</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">Giver, kind, idealistic</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3, 6, 9</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Numerologists group these nine numbers into three families that understand each other naturally. The 1, 5 and 7 are the free spirits: independent, curious and hungry for change. The 2, 4 and 8 are the builders: steady, practical and focused on results.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 3, 6 and 9 are the creatives: warm, expressive and driven by feeling. A pair from the same family usually finds the other easy to read, while a pair from different families has to learn the other&apos;s language.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The most compatible pairings, ranked by agreement among three published guides, are 1 and 5, 2 and 8, 3 and 5, 5 and 7, and 6 and 9. Two people with the same Life Path number are called a mirror pairing: their strengths double, and so do their blind spots, because neither partner has the outside view that would catch the shared pattern. About 9.86% of random pairs share a Life Path number. A love calculator by date of birth uses these harmony lists to set the starting score, and the lists are symmetric: if 8 lists 6, 6 lists 8, so the score never depends on which person is entered first.
            </p>
          </div>
        </section>

        {/* Section 5: Birth number vs Life Path number */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <BookOpen className="w-3.5 h-3.5 text-purple-600" />
              <span>Two Numbers, One Date</span>
            </div>
            <h2 id="birth-number-vs-life-path-number" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Birth number vs Life Path number
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The birth number and the Life Path number both come from your birth date, but they are not the same number. The birth number comes only from the day of the month you were born. In Indian numerology it is called the Mulank.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Life Path number comes from the whole date: the day, the month and the year. In Indian numerology it is called the Bhagyank, or destiny number.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Birth number compared with Life Path number</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">From</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Indian name</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it shows</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Birth number</td>
                  <td className="px-4 py-2 text-slate-700">Day of the month only</td>
                  <td className="px-4 py-2 text-slate-700">Mulank</td>
                  <td className="px-4 py-2 text-slate-700">Your day-to-day style</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Life Path number</td>
                  <td className="px-4 py-2 text-slate-700">Full date (day, month, year)</td>
                  <td className="px-4 py-2 text-slate-700">Bhagyank</td>
                  <td className="px-4 py-2 text-slate-700">Your longer life direction</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Someone born on 23 July 1994 has birth number 5, from 2 + 3, and Life Path 8, from 2 + 3 + 7 + 1 + 9 + 9 + 4 = 35, then 3 + 5 = 8. The two numbers can point in different directions: a birth number of 5 wants freedom and change, while a Life Path of 8 wants results and control. The day-of-birth number as a separate influence was set out by Dr. Juno Jordan in The Romance of Numbers (1952), and the Life Path traces back to Pythagoras of Samos, who lived around 570 to 495 BCE.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This tool uses the Life Path number, not the birth number, because the Life Path comes from the whole date and is the number most compatibility guides compare. The birth number is still worth knowing: it is said to show more strongly in the early years of life, while the Life Path takes over with age. If your birth number and your Life Path number disagree, read both meanings and see which one feels closer to how you act.
            </p>
          </div>
        </section>

        {/* Section 6: Zodiac signs by birth date */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sun className="w-3.5 h-3.5 text-amber-600" />
              <span>Sun Signs</span>
            </div>
            <h2 id="zodiac-signs-by-birth-date" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac signs by birth date
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A birth date also gives a Sun sign, and many people check zodiac compatibility before they check numbers. The Sun sign comes from the day and month alone: the year does not matter, because the Sun returns to the same place in the sky at the same time each year. A love calculator by date of birth astrology reading uses the Sun sign as a second layer, after the Life Path number.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={dobImage}
              alt="Mystical celestial calendar wheel with astrological constellations and sacred geometry charts"
              className="w-full h-auto"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Sun signs and their dates</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Sun sign</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Aries</td>
                  <td className="px-4 py-2 text-slate-700">March 21 to April 19</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Taurus</td>
                  <td className="px-4 py-2 text-slate-700">April 20 to May 20</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Gemini</td>
                  <td className="px-4 py-2 text-slate-700">May 21 to June 20</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Cancer</td>
                  <td className="px-4 py-2 text-slate-700">June 21 to July 22</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Leo</td>
                  <td className="px-4 py-2 text-slate-700">July 23 to August 22</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Virgo</td>
                  <td className="px-4 py-2 text-slate-700">August 23 to September 22</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Libra</td>
                  <td className="px-4 py-2 text-slate-700">September 23 to October 22</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">October 23 to November 21</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">November 22 to December 21</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">December 22 to January 19</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">January 20 to February 18</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Pisces</td>
                  <td className="px-4 py-2 text-slate-700">February 19 to March 20</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The dates above are the standard tropical dates, and they are the ones most calculators use. Two things are worth knowing. First, the boundary days shift by about a day from year to year: in 2026 the Sun entered Aries on March 20, not March 21, so a birthday on a boundary day can belong to either side depending on the year.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Second, the Sun sign is only one layer. The Moon changes sign about every two and a half days, and the rising sign changes about every two hours, so a full picture needs the birth time and place as well. For the full picture, read our guide to{' '}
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
          </div>
        </section>

        {/* Section 7: Kundali matching by date of birth */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Moon className="w-3.5 h-3.5 text-rose-600" />
              <span>The Traditional Check</span>
            </div>
            <h2 id="kundali-matching-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Kundali matching by date of birth
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              In India, many families check kundali matching before a marriage, and the date of birth is the starting point. Kundali matching, also called Guna Milan or Ashtakoot, compares the birth charts of two people and scores the pair out of 36 gunas. It uses the exact date, time and place of birth to place the Moon and the planets. Matching by name alone is used only when the birth details are not available.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The eight kootas of Guna Milan, their points, and what each one checks</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Varna</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Social and spiritual level</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Vashya</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction and control</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Tara</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Health and well-being of the pair</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Yoni</td>
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Physical and sexual compatibility</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Graha Maitri</td>
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Friendship between the Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Gana</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Temperament and behaviour</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Bhakoot</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Prosperity and family life</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Nadi</td>
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Health of children and the family line</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Eighteen is the traditional minimum score: 18 to 24 is read as average, 25 to 32 as good, and 33 to 36 as excellent. Gana, Bhakoot and Nadi alone hold 21 of the 36 points, so a couple can score well on the first five kootas and still fall under 18 if Bhakoot and Nadi both come out at zero. That is why a kundali match can look strong on the surface and still be called a poor match.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kundali matching is the marriage check, while this tool is the quick check. A date-of-birth calculator gives a Life Path score in seconds and needs only two dates. A kundali match needs the full birth details and is read by an astrologer.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If the two disagree, that does not mean one is wrong: they are measuring different things, one from numbers and one from the planets. Use the quick score for fun and for a first look, and use kundali matching when the family wants the traditional reading.
            </p>
          </div>
        </section>

        {/* Section 8: Age difference */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Calendar className="w-3.5 h-3.5 text-rose-600" />
              <span>Age Gap &amp; Birth Dates</span>
            </div>
            <h2 id="age-difference" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Age difference
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A love calculator by date of birth also shows the age difference between the two birth dates, in years, months and days. That number answers a different question from the score: not how well two numbers get on, but how far apart in life the two people are. People who search for whats the age difference between two birthdays usually want that number, and this tool gives it on the same result as the score.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={ageGapCalendarsImage}
              alt="Two wall calendars with birthdays circled in rose and indigo, showing the age gap between two birth dates"
              className="w-full h-auto"
              loading="lazy"
              width={1200}
              height={675}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Age gap and divorce likelihood compared with same-age couples, from the Emory 2014 study</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Age gap</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Divorce likelihood vs same-age couples (Emory, 2014)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1 year</td>
                  <td className="px-4 py-2 text-slate-700">About 3% higher</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5 years</td>
                  <td className="px-4 py-2 text-slate-700">About 18% higher</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">10 years</td>
                  <td className="px-4 py-2 text-slate-700">About 39% higher</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">20 years</td>
                  <td className="px-4 py-2 text-slate-700">About 95% higher</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The average spousal age gap in India is about 4.1 years, from electoral-roll data on nearly 70 million couples, with a median of 3 years and the husband older nearly 90% of the time. National Family Health Survey data put the average at 4.5 to 4.6 years, down from 5.2 years for marriages in 2001-05 and 7 years for marriages in 1956-60. The United States average is 2.3 years. So an age gap of 4 years is ordinary in India and large in the United States, and the same number means something different in each place.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The half-your-age-plus-seven rule is the saying people quote when they want a quick answer. Take your age, divide it by two, and add seven: that is the youngest partner the rule allows. Double your age minus seven, and that is the oldest.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The rule first appeared in print in Frederick Locker-Lampson&apos;s Patchwork (1879) and Max O&apos;Rell&apos;s Her Royal Highness Woman (1901). It is a social saying, not a law, and a 2001 study found its minimum roughly matched men&apos;s stated youngest-partner preferences but did not describe women&apos;s answers well. Indian law sets minimum marriage ages of 21 for men and 18 for women, and sets no maximum age gap.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An age difference calculator online does the same subtraction this tool does, and an age difference calculator by birthday works the same way: it subtracts one birth date from the other. An age difference calculator for dating adds the half-plus-seven rule on top. The number is simple to get. What is hard is deciding how much it matters, and that is a question no calculator can answer for you.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200 max-w-md">
            <img
              src={ageGapTimelineImage}
              alt="A paper timeline ribbon with two gold stars marking two birthdays, with candles and a small cake"
              className="w-full h-auto"
              loading="lazy"
              width={1200}
              height={1800}
            />
          </div>
        </section>

        {/* Section 9: Love calculator by name and date of birth */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Heart className="w-3.5 h-3.5 text-indigo-600" />
              <span>Two Tools, Two Methods</span>
            </div>
            <h2 id="love-calculator-by-name-and-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love calculator by name and date of birth
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Some people want a love calculator by name and date of birth, with both the names and the dates in the same tool. This site has both tools, and they work differently. The date-of-birth tool reads the digits of the two birth dates and returns a Life Path score.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The name tool reads the letters of the two names. A love calculator name and birthday search can mean either one, so it helps to know which tool you are using.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The two tools can give the same couple very different scores, and that is not a mistake. The name tool reads letters, so it changes when a nickname or a spelling changes. A love calculator by date of birth reads digits, so it never changes: the same two birth dates always give the same score.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you want a result that stays put, use the date tool. If you want a result that plays with names, use the name tool. Neither one is more true than the other; they are two different games with the same question.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An online love calculator by date of birth and name combines the two: it asks for the names and the dates, and it reads both. On this site, the names are labels on the date-of-birth result, so adding a name does not change the score. If a tool claims to read both the letters and the digits, ask how much each one counts, because a tool that hides its method is harder to trust than one that shows it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love calculator and a compatibility test are not quite the same thing. A love calculator gives a single score, usually a percentage. A compatibility test checks the parts: how you talk, how you argue, how you spend money, how you show love. This site has other tools as well, including a{' '}
              <a
                href="/love-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                love calculator
              </a>
              , a FLAMES calculator and a kundali matching tool, for people who want a second opinion from a different method.
            </p>
          </div>
        </section>

        {/* Section 10: Is a love calculator by date of birth accurate? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>The Honest Answer</span>
            </div>
            <h2 id="is-a-love-calculator-by-date-of-birth-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is a love calculator by date of birth accurate?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The honest answer is no, not in the way a weather forecast is accurate. There is no scientific evidence that astrology or numerology predicts how well two people will get on. A 2020 study by psychologists Samantha Joel, Paul Eastwick and Eli Finkel, across 43 datasets and more than 11,000 couples, found that models could predict a person&apos;s general tendency to like anyone fairly well, but could barely predict the unique chemistry between two particular people. That is the gap no calculator can close.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Pros and cons of a love calculator by date of birth</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pros</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Cons</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Free and instant; needs only two birth dates</td>
                  <td className="px-4 py-2 text-slate-700">No scientific evidence behind the score</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">The same dates always give the same score</td>
                  <td className="px-4 py-2 text-slate-700">The score never goes below 72% or above 98%</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Shows the age difference and the two Life Path numbers</td>
                  <td className="px-4 py-2 text-slate-700">Names do not change the score, even though the form asks for them</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">A fun first look at a couple</td>
                  <td className="px-4 py-2 text-slate-700">Cannot measure real chemistry, communication or trust</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              So why do the results feel right? Part of it is the Barnum effect: the tendency to find personal meaning in statements that are general enough to fit almost anyone. A reading that says &apos;you value freedom but want commitment&apos; feels personal, and it would fit most people.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Part of it is that the Life Path meanings are broad enough to be true of many people. A real love calculator by date of birth does not exist in the scientific sense, and any tool that claims otherwise is selling certainty it does not have.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The verdict is simple. Use this tool as a first look and a bit of fun, not as a decision. If the score is high, enjoy it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If it is low, read the two Life Path meanings and see whether the friction it names is real. Then talk to your partner, because no number can do that part for you.
            </p>
          </div>
        </section>

        {/* Section 11: Love calculator by date of birth in Hindi and Tamil */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>In Other Languages</span>
            </div>
            <h2 id="love-calculator-by-date-of-birth-in-hindi-and-tamil" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love calculator by date of birth in Hindi and Tamil
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Love calculators by date of birth are published in Hindi and Tamil as well as English, and the arithmetic is the same in every language. The calculation uses only the digits of the two birth dates, never the language of the names, so a Hindi or Tamil version gives the same score for the same two dates. What changes is the wording: the Life Path meanings and the score bands are translated, and Indian versions often add kundali matching as a second check.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This site&apos;s tool works with any names and any dates, in any script. Type the names in English, Hindi or Tamil, and the result is the same, because the names are labels and the score comes from the dates. The same tool works in tamil, in Hindi and in English, with the same digits and the same score.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you are looking for a Hindi or Tamil version, this tool gives the same reading, and the kundali matching section above is the traditional Indian check to pair with it.
            </p>
          </div>
        </section>

        {/* Section 12: Does birth time matter? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              <span>Time vs Date</span>
            </div>
            <h2 id="does-birth-time-matter" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Does birth time matter?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              For a love calculator by date of birth and time, the answer is no: numerology reads the date alone, so the hour and minute change nothing in this tool. The Life Path number comes from the digits of the full date, and the time is not part of the sum. That is why the form asks for two birth dates and not two birth times.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A full birth chart is different. The rising sign changes about every two hours, so a{' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                birth chart calculator
              </a>{' '}
              needs the exact birth time and place, and the Moon moves about 13 degrees a day, so the time matters for a precise Moon sign. For nakshatra and Moon-sign matching, the date alone is usually enough, while the ascendant needs the exact birth time and place. So the time matters for a chart, but not for a date-of-birth calculator.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="love-calculator-by-date-of-birth" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['love-compatibility-by-date-of-birth', 'how-love-calculator-works']} />
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
