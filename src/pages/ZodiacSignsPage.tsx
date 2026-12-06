import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { CalculationLoader } from '../components/CalculationLoader';
import { ZodiacResultCard } from '../components/ZodiacResultCard';
import {
  findZodiacDetails,
  ZodiacFinderMode,
  ZodiacFinderResult,
  ALL_ZODIAC_SIGNS,
} from '../lib/zodiacEngine';
import {
  Sparkles,
  Calendar,
  Clock,
  User,
  Compass,
  ArrowRight,
  Sun,
  Flame,
  Globe,
  Star,
} from 'lucide-react';
import zodiacSignsWheelImage from '../assets/images/zodiac-signs-wheel.webp';
import zodiacSignsConstellationsImage from '../assets/images/zodiac-signs-constellations-dusk.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const ZodiacSignsPage: React.FC<Props> = ({ onNavigate }) => {
  // Modes: 'dob' (main) | 'dob-time' (with moon sign) | 'name' (rashi by name)
  const [mode, setMode] = useState<ZodiacFinderMode>('dob');

  // Inputs
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [name, setName] = useState('');

  // Status
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<ZodiacFinderResult | null>(null);
  const [error, setError] = useState('');

  const handleFind = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'name') {
      if (!name.trim()) {
        setError('Please enter your name to find your sign.');
        return;
      }
    } else {
      if (!dob) {
        setError('Please select your date of birth.');
        return;
      }
    }

    setIsCalculating(true);
    setTimeout(() => {
      const res = findZodiacDetails(dob, birthTime, name.trim(), mode);
      setResult(res);
      setIsCalculating(false);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }, 550);
  };

  const handleReset = () => {
    setResult(null);
    setDob('');
    setBirthTime('');
    setName('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqs = [
    {
      question: 'What is my zodiac sign?',
      answer:
        'Your zodiac sign is the sign the Sun was in on your birth date. Match your birth day and month to the table above. If you were born on a boundary day, check the exact changeover time for your birth year.',
    },
    {
      question: 'How do I find my Moon sign?',
      answer:
        'Your Moon sign needs your birth date and birth time, because the Moon changes sign about every 2.5 days. Use a moon sign calculator to work it out from your full birth details.',
    },
    {
      question: 'What is the difference between a Sun sign and a rashi?',
      answer:
        'Your Sun sign is the Western sign from your birth date. Your rashi, in Vedic astrology, is usually your Moon sign, which needs your birth time. The two can be different signs.',
    },
    {
      question: 'Do the signs really affect personality?',
      answer:
        'There is no scientific evidence that they do. Tests, including Carlson\'s 1985 Nature study and a 2003 meta-analysis of more than 40 studies, found no link between birth date and personality. Many people still enjoy astrology as a way to think about themselves.',
    },
    {
      question: 'What are the 12 signs in order?',
      answer:
        'They are listed in order in the table above, starting with Aries and ending with Pisces.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Zodiac Signs',
        'applicationCategory': 'LifestyleApplication',
        'operatingSystem': 'Web browser',
        'offers': {
          '@type': 'Offer',
          'price': '0',
          'priceCurrency': 'USD',
        },
      },
    ],
  };

  return (
    <>
      <SEOHead
        title="Zodiac Signs: All 12 Signs and Dates | Calculate Love"
        description="Zodiac signs: all 12 signs with dates, Sun sign, Moon sign and rashi, and how to check your sign."
        canonicalPath="/zodiac-signs/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Zodiac Signs', href: '/zodiac-signs/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discover Your Sun Sign, Moon Sign &amp; Vedic Rashi</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Zodiac Signs: All 12 Signs, Dates, Sun and Moon Signs
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Find your zodiac sign free. Enter your date of birth in the tool above and get your sun sign, your moon sign and your rashi, with the dates and what they mean.
          </p>
        </div>

        {/* Calculator Tool Card at the Top */}
        <div className="rounded-3xl bg-white border border-rose-100 shadow-xl p-6 sm:p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

          {/* Copy on the tool card */}
          <div className="text-center mb-6">
            <p className="text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50/80 inline-block px-4 py-1.5 rounded-full border border-rose-100">
              Find your zodiac sign free: enter your date of birth.
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex p-1 bg-slate-100/90 rounded-2xl mb-6 max-w-md mx-auto text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('dob');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'dob'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              By Date of Birth
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('dob-time');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'dob-time'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              DOB + Time (Moon Sign)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('name');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'name'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              By Name Only
            </button>
          </div>

          {/* Input Form */}
          <form onSubmit={handleFind} className="space-y-6">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-50/30 via-white to-pink-50/30 border border-rose-100/80 space-y-4 max-w-xl mx-auto">
              {mode !== 'name' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Date of Birth <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  />
                </div>
              )}

              {mode === 'dob-time' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Birth Time <span className="text-[10px] text-slate-400 font-normal">(refines exact Moon sign degree)</span>
                  </label>
                  <input
                    type="time"
                    value={birthTime}
                    onChange={(e) => setBirthTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  />
                </div>
              )}

              {mode === 'name' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Suman, Tarun, Rohit"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  />
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium text-center max-w-xl mx-auto">
                {error}
              </div>
            )}

            {/* Submit Action */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full sm:w-auto min-w-[260px] px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 hover:from-rose-700 hover:to-pink-700 shadow-lg shadow-rose-500/20 active:scale-[0.99] transition-all text-sm flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Find My Zodiac Sign</span>
              </button>
            </div>
          </form>

          {/* Loader */}
          {isCalculating && (
            <div className="mt-8">
              <CalculationLoader
                name1="Celestial Orbit"
                name2="Solar Alignment"
                type="dob"
                minDuration={500}
                maxDuration={1000}
                onComplete={() => {}}
              />
            </div>
          )}

          {/* Result Card */}
          {result && !isCalculating && (
            <div className="mt-10 pt-8 border-t border-rose-100">
              <ZodiacResultCard
                result={result}
                onReset={handleReset}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>

        {/* 12 Signs Quick Navigation Grid */}
        <div className="mb-12">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center mb-4">
            Jump to any Zodiac Sign
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
            {ALL_ZODIAC_SIGNS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="p-3 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/50 transition-all text-center group shadow-2xs"
              >
                <span className="text-2xl block mb-1 group-hover:scale-110 transition-transform">
                  {s.glyph}
                </span>
                <span className="text-xs font-bold text-slate-800 block">
                  {s.name}
                </span>
                <span className="text-[10px] text-slate-400 block truncate">
                  {s.dates.split('–')[0].trim()}
                </span>
              </a>
            ))}
          </div>
        </div>

      {/* Article intro: below the tool, before the sections */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-rose-500 bg-rose-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          The 12 zodiac signs are the starting point of astrology. Each one covers about a month of the year, and your sign comes from the date you were born. People check their sign to read a horoscope, to compare compatibility, or to find their rashi in Vedic astrology. This guide lists all 12 signs with their dates, symbols, elements and ruling planets, then explains how to find your sign, what the Moon sign and rising sign add, and how the Vedic rashi system differs.
        </p>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mt-3">
          The 12 zodiac signs are Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius and Pisces. Each sign runs for about a month, and the Sun moves through all 12 in the same order every year.{' '}
          <a href="#the-12-zodiac-signs" className="text-rose-600 hover:underline font-semibold">
            See the full table with dates, symbols, elements and rulers
          </a>
          .
        </p>
      </blockquote>

      {/* Article sections */}
      <div className="mt-12 space-y-12">
        {/* Section 1: What is a zodiac sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Sun className="w-3.5 h-3.5 text-rose-600" />
              <span>The Basics</span>
            </div>
            <h2 id="what-is-a-zodiac-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What is a zodiac sign
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              What is a zodiac sign? It is one of 12 equal divisions of the sky, each 30 degrees wide, through which the Sun, Moon and planets appear to move. The belt of sky is called the zodiac, from the Greek zodiakos kyklos, meaning circle of animals. Your Sun sign is the division the Sun was in on the day you were born.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac signs are not the constellations themselves. The signs were fixed about 2,000 years ago, and precession has since moved the constellations about 24 degrees eastward, so the Sun is now in a different constellation than the sign dates suggest. Astrologers still use the signs as a seasonal system, not as a map of the stars.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Most people mean their Sun sign when they say their sign. The Sun sign comes from the birth date alone, so it is the only sign you can find without a birth time. The Moon sign and the rising sign need more detail, and they are covered below. In everyday speech, the signs are also called star signs.
            </p>
          </div>
        </section>

        {/* Section 2: The 12 signs and their dates */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Calendar className="w-3.5 h-3.5 text-rose-600" />
              <span>All 12 Signs</span>
            </div>
            <h2 id="the-12-zodiac-signs" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The 12 zodiac signs and their dates
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              All 12 zodiac signs run in the same order every year, starting with Aries at the March equinox. The table below gives each sign with its usual dates, symbol, element, modality and traditional ruler. The dates are approximate, because the Sun changes sign at a precise moment that moves by a day or two from year to year.
            </p>
          </div>
          <figure className="my-2">
            <img src={zodiacSignsWheelImage} alt="The twelve signs arranged in a circular wheel under a night sky" width="1200" height="1200" loading="lazy" className="w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              The twelve signs in a circle, the wheel every reading on this page is drawn from.
            </figcaption>
          </figure>
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">All 12 signs with dates, symbols, elements, modalities and rulers</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Symbol</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Modality</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Ruler</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aries</td>
                  <td className="px-4 py-2 text-slate-700">Mar 21 - Apr 19</td>
                  <td className="px-4 py-2 text-slate-700">Ram</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Taurus</td>
                  <td className="px-4 py-2 text-slate-700">Apr 20 - May 20</td>
                  <td className="px-4 py-2 text-slate-700">Bull</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gemini</td>
                  <td className="px-4 py-2 text-slate-700">May 21 - Jun 20</td>
                  <td className="px-4 py-2 text-slate-700">Twins</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Cancer</td>
                  <td className="px-4 py-2 text-slate-700">Jun 21 - Jul 22</td>
                  <td className="px-4 py-2 text-slate-700">Crab</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Leo</td>
                  <td className="px-4 py-2 text-slate-700">Jul 23 - Aug 22</td>
                  <td className="px-4 py-2 text-slate-700">Lion</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Virgo</td>
                  <td className="px-4 py-2 text-slate-700">Aug 23 - Sep 22</td>
                  <td className="px-4 py-2 text-slate-700">Maiden</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Libra</td>
                  <td className="px-4 py-2 text-slate-700">Sep 23 - Oct 22</td>
                  <td className="px-4 py-2 text-slate-700">Scales</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">Oct 23 - Nov 21</td>
                  <td className="px-4 py-2 text-slate-700">Scorpion</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Nov 22 - Dec 21</td>
                  <td className="px-4 py-2 text-slate-700">Archer</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Dec 22 - Jan 19</td>
                  <td className="px-4 py-2 text-slate-700">Goat</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Jan 20 - Feb 18</td>
                  <td className="px-4 py-2 text-slate-700">Water Bearer</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Feb 19 - Mar 20</td>
                  <td className="px-4 py-2 text-slate-700">Fish</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-6">
            {/* 1. Aries */}
            <div id="aries" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♈</span>
                <span>Aries (March 21 - April 19)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Aries is the first sign, a fire sign ruled by Mars. People born under it are described in astrology as bold, direct and quick to act.
              </p>
            </div>

            {/* 2. Taurus */}
            <div id="taurus" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♉</span>
                <span>Taurus (April 20 - May 20)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Taurus is an earth sign ruled by Venus. It is described as steady, patient and fond of comfort and routine.
              </p>
            </div>

            {/* 3. Gemini */}
            <div id="gemini" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♊</span>
                <span>Gemini (May 21 - June 20)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gemini is an air sign ruled by Mercury. It is described as curious, quick-witted and fond of talk and variety.
              </p>
            </div>

            {/* 4. Cancer */}
            <div id="cancer" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♋</span>
                <span>Cancer (June 21 - July 22)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cancer is a water sign ruled by the Moon. It is described as sensitive, protective and tied to home and family.
              </p>
            </div>

            {/* 5. Leo */}
            <div id="leo" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♌</span>
                <span>Leo (July 23 - August 22)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Leo is a fire sign ruled by the Sun. It is described as warm, generous and fond of attention and praise.
              </p>
            </div>

            {/* 6. Virgo */}
            <div id="virgo" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♍</span>
                <span>Virgo (August 23 - September 22)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Virgo is an earth sign ruled by Mercury. It is described as careful, analytical and fond of order and detail.
              </p>
            </div>

            {/* 7. Libra */}
            <div id="libra" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♎</span>
                <span>Libra (September 23 - October 22)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Libra is an air sign ruled by Venus. It is described as fair-minded, sociable and fond of balance and harmony.
              </p>
            </div>

            {/* 8. Scorpio */}
            <div id="scorpio" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♏</span>
                <span>Scorpio (October 23 - November 21)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Scorpio is a water sign ruled by Mars in traditional astrology, with Pluto as the modern ruler. It is described as intense, private and determined.
              </p>
            </div>

            {/* 9. Sagittarius */}
            <div id="sagittarius" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♐</span>
                <span>Sagittarius (November 22 - December 21)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sagittarius is a fire sign ruled by Jupiter. It is described as open, restless and fond of travel and new ideas.
              </p>
            </div>

            {/* 10. Capricorn */}
            <div id="capricorn" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♑</span>
                <span>Capricorn (December 22 - January 19)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Capricorn is an earth sign ruled by Saturn. It is described as steady, ambitious and fond of structure and long-term plans.
              </p>
            </div>

            {/* 11. Aquarius */}
            <div id="aquarius" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♒</span>
                <span>Aquarius (January 20 - February 18)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Aquarius is an air sign ruled by Saturn in traditional astrology, with Uranus as the modern ruler. It is described as independent, original and fond of ideas and groups.
              </p>
            </div>

            {/* 12. Pisces */}
            <div id="pisces" className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
              <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="text-2xl">♓</span>
                <span>Pisces (February 19 - March 20)</span>
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pisces is a water sign ruled by Jupiter in traditional astrology, with Neptune as the modern ruler. It is described as imaginative, kind and fond of dreams and feeling.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: How to know your zodiac sign */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="how-to-know-your-zodiac-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How to know your zodiac sign
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              How to know your zodiac sign takes less than a minute. You need only your birth date for the Sun sign. All 12 signs are found from dates of birth, so the year you were born does not matter.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>Write down your birth date, day and month. The year does not change your Sun sign.</li>
            <li>Find the date range your birthday falls in using the table above.</li>
            <li>If your birthday falls on the first or last day of a range, check the exact time the Sun changed signs in your birth year, because the changeover moves by a day or two.</li>
            <li>Read your sign. That is your Sun sign, the sign most horoscopes use.</li>
          </ol>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              What is my zodiac sign if I was born on a boundary day? You have one sign only, decided by the exact moment the Sun moved. The popular idea of a cusp sign, with traits of two signs, is not a rule of traditional astrology. The same method is how to check a zodiac sign for a friend or partner: you need only their birth date.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              This is also how to find your zodiac sign without a calculator, and it works the same way every year. The only extra step is checking the exact changeover time if your birthday falls on the first or last day of a range.
            </p>
          </div>
        </section>

        {/* Section 4: The four elements */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Flame className="w-3.5 h-3.5 text-amber-600" />
              <span>Elements</span>
            </div>
            <h2 id="the-four-elements" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The four elements
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The zodiac signs fall into four elements, and each element holds three signs. The element is the simplest way to group the signs by temperament.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The four elements and the three signs in each one</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Leo, Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Passion, energy and action</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Virgo, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Practicality, stability and the material world</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Air</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Libra, Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Intellect, ideas and communication</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Water</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Scorpio, Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Emotion, intuition and sensitivity</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each element has three signs spaced 120 degrees apart, a trine, which astrologers read as the most harmonious angle. Fire and air are read as a lively pair, and earth and water as a steady pair. The element of your Sun sign is the first thing many astrologers look at after the sign itself.
            </p>
          </div>
        </section>

        {/* Section 5: The three modalities */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>Modalities</span>
            </div>
            <h2 id="the-three-modalities" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The three modalities
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The zodiac signs are also sorted by modality, which describes how a sign acts. There are three modalities, and each one holds four signs.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The three modalities and the four signs in each one</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Modality</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Cancer, Libra, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Starts things, leads, begins each season</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Leo, Scorpio, Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Sustains things, holds steady, stays the course</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Virgo, Sagittarius, Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Adapts, changes, finishes each season</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each modality opens, sustains or closes a season. Cardinal signs start the four seasons, fixed signs hold the middle of each season, and mutable signs close them. A sign is read by combining its element and its modality: Aries is cardinal fire, so it starts things with energy, while Taurus is fixed earth, so it holds things steady.
            </p>
          </div>
        </section>

        {/* Section 6: Ruling planets of each sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Globe className="w-3.5 h-3.5 text-amber-600" />
              <span>Rulers</span>
            </div>
            <h2 id="ruling-planets" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Ruling planets of each sign
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each of the zodiac signs has a ruling planet, the planet astrologers link to that sign. The ruler adds a second layer to the sign: Mars gives Aries its drive, Venus gives Taurus its taste for comfort, and Mercury gives Gemini its speed of thought.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Traditional and modern ruling planets for each sign</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional ruler</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Modern ruler</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aries</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Taurus</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gemini</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Cancer</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Leo</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Virgo</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Libra</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 text-slate-700">Pluto</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 text-slate-700">Uranus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 text-slate-700">Neptune</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Three signs changed rulers in modern astrology after Uranus (1781), Neptune (1846) and Pluto (1930) were discovered, but traditional astrology still uses the seven visible planets. The Sun and the Moon count as rulers too: the Sun rules Leo and the Moon rules Cancer. A planet in its own sign is read as strong, and a planet in the opposite sign is read as weak.
            </p>
          </div>
        </section>

        {/* Section 7: Sun sign, Moon sign and rising sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <Star className="w-3.5 h-3.5 text-purple-600" />
              <span>The Big Three</span>
            </div>
            <h2 id="sun-moon-and-rising-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Sun sign, Moon sign and rising sign
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Your Sun sign is only one of three placements that shape how astrologers read a chart. The Sun, Moon and rising sign are called the big three, and each one needs different birth details.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Sun sign comes from your birth date alone. It is read as your core identity and ego. The Moon sign comes from the Moon&apos;s place at your birth, and the Moon changes sign about every 2.5 days, so it needs your birth date and a rough birth time.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Moon sign is read as your inner emotional world. The rising sign, or Ascendant, is the sign on the eastern horizon at the exact time and place of your birth, and it changes about every 2 hours. It is read as how you present yourself.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your rising sign changes about every two hours, so two people born on the same day in different cities can have different rising signs. The Moon sign needs your birth date and time, and a{' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                birth chart calculator
              </a>
              {' '}works out all three placements from your full birth details.
            </p>
          </div>
        </section>

        {/* Section 8: Signs by month */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Calendar className="w-3.5 h-3.5 text-rose-600" />
              <span>By Month</span>
            </div>
            <h2 id="zodiac-signs-by-month" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac signs by month
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The signs by month follow the same date ranges as the main table. No month belongs to one sign, because signs change around the 20th to 23rd of the month. The table below gives the two signs for each month.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The two signs for each month</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Month</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">January</td>
                  <td className="px-4 py-2 text-slate-700">Capricorn, Aquarius</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">February</td>
                  <td className="px-4 py-2 text-slate-700">Aquarius, Pisces</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">March</td>
                  <td className="px-4 py-2 text-slate-700">Pisces, Aries</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">April</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Taurus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">May</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Gemini</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">June</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Cancer</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">July</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Leo</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">August</td>
                  <td className="px-4 py-2 text-slate-700">Leo, Virgo</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">September</td>
                  <td className="px-4 py-2 text-slate-700">Virgo, Libra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">October</td>
                  <td className="px-4 py-2 text-slate-700">Libra, Scorpio</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">November</td>
                  <td className="px-4 py-2 text-slate-700">Scorpio, Sagittarius</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">December</td>
                  <td className="px-4 py-2 text-slate-700">Sagittarius, Capricorn</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The December zodiac sign is Sagittarius until 21 December, then Capricorn from 22 December. The September zodiac sign is Virgo until 22 September, then Libra from 23 September. The November zodiac sign is Scorpio until 21 November, then Sagittarius from 22 November.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The October zodiac sign is Libra until 22 October, then Scorpio from 23 October. The August zodiac sign is Leo until 22 August, then Virgo from 23 August.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The July sun sign is Cancer until 22 July, then Leo from 23 July. The May month zodiac sign is Taurus until 20 May, then Gemini from 21 May. The June sign is Gemini until 20 June, then Cancer from 21 June.
            </p>
          </div>
        </section>

        {/* Section 9: Rashi and the Vedic zodiac */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>Vedic Astrology</span>
            </div>
            <h2 id="rashi-and-the-vedic-zodiac" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Rashi and the Vedic zodiac
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The zodiac signs of Vedic astrology are called rashis, and they follow the sidereal zodiac, which is tied to the fixed stars. The Western signs follow the tropical zodiac, tied to the seasons. The two systems were aligned about 2,000 years ago and have now drifted about 24 degrees apart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The gap between the two zodiacs is called the ayanamsa. The Lahiri ayanamsa stood at 24 degrees 13 minutes 19 seconds on 1 January 2026. Because the Sun moves about one degree a day, Vedic sign dates run roughly 23 to 24 days later than Western dates. A person born in the first 24 days of a tropical sign has the previous sign in the sidereal system.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The 12 rashis with their Western signs and Vedic Sun dates</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Rashi</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Western sign</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Vedic Sun dates</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Mesha</td>
                  <td className="px-4 py-2 text-slate-700">Aries</td>
                  <td className="px-4 py-2 text-slate-700">14 Apr - 14 May</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vrishabha</td>
                  <td className="px-4 py-2 text-slate-700">Taurus</td>
                  <td className="px-4 py-2 text-slate-700">15 May - 14 Jun</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Mithuna</td>
                  <td className="px-4 py-2 text-slate-700">Gemini</td>
                  <td className="px-4 py-2 text-slate-700">15 Jun - 15 Jul</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Karka</td>
                  <td className="px-4 py-2 text-slate-700">Cancer</td>
                  <td className="px-4 py-2 text-slate-700">16 Jul - 16 Aug</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Simha</td>
                  <td className="px-4 py-2 text-slate-700">Leo</td>
                  <td className="px-4 py-2 text-slate-700">17 Aug - 16 Sep</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Kanya</td>
                  <td className="px-4 py-2 text-slate-700">Virgo</td>
                  <td className="px-4 py-2 text-slate-700">17 Sep - 16 Oct</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Tula</td>
                  <td className="px-4 py-2 text-slate-700">Libra</td>
                  <td className="px-4 py-2 text-slate-700">17 Oct - 15 Nov</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vrishchika</td>
                  <td className="px-4 py-2 text-slate-700">Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">16 Nov - 15 Dec</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Dhanu</td>
                  <td className="px-4 py-2 text-slate-700">Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">16 Dec - 13 Jan</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Makara</td>
                  <td className="px-4 py-2 text-slate-700">Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">14 Jan - 12 Feb</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Kumbha</td>
                  <td className="px-4 py-2 text-slate-700">Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">13 Feb - 13 Mar</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Meena</td>
                  <td className="px-4 py-2 text-slate-700">Pisces</td>
                  <td className="px-4 py-2 text-slate-700">14 Mar - 13 Apr</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A rashi chart, also called a janma kundali, is a Vedic birth chart drawn from your date, time and place of birth. It maps where the Sun, Moon and the other grahas stood across the 12 rashis, and it shows the Lagna (ascendant), the Moon sign and nakshatra, the nine grahas, the houses and the Vimshottari dasha. The spelling rasi chart is a common variant of the same term.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In Vedic astrology your main rashi is your Moon sign, called Janma Rashi or Chandra Rashi, not your Sun sign. The Moon moves through a sign in about 2.25 days, while the Sun takes about a month, so the Moon sign is more specific than the Sun sign. It is the sign used for daily and yearly rashifal, for Sade Sati and for kundali matching. That is why the rashi most Indians check is different from the Western Sun sign.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              To find your rashi by date of birth alone gives the Vedic Sun sign, not the Moon-sign rashi. For the Moon sign, enter your birth date and birth time in a rashi calculator, which estimates the Moon&apos;s sidereal sign at that moment. Date alone is not reliable near a Moon sign change. A{' '}
              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                birth date calculator
              </a>
              {' '}can also work out the age difference and Life Path number from two birth dates.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 27 nakshatras are the lunar mansions of Vedic astrology. Each one spans 13 degrees 20 minutes of the sky, and the Moon passes through all 27 in about 27.3 days. Your nakshatra comes from the Moon&apos;s place at birth, and it is read alongside your rashi in a full kundali.
            </p>
          </div>
        </section>

        {/* Section 10: Other zodiac traditions */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Globe className="w-3.5 h-3.5 text-rose-600" />
              <span>Around the World</span>
            </div>
            <h2 id="other-zodiac-traditions" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Other zodiac traditions
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The Western zodiac is not the only system of signs. Two other traditions use signs in a different way, and both are still used today.
            </p>
            <h3 id="chinese-zodiac" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight">
              Chinese zodiac
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Chinese zodiac assigns one animal to each year in a repeating 12-year cycle, in the order Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog and Pig. Each year is also paired with one of five elements, wood, fire, earth, metal and water, so the full cycle takes 60 years to repeat. Your Chinese animal comes from your birth year, not your birth month.
            </p>
            <h3 id="mayan-astrology" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight">
              Mayan astrology
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mayan astrology is based on the Tzolk&apos;in, a sacred 260-day calendar that combines 20 named day signs with a cycle of 13 numbers, giving 260 unique day combinations. It was used for ritual, divination and personal identity, not for 12 monthly Sun signs. The Tzolk&apos;in is still used by Maya communities in the Guatemalan highlands.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Persian astrology also has a 12-sign zodiac, close to the Western one, with its own month names. It is less widely used today than the Western, Vedic and Chinese systems.
            </p>
          </div>
        </section>

        {/* Section 11: Zodiac sign compatibility */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Compatibility</span>
            </div>
            <h2 id="zodiac-sign-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac sign compatibility
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac signs are often paired by element when astrologers talk about compatibility. The claim is that signs of the same element get along most easily, and that fire pairs well with air while earth pairs well with water. This is a traditional astrological claim, not a tested fact.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Element pairings and how astrologers read them</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pairing</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Read as</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with fire</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Leo, Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">High energy, shared drive</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Earth with earth</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Virgo, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Steady, practical, grounded</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Air with air</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Libra, Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Talk, ideas, social ease</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Water with water</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Scorpio, Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Feeling, intuition, depth</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with air</td>
                  <td className="px-4 py-2 text-slate-700">Fire signs with air signs</td>
                  <td className="px-4 py-2 text-slate-700">Energy meets ideas</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Earth with water</td>
                  <td className="px-4 py-2 text-slate-700">Earth signs with water signs</td>
                  <td className="px-4 py-2 text-slate-700">Steadiness meets feeling</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              For a fuller match, astrologers compare two whole birth charts, not just two Sun signs. The Sun signs alone are a rough guide. A{' '}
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
              {' '}reading looks at the full date of birth for a closer match.
            </p>
          </div>
        </section>

        {/* Section 12: The history of the zodiac */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>History</span>
            </div>
            <h2 id="history-of-the-zodiac" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The history of the zodiac
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The zodiac signs we use today were fixed about 2,000 years ago, but the system is older. The Babylonians divided the zodiac into 12 signs, each 30 degrees wide, around 500 BCE. The Greeks took the system and gave it the name zodiac, from zodiakos kyklos, meaning circle of animals.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The signs were fixed to the seasons, not to the stars. Because of the precession of the equinoxes, a wobble of Earth&apos;s axis over a roughly 26,000-year cycle, the constellations have shifted eastward by about one whole sign since then. The shift is about one degree every 72 years. That is why the Sun is now in a different constellation than the sign dates suggest, while the tropical signs still follow the seasons.
            </p>
          </div>
          <figure className="my-2">
            <img src={zodiacSignsConstellationsImage} alt="Zodiac constellations over a calm landscape at dusk" width="1200" height="800" loading="lazy" className="w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              The constellations above a quiet landscape at dusk, the same sky the signs are read from.
            </figcaption>
          </figure>
        </section>

        {/* Section 13: What science says */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold mb-3 border border-slate-200">
              <Compass className="w-3.5 h-3.5 text-slate-600" />
              <span>Science</span>
            </div>
            <h2 id="what-science-says" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What science says about zodiac signs
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The signs have been tested against personality, and the tests have not found a link. In a double-blind test published in Nature in 1985, Shawn Carlson asked astrologers to match natal charts to personality profiles, and they scored at the level of chance. A meta-analysis of more than 40 controlled studies by Dean and Kelly in 2003 reached the same result, and a large 2006 study by Hartmann, Reuter and Nyborg of more than 15,000 people found no link between date of birth, including Sun sign, and personality or general intelligence.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The scientific consensus is that astrology is a pseudoscience with no evidence for its claims about personality or events. The APA Dictionary of Psychology defines astrology as a pseudoscience, and Britannica lists it among the popular pseudosciences. That does not stop people reading horoscopes, and research gives reasons why: belief can offer comfort, meaning and a sense of control in uncertain times. That raises the question of why we believe in astrology when the tests say otherwise.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              One reason horoscopes feel accurate is the Barnum effect, also called the Forer effect. In 1949, Bertram Forer gave 39 students the same personality sketch, assembled from a newsstand astrology book, and they rated its accuracy 4.26 to 4.30 out of 5 on average. Vague, general statements feel personal, even when they could apply to almost anyone.
            </p>
          </div>
        </section>
      </div>


        {/* FAQs */}
        <div className="mt-16">
          <FAQSection faqs={faqs} />
        </div>

        {/* Related Tools & Articles */}
        <div className="mt-16 space-y-12">
          <RelatedTools onNavigate={onNavigate} currentToolId="astrology" />
          <RelatedArticles onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
};
