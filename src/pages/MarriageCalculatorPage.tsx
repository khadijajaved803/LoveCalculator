import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { calculateMarriagePreference } from '../lib/calculatorEngine';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import { CalculateLoveLogo } from '../components/CalculateLoveLogo';
import { CalculationLoader } from '../components/CalculationLoader';
import {
  Gem,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Copy,
  Check,
  Download,
  Lightbulb,
  Heart,
} from 'lucide-react';
import weddingImage from '../assets/images/wedding_hands_harmony_1792219742165.webp';
import loveOrArrangedWeddingImage from '../assets/images/love-or-arranged-marriage-calculator-wedding.webp';
import loveOrArrangedKundliImage from '../assets/images/love-or-arranged-marriage-calculator-kundli.webp';

interface Props {
  onNavigate: (path: string) => void;
}

/**
 * How the courtship time feeds the score. The engine takes adventureStyle and
 * communication (both 1 to 5) and folds them into the love side of the split,
 * so a longer courtship genuinely raises the love percentage. The default
 * '1-2 Years' keeps the exact values the old page hardcoded (3 and 4), so
 * the default result is unchanged. 'Family Match Intro' keeps the personal
 * courtship weight low, because the match was introduced through family.
 */
const COURTSHIP_SETTINGS: Record<string, { adventureStyle: number; communication: number }> = {
  'Just Met': { adventureStyle: 2, communication: 2 },
  '< 1 Year': { adventureStyle: 3, communication: 3 },
  '1-2 Years': { adventureStyle: 3, communication: 4 },
  '3+ Years': { adventureStyle: 4, communication: 5 },
  'Family Match Intro': { adventureStyle: 1, communication: 2 },
};

export const MarriageCalculatorPage: React.FC<Props> = ({ onNavigate }) => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [relationshipDuration, setRelationshipDuration] = useState('1-2 Years');
  const [familyPriority, setFamilyPriority] = useState(3);

  const [result, setResult] = useState<ReturnType<typeof calculateMarriagePreference> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  const websiteUrl = 'https://calculatelove.online';
  const courtship = COURTSHIP_SETTINGS[relationshipDuration] ?? COURTSHIP_SETTINGS['1-2 Years'];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) {
      setError('Please provide names for both partners.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setName1('');
    setName2('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const getMarriageCardOptions = () => {
    if (!result) throw new Error('No result');
    return {
      type: 'marriage' as const,
      names: result.names,
      score: result.lovePercentage,
      tagline: result.hinglishTagline,
      suggestion: result.hinglishSuggestion,
      tip: result.hinglishTip,
      details: `Love Marriage: ${result.lovePercentage}% · Arranged: ${result.arrangedPercentage}%`,
    };
  };

  const triggerDownload = (blob: Blob) => {
    if (!result) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Marriage-Alignment-${result.names.person1}-${result.names.person2}.png`;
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
      const blob = await generateCardImageBlob(getMarriageCardOptions());
      const file = new File([blob], `${result.names.person1}-${result.names.person2}-marriage-card.png`, {
        type: 'image/png',
      });

      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${result.names.person1} & ${result.names.person2} Marriage Alignment`,
          text: `Check out our marriage compatibility card! Test free at: ${websiteUrl}`,
        });
      } else {
        triggerDownload(blob);
        tryCopyImageBlob(blob);
        setNotice('Marriage card downloaded & copied! Paste (Ctrl+V) directly in your WhatsApp chat.');
        setTimeout(() => {
          window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out our Marriage Compatibility Card! Test free at: ${websiteUrl}`)}`;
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
      const blob = await generateCardImageBlob(getMarriageCardOptions());
      triggerDownload(blob);
      setNotice('Marriage certificate card downloaded!');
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
      const blob = await generateCardImageBlob(getMarriageCardOptions());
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
      question: 'What does a love or arranged marriage calculator do?',
      answer:
        'A love or arranged marriage calculator takes your names, courtship time and family priority and returns a love percentage and an arranged percentage. The gap between the two numbers shows which way your reading leans. It is a first answer, not a full kundli reading, and a close result means your chart carries both.',
    },
    {
      question: 'Is a love or arranged marriage calculator accurate?',
      answer:
        'It is accurate about direction and silent about detail. It can show whether your reading leans towards love or arranged, but it cannot name the person you will marry or guarantee an outcome. A calculator built on names, courtship time and family priority alone is less accurate than a full chart reading with your birth time, because only the full chart can fix the lagna and read the Navamsa.',
    },
    {
      question: 'Can astrology predict love or arranged marriage by date of birth?',
      answer:
        'Yes, love or arranged marriage astrology by date of birth reads the 5th and 7th houses from the birth chart, and the link between them shows the leaning. A reading by date of birth alone, without a time, can only read the Moon sign and the planets. A reading by date of birth and time can cast the full kundli and fix the lagna.',
    },
    {
      question: 'How can I know if my marriage will be love or arranged?',
      answer:
        'The direct way is to check the 5th and 7th houses in your kundli: find the two lords, see how they connect, and confirm the link in the Navamsa. The quick way is to use the calculator on this page, which gives both numbers from your names, courtship time and family priority. In Roman Hindi the question is asked as love marriage hogi ya arrange kaise jane.',
    },
    {
      question: 'Which planet is responsible for love marriage?',
      answer:
        'Venus is the planet most responsible for love marriage, especially Venus in the 5th, 7th or 11th house. Mars supplies the courage to act, Rahu points outside the expected circle, and the Moon adds the emotional side. Jupiter and Saturn lean a chart towards arranged marriage instead.',
    },
    {
      question: 'What is the love marriage yoga in kundli?',
      answer:
        'The love marriage yoga is a link between the 5th lord and the 7th lord, in four forms: the two lords exchange houses, one lord sits in the other\u2019s house, the two lords sit together, or the two lords aspect each other. The exchange is read as the strongest form, and the link must also appear in the Navamsa to be confirmed.',
    },
    {
      question: 'Does the calculator work by name for girl and boy both?',
      answer:
        'Yes, it works by name for girl and by name for boy the same way, because the reading uses the names, courtship time and family priority you enter. You can use this calculator by name free, without signing up, and the same check is searched by name in Hindi, by name in Tamil, by name in Marathi, by name in Telugu and by name in Kannada.',
    },
    {
      question: 'Can I check love or arranged marriage by palm?',
      answer:
        'Yes, a calculator by palm reads the marriage line on the Mount of Mercury below the little finger, and a fine line climbing from the Mount of the Moon to the Fate line is the classic sign of a love marriage. Palmistry is a folk method, and it cannot replace a kundli reading.',
    },
    {
      question: 'What is jathaka porutham?',
      answer:
        'Jathaka porutham is the South Indian matching system that compares the bride-side and groom-side birth stars across ten checks, called poruthams. Tradition looks for at least 6 of 10 with Rajju and Vedha met. It measures whether two charts fit, not whether the marriage will be love or arranged.',
    },
    {
      question: 'What should I do if my family opposes my love marriage?',
      answer:
        'Talk to them, and let them meet the person over time, because the marriages that happen despite opposition are almost always the ones where the family was persuaded rather than defeated. An astrologer can name the period when Jupiter moves through the 4th or 9th house, and families often soften then, but the change itself comes from meeting the person and earning trust over time.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Love or Arranged Marriage Calculator: Love Marriage Astrology',
    'url': 'https://calculatelove.online/love-or-arranged-marriage-calculator/',
    'description': 'Love or arranged marriage calculator: kundli, date of birth and name reading for love or arranged marriage.',
    'applicationCategory': 'EntertainmentApplication',
    'operatingSystem': 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Love or Arranged Marriage Calculator: Love Marriage Astrology"
        description="Love or arranged marriage calculator: kundli, date of birth and name reading for love or arranged marriage."
        canonicalPath="/love-or-arranged-marriage-calculator/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Marriage Match' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-3 border border-purple-200">
          <Gem className="w-3.5 h-3.5 text-purple-600" />
          <span>Shaadi &amp; Marriage Alignment Test</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Love or Arranged Marriage Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Will your marriage be a love marriage or an arranged marriage? It is the question almost every young person in India asks at some point, and a love or arranged marriage calculator gives a first answer in under a minute, because you enter two names, how long you have known each other, and how much weight your family carries, and the calculator returns two numbers, a love percentage and an arranged percentage. The gap between the two numbers is the answer, since a wide gap means the reading leans clearly one way and a narrow gap means your chart carries both, and the marriage that follows is often the one in between, a love-cum-arranged marriage where you find the person and the families then agree. This page explains how the reading works, what your kundli actually decides, and what to do with the result, covering the 5th and 7th house yoga, the planets that push a chart towards love or towards arrangement, Guna Milan, jathaka porutham, palm lines and the remedies people use when the answer is not the one they hoped for.
        </p>
      </div>

      {/* Wide Calculator Dashboard (Width-Optimized Desktop, Clean Stacked Mobile) */}
      <div className="w-full mb-8 sm:mb-10">
        {isCalculating ? (
          <CalculationLoader
            name1={name1}
            name2={name2}
            type="marriage"
            onComplete={() => {
              const res = calculateMarriagePreference(name1, name2, {
                familyPriority,
                socialCircle: 3,
                adventureStyle: courtship.adventureStyle,
                communication: courtship.communication,
              });
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-purple-200 shadow-lg p-4 sm:p-6 md:p-7 pb-5 sm:pb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 via-rose-500 to-amber-400" />

            <form onSubmit={handleCalculate} className="space-y-4 sm:space-y-5">
              {/* Row 1: Names */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3.5">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 font-display">
                      Enter Couple Details
                    </h2>
                    <p className="text-xs text-slate-500">
                      Two names, courtship time and family priority in, two percentages out. A first direction, not a kundli reading.
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-purple-800 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                    <Sparkles className="w-3 h-3 text-purple-600" />
                    <span>Matrimonial Balance</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="mName1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name
                    </label>
                    <input
                      id="mName1"
                      type="text"
                      value={name1}
                      onChange={(e) => setName1(e.target.value)}
                      placeholder="e.g. Siddharth"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 min-h-[42px] box-border"
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="mName2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Partner&apos;s Name
                    </label>
                    <input
                      id="mName2"
                      type="text"
                      value={name2}
                      onChange={(e) => setName2(e.target.value)}
                      placeholder="e.g. Neha"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 min-h-[42px] box-border"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Marriage Dynamics & Alignment (2 columns across width) */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-purple-50/40 border border-purple-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Relationship Duration */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="mDurationSelect" className="block text-[11px] font-bold text-purple-950 uppercase tracking-wider">
                        Relationship Duration
                      </label>
                      <span className="text-[10px] text-purple-800 hidden sm:inline">Courtship time</span>
                    </div>

                    {/* Mobile Dropdown (space-saving) */}
                    <div className="block sm:hidden">
                      <select
                        id="mDurationSelect"
                        value={relationshipDuration}
                        onChange={(e) => setRelationshipDuration(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:border-purple-500 min-h-[42px]"
                      >
                        {['Just Met', '< 1 Year', '1-2 Years', '3+ Years', 'Family Match Intro'].map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Desktop Pills */}
                    <div className="hidden sm:flex flex-wrap gap-1.5">
                      {['Just Met', '< 1 Year', '1-2 Years', '3+ Years', 'Family Match Intro'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setRelationshipDuration(d)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all min-h-[34px] ${
                            relationshipDuration === d
                              ? 'bg-purple-600 text-white font-bold shadow-xs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed mt-3">
                      A longer courtship raises the love side of the reading. A family-introduced match starts lower, because the personal courtship has only just begun.
                    </p>
                  </div>

                  {/* Family Involvement Priority Slider */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="text-[11px] font-bold text-purple-950 uppercase tracking-wider">
                          Family Involvement Priority
                        </label>
                        <span className="text-xs text-purple-700 font-bold bg-white px-2 py-0.5 rounded-full border border-purple-200">
                          {familyPriority === 5 ? 'Family-First 🏡' : familyPriority >= 3 ? 'Balanced ⚖️' : 'Autonomous 🕊️'}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={familyPriority}
                        onChange={(e) => setFamilyPriority(Number(e.target.value))}
                        className="w-full accent-purple-600 cursor-pointer my-2"
                      />
                      <div className="flex justify-between text-[10px] text-slate-500">
                        <span>Autonomous 🕊️</span>
                        <span>50-50 Balance ⚖️</span>
                        <span>Family Guidance 🏡</span>
                      </div>
                    </div>

                    <div className="p-3 bg-white/80 rounded-xl border border-purple-100 text-xs text-slate-600 mt-3">
                      <p className="text-[11px] leading-relaxed">
                        This tool does not cast a kundli. It cannot read Rahu, Manglik dosha, the Navamsa, or family agreement. It gives a first direction, and a full chart reading is the next step.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {error && <p className="text-xs text-rose-600 font-medium text-center">{error}</p>}

              {/* Row 3: Action Button AT THE VERY END of all inputs */}
              <div className="pt-2 flex flex-col items-center">
                <button
                  type="submit"
                  className="w-full max-w-md py-3.5 px-8 rounded-2xl bg-purple-600 hover:bg-purple-700 active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md shadow-purple-600/20 min-h-[48px]"
                >
                  <span>Analyze Marriage Alignment</span>
                  <Gem className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 mt-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Deterministic formula · 100% private in your browser</span>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* Wide Result Card */
          <div className="relative bg-gradient-to-b from-white via-purple-50/20 to-white rounded-3xl border-2 border-purple-200 shadow-xl overflow-hidden p-5 sm:p-7 md:p-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 via-rose-500 to-amber-400" />

            <div className="flex items-center justify-between border-b border-purple-100 pb-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-800 uppercase tracking-widest font-mono">
                <CalculateLoveLogo size={22} />
                <span>calculatelove.online</span>
              </div>
              <span className="text-[10px] bg-purple-100 text-purple-900 font-bold px-2.5 py-0.5 rounded-full">
                Marriage Alignment Certificate
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Names, Dual Gauge, Actions */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-semibold mb-2 shadow-xs">
                    <span>{result.names.person1}</span>
                    <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
                    <span>{result.names.person2}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-1">
                    {result.outlook}
                  </h3>
                  <p className="text-xs text-purple-700 font-medium mt-0.5">
                    {result.hinglishTagline}
                  </p>
                </div>

                {/* Dual Probability Display */}
                <div className="p-5 rounded-2xl bg-purple-50/70 border border-purple-200 space-y-3">
                  <h4 className="text-xs font-bold text-purple-950 uppercase tracking-wider text-center">
                    Marriage Path Probability
                  </h4>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-700 font-medium">❤️ Love Marriage Probability</span>
                      <span className="font-bold text-purple-900 tabular-nums">{result.lovePercentage}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-rose-500 to-purple-600 rounded-full" style={{ width: `${result.lovePercentage}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-700 font-medium">🏡 Arranged Marriage Probability</span>
                      <span className="font-bold text-amber-900 tabular-nums">{result.arrangedPercentage}%</span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-slate-200 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-purple-500 rounded-full" style={{ width: `${result.arrangedPercentage}%` }} />
                    </div>
                  </div>

                  {Math.abs(result.lovePercentage - result.arrangedPercentage) <= 10 ? (
                    <p className="text-[11px] text-purple-900 leading-relaxed pt-2 border-t border-purple-200/70">
                      <span className="font-bold">Love-cum-arranged.</span> The two numbers are close, so this is not a lean at all. Your reading carries both, and the marriage that follows is often the one in between: you find the person and the families then agree.
                    </p>
                  ) : (
                    <p className="text-[11px] text-slate-600 leading-relaxed pt-2 border-t border-purple-200/70">
                      The gap is wide enough to call it a lean towards {result.lovePercentage > result.arrangedPercentage ? 'love' : 'arranged'}, but it is still a first direction, not a verdict.
                    </p>
                  )}
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={handleWhatsAppImageShare}
                    disabled={downloading}
                    className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Share Marriage Card on WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadImage}
                      disabled={downloading}
                      className="py-2.5 px-3 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-purple-200 min-h-[40px]"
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
                    <span>Test Another Match</span>
                  </button>
                </div>

                {notice && (
                  <div className="p-2.5 rounded-xl bg-slate-900 text-white text-[11px] text-center animate-in fade-in leading-relaxed">
                    {notice}
                  </div>
                )}
              </div>

              {/* Right Column: Salah, What the calculator read, Pillars, Advice */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-rose-50/50 border border-amber-200/80 shadow-xs space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 shrink-0" />
                    <span>Shaadi Ki Salah &amp; Marriage Guidance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {result.hinglishSuggestion}
                  </p>
                  <div className="pt-2 border-t border-amber-200/60 flex items-start gap-1.5 text-[11px] text-amber-950 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{result.hinglishTip}</span>
                  </div>
                </div>

                {/* What the calculator read */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-purple-200/80 shadow-2xs space-y-2.5">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    What the Calculator Read
                  </h4>
                  <ul className="list-disc space-y-1.5 pl-5 text-xs text-slate-600 leading-relaxed">
                    <li>
                      <span className="font-semibold text-slate-800">Names:</span> the two names set the base through a name hash. The same names with the same details always give the same answer.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">Courtship:</span> {relationshipDuration}. A longer courtship raises the love side of the reading.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">Family priority:</span> {familyPriority} of 5. The higher it is, the more weight the arranged side carries.
                    </li>
                    <li>
                      <span className="font-semibold text-slate-800">Not read:</span> no birth date, no birth time, no kundli. This tool does not cast a chart, so it cannot read Rahu, Manglik dosha, the Navamsa, or family agreement.
                    </li>
                  </ul>
                </div>

                {/* 2 Marriage Pillars */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-purple-200/80 shadow-2xs space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Matrimonial Readiness Indicators
                  </h4>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">🏡 Family Harmony &amp; Tradition</span>
                      <span className="font-bold text-purple-900 tabular-nums">{result.arrangedPercentage}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-purple-600 rounded-full" style={{ width: `${result.arrangedPercentage}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">💬 Personal Romance &amp; Courtship</span>
                      <span className="font-bold text-rose-900 tabular-nums">{result.lovePercentage}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: `${result.lovePercentage}%` }} />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                    <span>The Golden Rule of Indian Matrimony</span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Whether love marriage or arranged alliance, marriages flourish when two partners commit to active listening, mutual respect, and honoring each other&apos;s individuality alongside family traditions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-purple-500 bg-purple-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Love or arranged marriage calculator: enter two names, your courtship time and your family priority and it returns a love percentage and an arranged percentage, from the names, courtship time and family priority you enter.{' '}
          <a href="#love-or-arranged-marriage-calculator" className="text-purple-700 hover:underline font-semibold">
            Use the calculator
          </a>
          {' '}to see both numbers for your own details.
        </p>
      </blockquote>

      {/* Unique In-Depth Editorial Showcase & Guide Section */}
      <div className="mt-12 space-y-12 [&_p]:text-justify">
        {/* Section 1: How the Love or Arranged Marriage Calculator Works */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="love-or-arranged-marriage-calculator" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How the Love or Arranged Marriage Calculator Works
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Love or arranged marriage calculator results are only as good as the details you enter, so take a minute to get them right before you run it. The calculator on this page asks for two names, a courtship time and a family priority, and it returns a love percentage and an arranged percentage. The two numbers always add up to one hundred, so a high love number means a low arranged number and the other way round. Use the steps below to run it properly.
            </p>
          </div>

          <figure className="my-2">
            <img
              src={loveOrArrangedWeddingImage}
              alt="A couple holding hands at a wedding celebration with family around them, under marigold garlands and warm lights"
              width="1200"
              height="675"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              A love or arranged marriage calculator, in one picture: two people, two families, one question.
            </figcaption>
          </figure>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <li>Enter the two names exactly as you use them, because the name part of the reading works on the letters you type.</li>
            <li>Add the courtship time, how long the two of you have known each other, since a long courtship raises the love side of the reading.</li>
            <li>Set the family slider to show how much weight your family carries in the decision, because a family that must agree pulls the result towards arranged.</li>
            <li>Read both numbers together. A result of 78 percent love and 22 percent arranged is a clear lean. A result of 54 and 46 is not a lean at all, and it means your chart carries both.</li>
            <li>Run it again only if a detail was wrong. Running it ten times with the same details gives the same answer, and changing a name to chase a better number changes nothing real.</li>
          </ol>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The calculator on this page is the first kind, and the rest of this guide explains the second kind, so you can see what a full reading would add.
            </p>
          </div>
        </section>

        {/* Section 2: What Is a Love or Arranged Marriage Calculator? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="what-is-a-love-or-arranged-marriage-calculator" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What Is a Love or Arranged Marriage Calculator?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love or arranged marriage calculator is a tool that answers one question: will your marriage be a love marriage or an arranged marriage? It does this by taking the details you give it, usually a birth date, a name or both, and turning them into two numbers. The love number shows how strongly the reading leans towards a marriage you choose yourself.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The arranged number shows how strongly it leans towards a marriage your family arranges. The top search for this tool is love marriage or arrange marriage calculator, and this page answers it in full.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              People ask the same question across India, in Hindi, in Tamil, in Marathi, in Kannada, in Telugu, in Urdu, in Malayalam and in Gujarati. In Roman Hindi, typed in Hindi me or in Hindi mai, it is love marriage hogi ya arrange kaise jane, and the signs people look for are called hone ke sanket. The same check is searched by name for girl in Hindi and by name for boy in Hindi just as often, and the Roman Hindi question kaise pata kare means how to find out. The calculator works the same in every language, because the kundli does not change with the language you ask in.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              There are three kinds of calculator behind this question. A name calculator works on the two names you enter. A date of birth calculator works on the birth dates, and a calculator by date of birth and time adds the birth time so it can cast a kundli.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An astrology calculator works on the full birth chart. The name and date of birth tools are quick and fun. The chart tools are slower and say more, because they read the houses and planets rather than the letters of a name. If you want a reading based only on birth dates, try the{' '}
              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                birth date calculator
              </a>{' '}
              on this site.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A two-name percentage tool is a game, while a chart-based reading casts the same kundli an astrologer would cast by hand. The two are different kinds of tool and should not be confused.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This calculator is for anyone who wants a first answer before talking to an astrologer or to their family. It is for a person in a relationship who wants to know whether the family will accept it, for a person whose family has started looking for matches, and for parents who want to understand what their child is asking. It is not a substitute for a full kundli reading, and it is not a promise about who you will marry.
            </p>
          </div>
        </section>

        {/* Section 3: Love Marriage or Arranged Marriage: What Your Kundli Decides */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="what-your-kundli-decides" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love Marriage or Arranged Marriage: What Your Kundli Decides
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your kundli decides the question through two houses, the 5th and the 7th. The 5th house governs love, romance and the person you choose yourself. The 7th house governs marriage, the partner and the family that brings the match.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love marriage reading comes from a link between the two. An arranged marriage reading comes from a strong 7th house with a weak or quiet 5th. The link is what matters, not either house on its own. These are the astrological factors affecting marriage, and a love or arranged marriage calculator built on the full chart reads these two houses first.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A strong 5th house alone only shows falling in love. Without a link to the 7th house it describes romance without a wedding, which is the commonest error in love marriage readings. A person can have a crowded, powerful 5th house and still marry through an arranged match, because the love never reached the house of marriage. The check is always the same: find the lord of the 5th house, find the lord of the 7th house, and see how the two connect.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The lagna, or ascendant, sets both lords, so the birth time matters more than most people expect. The lagna changes sign about every two hours, so a birth time off by an hour can change the 5th and 7th lords and with them the whole love or arranged reading. A love or arranged marriage test by date of birth alone, without a time, cannot fix the lagna, so it can only read the Moon sign and the planets. A test that asks for the time can cast the full chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The karakas, the signifying planets, add the second layer. Venus is the karaka of love and marriage for everyone, and the Moon shows the mind and the emotions behind the choice. Jupiter shows the blessings of elders and tradition.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A chart with a strong Venus and a strong Moon leans towards a marriage of choice. A chart with a strong Jupiter and a quiet Venus leans towards a marriage the family blesses first.
            </p>
          </div>

          <figure className="my-2">
            <img
              src={loveOrArrangedKundliImage}
              alt="A Vedic kundli birth chart drawn in gold on aged paper, with a brass oil lamp and marigold flowers"
              width="1200"
              height="1500"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              What your kundli says: Venus, the 7th house and the 5th house are where a love-marriage reading starts.
            </figcaption>
          </figure>
        </section>

        {/* Section 4: The Love Marriage Yoga in Kundli and Its Four Forms */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="love-marriage-yoga" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The Love Marriage Yoga in Kundli and Its Four Forms
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The love marriage yoga in astrology is read as a link between the 5th and 7th houses, and it takes four forms. There is no single yoga named love marriage yoga in the classical texts Brihat Parashara Hora Shastra and Phaladeepika. Modern Parashari astrologers read it as this link, and they rank the four forms from strongest to weakest. The table below shows each form and what it means.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The four forms of the love marriage yoga and how strong each one reads</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Form of the yoga</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What happens in the chart</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">How strong it reads</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Parivartana, the exchange</td>
                  <td className="px-4 py-2 text-slate-700">The 5th lord sits in the 7th house and the 7th lord sits in the 5th house</td>
                  <td className="px-4 py-2 text-slate-700">Strongest of the four</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">One lord in the other house</td>
                  <td className="px-4 py-2 text-slate-700">The 5th lord sits in the 7th house, or the 7th lord sits in the 5th house</td>
                  <td className="px-4 py-2 text-slate-700">Strong</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">The two lords together</td>
                  <td className="px-4 py-2 text-slate-700">The 5th lord and the 7th lord sit in the same house</td>
                  <td className="px-4 py-2 text-slate-700">Strong, but read with care</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">The two lords in aspect</td>
                  <td className="px-4 py-2 text-slate-700">The 5th lord and the 7th lord look at each other from opposite signs</td>
                  <td className="px-4 py-2 text-slate-700">Weaker, but still a link</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The form matters less than the confirmation. A love marriage yoga found in the birth chart but absent in the Navamsa, the D9 divisional chart, often describes a long, serious relationship that does not end in marriage, so the D9 is checked again for the same link. A yoga that appears in both charts is a far stronger reading than one that appears in the birth chart alone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              For Aries and Aquarius ascendants the third form, the two lords together, needs extra care. For Aries lagna the 5th lord is the Sun and the 7th lord is Venus, and Venus never moves more than about 47 degrees from the Sun, so the two sit in the same sign in a large share of Aries charts. For Aquarius lagna the 5th lord is Mercury and the 7th lord is the Sun, and Mercury stays within about 28 degrees of the Sun. The yoga alone is weak evidence for those two lagnas and needs the Navamsa to confirm it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A chart that carried every love marriage yoga belongs to Indira Gandhi. Her 5th lord Venus sat with Rahu, her 7th lord Moon stood in mutual aspect with Saturn, and her marriage took place in a Venus Mahadasha with a Mercury Antardasha. She married Feroze Gandhi in 1942, a marriage across religion that her family opposed at first. The case study shows what the yoga looks like when it is real: the link is there in the birth chart, the D9 confirms it, and the dasha period opens at the right time.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Gandharva vivah, a union by the couple&apos;s own consent, is counted among the eight forms of marriage in the dharmashastras, in Manusmriti 3.21 and 3.32, so marriage by mutual choice is old in the tradition even though no classical text names a love marriage yoga. The idea is not new. Only the name is.
            </p>
          </div>
        </section>

        {/* Section 5: Which Planet Is Responsible for Love Marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="which-planet" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Which Planet Is Responsible for Love Marriage
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Venus is the planet most responsible for love marriage. Venus in the 5th, 7th or 11th house is the single strongest love-marriage indicator, and Venus with Mars, Venus with Rahu, or the Moon with Venus in the 1st, 5th, 7th or 11th house adds to it. Venus rules attraction, beauty and the wish to choose your own partner. A strong Venus in the house of marriage points to a marriage you enter because you wanted to, not because it was arranged for you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mars is the planet people underestimate most. Mars gives courage, and a strong 5th house with a weak Mars is love that was never spoken, because someone has to act on the attraction. Mars with Venus in the 5th or 7th house is a classic love marriage combination, since Venus supplies the attraction and Mars supplies the will to act on it. Mars alone, without Venus, is desire without direction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rahu is the planet that breaks the rules. Rahu in the 5th, 7th or 11th house, or Rahu with Venus, is the strongest single indicator of a marriage outside the expected circle, such as another caste, community, region or religion. Rahu does not care about the rules of the family or the community, and it pushes the native towards a partner the family did not expect. The Moon adds the emotional side: the Moon with Venus in the 1st, 5th, 7th or 11th house shows a love that grows out of feeling rather than arrangement.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Jupiter and Saturn lean a chart the other way, towards arranged marriage, and they are covered in the next section. The four working planets for love marriage are Venus, Mars, Rahu and the Moon. When three or more of them touch the 5th or 7th house, the reading leans clearly towards love. Marriage and planetary positions are read together, because a planet means little without the house it sits in, and these four planets are the engine inside a love or arranged marriage calculator that reads a chart.
            </p>
          </div>
        </section>

        {/* Section 6: When the Kundli Points to an Arranged Marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="arranged-marriage-signs" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              When the Kundli Points to an Arranged Marriage
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A kundli points to an arranged marriage when the 7th house is strong and the 5th house is quiet, and when the slow, traditional planets rule the marriage houses. Jupiter in the 7th house is read as the most traditional marriage signature, Saturn in the 7th as a considered, later and durable marriage, and Jupiter&apos;s aspect on the 7th as protection over the marriage from a distance. The table below shows the main arranged marriage combinations.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The main arranged marriage combinations in a kundli and what each one points to</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Combination in the chart</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it points to</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Jupiter in the 7th house</td>
                  <td className="px-4 py-2 text-slate-700">The most traditional marriage signature, family blessing first</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Saturn in the 7th house</td>
                  <td className="px-4 py-2 text-slate-700">A considered, later and durable marriage</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Jupiter aspecting the 7th house</td>
                  <td className="px-4 py-2 text-slate-700">Protection over the marriage from a distance</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Jupiter in the 2nd, 4th or 9th house</td>
                  <td className="px-4 py-2 text-slate-700">Family, home and tradition backing the match</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Venus in the 2nd, 4th or 10th house</td>
                  <td className="px-4 py-2 text-slate-700">Love arriving through family, home or status</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">The 7th lord in the 2nd, 4th or 10th house</td>
                  <td className="px-4 py-2 text-slate-700">Marriage through family, property or career</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">A weak or afflicted 5th house</td>
                  <td className="px-4 py-2 text-slate-700">Little romance before marriage, so the family leads</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Almost nobody has a chart with only love combinations or only arranged ones. When the two sides are close, the answer is a love-cum-arranged marriage, which is the most common outcome in India today. You find the person yourself and the families then meet, agree and arrange the ceremony. The chart shows the leaning, not the ceremony, and a chart with both sides close together tends to produce exactly that middle path.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 9th house also matters here. A strong 9th house, the house of father, fortune and tradition, pulls the marriage towards the family&apos;s choice, because the father&apos;s blessing carries weight. A strong 5th house with a weak 9th shows the opposite, a person who chooses for themselves and tells the family after. The balance between the 5th and the 9th is often the real story of a chart.
            </p>
          </div>
        </section>

        {/* Section 7: Love Marriage vs Arranged Marriage: What the Stars Say */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="love-vs-arranged" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love Marriage vs Arranged Marriage: What the Stars Say
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Love marriage and arranged marriage differ in who chooses, who approves and when the love arrives. In a love marriage the couple chooses each other first and the families agree after, or sometimes never do. In an arranged marriage the families choose first and the couple falls in love after, or grows into the marriage over years.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The stars do not say one is better. They say which one your chart leans towards. A love or arranged marriage calculator reads the same houses to name that leaning.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">How love marriage and arranged marriage differ, side by side</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold"><span className="sr-only">Aspect</span></th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Love marriage</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Arranged marriage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Who chooses</td>
                  <td className="px-4 py-2 text-slate-700">The couple chooses each other</td>
                  <td className="px-4 py-2 text-slate-700">The families choose the match</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">When love arrives</td>
                  <td className="px-4 py-2 text-slate-700">Before the wedding</td>
                  <td className="px-4 py-2 text-slate-700">After the wedding, over time</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Family role</td>
                  <td className="px-4 py-2 text-slate-700">Agreement comes later, or not at all</td>
                  <td className="px-4 py-2 text-slate-700">Blessing comes first</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Main houses</td>
                  <td className="px-4 py-2 text-slate-700">5th house strong, linked to the 7th</td>
                  <td className="px-4 py-2 text-slate-700">7th house strong, 5th house quiet</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Main planets</td>
                  <td className="px-4 py-2 text-slate-700">Venus, Mars, Rahu, Moon</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter, Saturn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Main risk</td>
                  <td className="px-4 py-2 text-slate-700">Family opposition</td>
                  <td className="px-4 py-2 text-slate-700">Low compatibility discovered late</td>
                </tr>
              </tbody>
            </table>
          </div>

          <figure className="my-2">
            <img
              src={weddingImage}
              alt="Traditional Indian wedding ceremony showing couple hands united with marigold flowers and sacred ceremonial fire"
              width="1200"
              height="675"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Love or arranged, the ceremony is the same: two people, two families, one marriage.
            </figcaption>
          </figure>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The numbers show how common each kind is in India. The CSDS-KAS Youth Study of 2016 surveyed 6,122 people aged 15 to 34 in 19 states and found 84 percent had an arranged marriage, 6 percent a love marriage and 4 percent a love-cum-arranged marriage. A 2018 survey of more than 160,000 households found 93 percent of married Indians had an arranged marriage, 3 percent a love marriage and 2 percent a love-cum-arranged marriage. NFHS-5, from 2019 to 2021, puts the median age at first marriage at 18.8 years for women and 24.9 years for men aged 25 to 49, and 23 percent of women aged 20 to 24 were married before 18.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The divorce comparison people quote cannot be made for India at all. NFHS-5 records 0.3 percent of Indians aged 15 to 49 as divorced, but no Indian national source records whether a divorced couple had a love or an arranged marriage. The often-quoted figures come from Robert Epstein&apos;s research, published in 2013, which found the divorce rate for arranged marriages globally is about 4 percent, against 40 to 50 percent for love marriages in the United States and Europe, and which found love and satisfaction grow over time in arranged marriages and decline in love marriages.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That comparison mixes arranged marriages from around the world with love marriages from the United States and Europe, so it is not a comparison of the two kinds in India. A love or arranged marriage calculator cannot tell you which kind lasts longer. It can only tell you which kind your chart leans towards.
            </p>
          </div>
        </section>

        {/* Section 8: Love Marriage by Zodiac Sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="by-zodiac-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love Marriage by Zodiac Sign
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Times of India names Aries, Gemini, Leo, Libra, Sagittarius and Aquarius as the signs most drawn to love marriage over arranged marriage. Aries, ruled by Mars, is direct and acts on attraction first. Gemini is curious and chooses by conversation. Leo wants a partner it chose itself.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Libra weighs the choice carefully and then commits. Sagittarius is restless and resists being matched by others. Aquarius is unconventional and unwilling to conform to societal norms, so it chooses its own partner more often than most signs.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A sun-sign reading is a starting point only. The 5th and 7th houses in the actual birth chart decide the question, and two people with the same sun sign can have opposite readings. Your love marriage horoscope and your{' '}
              <a
                href="/love-compatibility-by-zodiac-sign/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-compatibility-by-zodiac-sign/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                zodiac compatibility
              </a>{' '}
              reading look at the same two houses from the sign&apos;s point of view.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Both are worth checking alongside the sun sign. The sign tells you the flavour of the choice. The houses tell you whether the choice leads to marriage. A love or arranged marriage calculator that uses only your sun sign will miss the houses, so use the full chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The signs most often linked to arranged marriage are Taurus, Cancer, Virgo, Scorpio, Capricorn and Pisces, because they value stability, family approval and the security of a match the family has vetted. Taurus wants a stable home. Cancer wants the family&apos;s blessing. Virgo wants a partner who fits.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scorpio wants depth and commitment. Capricorn wants a match that strengthens the family. Pisces wants a marriage that feels fated. These are tendencies, not rules, and a strong Venus in the 5th house can overturn any of them.
            </p>
          </div>
        </section>

        {/* Section 9: How to Check Love or Arranged Marriage in Kundli */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="how-to-check-in-kundli" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to Check Love or Arranged Marriage in Kundli
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love or arranged marriage calculator built on astrology follows the same steps an astrologer follows by hand. The check is done in a fixed order, and skipping a step is the commonest shortcut in free tools. The steps below show how to check love or arranged marriage in kundli, and the same steps sit behind the calculator on this page.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <li>Fix the ascendant from the exact birth time, because the lagna sets the 5th and 7th lords.</li>
            <li>Find the lord of the 5th house and the lord of the 7th house from that lagna.</li>
            <li>Check how the two lords connect: exchange, one in the other&apos;s house, together in one house, or in mutual aspect.</li>
            <li>Look at the karakas: Venus, the Moon, Mars and Rahu for love, Jupiter and Saturn for arrangement.</li>
            <li>Confirm the same link in the Navamsa, the D9 chart, because a link that appears only in the birth chart is weaker.</li>
            <li>Read the dasha period running now, because a yoga only gives its result when its period opens.</li>
            <li>Weigh both sides and name the lean: love, arranged, or love-cum-arranged when the two are close.</li>
          </ol>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The calculator on this page does a simplified version of this check, using the names, courtship time and family priority you enter rather than a full chart. A full kundli check needs the birth time and place as well, and it is the only version that can name the lagna. If your result is close, a full chart reading is the next step, because the lagna can tip a close call either way.
            </p>
          </div>
        </section>

        {/* Section 10: Does the Love Hold? What the Navamsa (D9) Decides */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="navamsa" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Does the Love Hold? What the Navamsa (D9) Decides
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Navamsa, the D9 divisional chart, is the deciding chart for marriage. The birth chart shows the promise. The D9 shows whether the promise holds.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A strong link in the lagna chart with nothing in the Navamsa is the pattern behind years spent with someone the family never met, because the relationship was real but the marriage was not in the chart. A quiet birth chart with a clear D9 link often belongs to someone who marries the person they were introduced to and then falls thoroughly in love with them. A love or arranged marriage calculator that reads only the birth chart cannot see the D9, so it can miss this entirely.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The D9 is cast by dividing each sign into nine parts, and it is read for the strength of the marriage itself. The 7th house of the D9, its lord, and the placement of Venus in the D9 are the three things an astrologer reads first. A Venus that is strong in the birth chart but weak in the D9 shows a love that fades after marriage. A Venus that is weak in the birth chart but strong in the D9 shows a marriage that grows warmer with time.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The D9 can point to arranged marriage even when the lagna chart looks romantic. A birth chart full of 5th house romance with a D9 that shows a strong, steady 7th house describes a person who falls in love often and marries the person the family chose. The D9 is the reason a calculator that reads only the birth chart can be wrong, and it is the reason a full reading always casts both charts.
            </p>
          </div>
        </section>

        {/* Section 11: Rahu, Inter-Caste Marriage and a Partner from Abroad */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="rahu-inter-caste" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Rahu, Inter-Caste Marriage and a Partner from Abroad
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rahu is the planet that points outside the expected circle. No other placement signals a partner from beyond the family&apos;s usual circle as clearly as Rahu in the 5th, 7th or 11th house, or Rahu joined to Venus. That circle can mean another caste, another community, another region or another religion. Rahu does not respect the boundaries the family drew, and it pulls the native towards a partner the family did not imagine.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When the 5th and 7th lords meet in the 9th house with Rahu anywhere in that picture, an inter-caste marriage becomes a serious reading rather than a possibility. The 9th house is the house of religion and tradition, so Rahu there breaks the tradition itself. The same combination with the 12th house points to a partner from abroad, because the 12th house governs foreign lands and long journeys.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rahu inflates, so the advice is to wait one full period before deciding. The attraction feels like destiny in the moment and reads differently a year later. A Rahu marriage that is still strong after a year of knowing the person is a real one.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A Rahu marriage decided in a month is often the planet doing the talking. This is the limit of a love or arranged marriage calculator, because it does not cast a chart, so a Rahu reading needs the full kundli.
            </p>
          </div>
        </section>

        {/* Section 12: Will My Parents Agree to My Love Marriage? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="will-parents-agree" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Will My Parents Agree to My Love Marriage?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Family agreement is read in three houses: the 9th for the father and tradition, the 4th for the mother and the home, and the 2nd for the family as a unit. A strong, well-placed 9th house shows a father who blesses the match. A strong 4th house shows a mother who accepts it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A strong 2nd house shows a family that welcomes the partner. The shape of the resistance is read from the planet involved. A love or arranged marriage calculator cannot read family agreement, because that needs the 9th, 4th and 2nd houses together.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Saturn in the picture means delay, the family that says no for four years and yes in the fifth. Saturn does not refuse forever. It asks for time, and time usually brings agreement.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mars means open conflict, a father who argues and a family that fights about it. Mars resistance is loud and direct, and it fades when the anger fades. Rahu means the objection nobody states directly, a silence at home rather than a fight, and it is the hardest kind to answer because nobody will say what the problem is.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The remedy that works most often is not astrological. In charts showing family opposition, the marriages that happen are almost always the ones where the family was persuaded rather than defeated. A partner who meets the family, eats with them and shows respect over months does more than any remedy. The chart can say when the family will soften, usually when Jupiter transits the 4th or 9th house, but the softening itself comes from the people involved.
            </p>
          </div>
        </section>

        {/* Section 13: Other Ways People Check: Palm Lines, Numerology and Name */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="signs-palm-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Other Ways People Check: Palm Lines, Numerology and Name
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Palmistry, numerology and name checks are the other ways people answer the love or arranged question, and each one reads a different thing. None of them casts a kundli. Each one is a folk method with its own rules, and each one is worth understanding on its own terms.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In palmistry the marriage line sits on the Mount of Mercury just below the little finger, and a fine influence line climbing from the Mount of the Moon to merge with the Fate line is the classic Cheiro signature of a love marriage. A straight Fate line with no influence line from the Moon is read as an arranged marriage, because the life path runs on its own without a lover joining it. The marriage line itself shows timing and number rather than kind, so the Moon mount line is the sign to look for. A calculator by palm reads the same lines from a photo, but a photo cannot show the fine lines a hand reading can.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Numerology reads the life path number, found by adding the birth date down to a single digit. Two popular numerology sources give opposite mappings for life path numbers, so numerology cannot settle the love or arranged question and should be read as a tendency, not a verdict.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              One popular mapping puts odd numbers 1, 3, 5, 7 and 9 towards love marriage and even numbers 2, 4, 6 and 8 towards arranged marriage. Another puts 2 and 6 towards love marriage and 4 and 7 towards arranged marriage. When the sources disagree this directly, the method itself is not settled, and a number should never overrule a kundli reading.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A name check works on the letters of the two names, and a calculator by name reads the same letters. It works by name for girl and boy alike, because it uses the names you enter and not the gender. The same check is searched by name Hindi as often as in English, and a love marriage by date of birth in Hindi is the same reading with the question asked in another language. Name checks are the quickest kind and the least reliable, because two people with the same names would get the same answer.
            </p>
          </div>
        </section>

        {/* Section 14: Love Marriage in Tamil Families: Jathaka Porutham */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="jathaka-porutham" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love Marriage in Tamil Families: Jathaka Porutham
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Thirumana porutham, called jathaka porutham in Kerala, is the South Indian way of matching two charts before marriage. It compares the bride-side and groom-side birth stars across ten checks, and tradition commonly looks for at least 6 of 10 with Rajju and Vedha met. Porutham is order-sensitive: the ten poruthams are counted from the bride-side star to the groom-side star, so swapping the two sides can change the result.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The ten poruthams and what each one checks</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Porutham</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Dina porutham</td>
                  <td className="px-4 py-2 text-slate-700">Day-to-day harmony between the two stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Gana porutham</td>
                  <td className="px-4 py-2 text-slate-700">Temperament, deva, manushya or rakshasa</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Mahendra porutham</td>
                  <td className="px-4 py-2 text-slate-700">Long life and children</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Stree Deergha porutham</td>
                  <td className="px-4 py-2 text-slate-700">The wife&apos;s long life and wellbeing</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Yoni porutham</td>
                  <td className="px-4 py-2 text-slate-700">Physical and sexual compatibility</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Rasi porutham</td>
                  <td className="px-4 py-2 text-slate-700">Harmony between the two Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Rasi Athipathi porutham</td>
                  <td className="px-4 py-2 text-slate-700">Friendship between the two Moon sign lords</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Vashya porutham</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction and control</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Rajju porutham</td>
                  <td className="px-4 py-2 text-slate-700">The husband&apos;s long life, a gate that must pass</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Vedha porutham</td>
                  <td className="px-4 py-2 text-slate-700">Hidden enmity between the stars, a gate that must pass</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Rajju and Vedha are gates, not scores. If either one fails, the match is usually rejected even when the other eight pass, because Rajju guards the husband&apos;s life and Vedha guards against hidden enmity. The other eight are counted, and a match with 6 of 10 is considered workable. A match with fewer than 6 is usually set aside, though families sometimes accept it when the charts are strong in other ways.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Porutham is a matching tool, not a love or arranged tool. It does not say whether the marriage will be love or arranged. It says whether two given charts fit.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love or arranged marriage calculator does not run porutham, because porutham compares two charts. A love marriage couple can still run a porutham check before the wedding, and many Tamil families do exactly that, using the same ten checks for a love match as for an arranged one.
            </p>
          </div>
        </section>

        {/* Section 15: Kundli Matching and Guna Milan for an Arranged Match */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="kundli-matching" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Kundli Matching and Guna Milan for an Arranged Match
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ashtakoot Guna Milan scores eight kootas out of 36 points, and it is the North Indian matching system used for arranged marriages. A score of 18 out of 36 is the classical minimum for marriage approval, and Bhakoot and Nadi together carry 15 of the 36 points. Run a love or arranged marriage calculator first for the direction, then a full{' '}
              <a
                href="/kundali-matching/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali-matching/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                kundali matching
              </a>{' '}
              score for the fit, because it measures how the two charts fit rather than how the marriage began.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The eight kootas of Guna Milan, their points and what each one measures</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it measures</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Varna</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Spiritual compatibility and ego</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Vashya</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction and influence</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Tara</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Health, wellbeing and longevity</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Yoni</td>
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Physical and sexual compatibility</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Graha Maitri</td>
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Mental compatibility and friendship</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Gana</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Temperament and nature</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Bhakoot</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Family welfare and prosperity</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Nadi</td>
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Health, children and genetic compatibility</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A score of 20 that keeps all 15 Bhakoot and Nadi points is a stronger foundation than a score of 24 that loses Nadi dosha, so the composition of the 36 matters more than the total. Nadi dosha, a mismatch in the Nadi koota, is the most serious single fault in Guna Milan, because it governs health and children. Bhakoot dosha, a mismatch in the Bhakoot koota, governs the family&apos;s welfare and prosperity. A match that loses both is usually rejected even when the total looks acceptable.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Guna Milan is a matching tool, like porutham, and it does not say whether the marriage will be love or arranged. It says whether two charts fit.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love marriage couple can run a Guna Milan check too, and many do, because the score tells them something the love itself cannot: whether the two charts support a long marriage. A low score does not end a love marriage. It tells the couple where the friction will come from.
            </p>
          </div>
        </section>

        {/* Section 16: Manglik Dosha and Love Marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="manglik-dosha" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Manglik Dosha and Love Marriage
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Manglik dosha, also called Kuja dosha, forms when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house from the Lagna or the Moon sign, and it is linked in tradition to delay and discord in marriage. Mars is the planet of heat and conflict, and in the houses of marriage it is read as friction between the partners. A Manglik person is often told they must marry another Manglik person, or wait longer, or perform remedies first.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mars is counted from the Lagna and from the Moon sign, and in South India also from Venus, so the same chart can read as Manglik under one convention and clear under another. A chart that is Manglik from the Lagna but clear from the Moon is a milder dosha than one that is Manglik from both. The convention matters, and a person told they are Manglik should ask which convention was used before worrying about it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Manglik dosha is traditionally considered cancelled when both partners are Manglik, and common remedies include Kumbh Vivah, fasting on Tuesdays, Hanuman worship, wearing red coral, known as Moonga, only on an astrologer&apos;s advice, and donating red items. A love or arranged marriage calculator does not check Manglik dosha, because it does not cast a chart. Manglik dosha does not decide love or arranged on its own. It adds delay and friction to whichever kind of marriage the chart already points to, and it is one more reason to read the full chart rather than a single combination.
            </p>
          </div>
        </section>

        {/* Section 17: Remedies for Love Marriage Problems and Delay */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="remedies" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Remedies for Love Marriage Problems and Delay
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Remedies are aimed at one graha at a time, and the right remedy depends on which planet is causing the problem. A remedy for Saturn will not help a Venus problem, and a remedy for Rahu will not help a Mars problem. The remedies below are the ones astrologers most often suggest for love marriage problems and delay.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Saturday fasting and feeding labourers or the elderly is the remedy for Saturn delay, when the family says no and the marriage keeps getting pushed back. Fridays for Goddess Lakshmi and the mantra Om Shukraya Namah are the remedy for a weak Venus, when the attraction is there but the marriage does not happen. Rudrabhishek and simple Tuesdays are the remedy for Mars conflict, when the family fights about the match. Feeding street dogs and waiting one full period are the remedy for Rahu, when the attraction feels like destiny and the family cannot name its objection.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A remedy is not a substitute for action. The marriages that happen despite opposition are almost always the ones where the family was persuaded rather than defeated, and no remedy replaces the months of meeting the family and earning their trust. A love or arranged marriage calculator cannot prescribe a remedy, because the remedy depends on which planet is causing the problem.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Remedies are best read as a way to mark the waiting time with intention, not as a way to force a result. If a remedy is promised to guarantee a marriage, it is a promise no astrologer can honestly make.
            </p>
          </div>
        </section>

        {/* Section 18: How Accurate Is Love Marriage Prediction by Date of Birth? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="how-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How Accurate Is Love Marriage Prediction by Date of Birth?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love marriage prediction by date of birth is as accurate as the details behind it, and no honest reading claims more than that. An astrologer states the 5th and 7th method is reliable about direction and silent about detail: it cannot name a person, guarantee an outcome, or say the relationship you are in now is the one the chart describes. Three things limit it: birth time, personal choice and the weighting of the scoring system.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Birth time is the first limit. A birth time off by an hour can change the lagna, and a changed lagna changes the 5th and 7th lords. A prediction built on a wrong birth time is a prediction for someone else&apos;s chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Personal choice is the second limit. A chart shows a leaning, not a fate, and a person can choose against the leaning. The weighting is the third limit. Any scoring system reflects the astrologer who built it, which is why an honest calculator shows every rule that fired and what it counted for instead of handing over a number to trust blindly.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love or arranged marriage calculator built on names, courtship time and family priority alone is less accurate than a full chart reading, because it cannot fix the lagna or read the Navamsa. A calculator built on the full birth chart, with time and place, is more accurate, because it reads the houses and the D9. Neither one can name the person you will marry. The honest use of a calculator is to see the direction, love or arranged or the middle path, and then to use that direction in the real decisions that follow.
            </p>
          </div>
        </section>

        {/* Section 19: What to Do After Your Love or Arranged Marriage Prediction */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h2 id="what-to-do-after" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What to Do After Your Love or Arranged Marriage Prediction
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              A prediction is useful only if it changes what you do next, and the next step depends on which way the reading leans. If the reading leans towards love, talk to the person you have in mind and then talk to your family, in that order, because a love marriage needs both the partner and the family&apos;s agreement. If the reading leans towards arranged, let the family start looking, and judge each match on its own merits rather than waiting for a love that the chart does not show. If the reading is close, the middle path is the most likely one, and the practical step is to keep meeting people yourself while the family looks too.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Marriage timing is read from three agreeing checks: the promise, the 7th house, its lord and Venus or Jupiter; the period, the Vimshottari mahadasha and antardasha connected to the 7th; and the trigger, Jupiter transiting the 7th house, the Moon or the Lagna. A marriage window is named only when all three agree, which is why a result built on the date of birth alone can only ever name a broad period. If you want a window, ask for a full chart reading with your birth time.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love or arranged marriage calculator result is a starting point, not a verdict. Use it to decide whether to talk to your family now or later, whether to let them look for matches, and whether to ask an astrologer for a full reading. Vedic synastry, the matching of two charts, is the basis of chart counseling for relationship success, and it is what an astrologer does after the calculator gives a direction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The chart shows the leaning. The decisions are yours.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10" id="faq">
        <RelatedTools currentToolId="love-or-arranged-marriage-calculator" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['how-love-calculator-works', 'love-compatibility-by-date-of-birth']} />
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
