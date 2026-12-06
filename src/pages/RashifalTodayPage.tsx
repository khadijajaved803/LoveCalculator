import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { CalculationLoader } from '../components/CalculationLoader';
import { RashifalResultCard } from '../components/RashifalResultCard';
import {
  findDailyRashifal,
  RashifalMode,
  DailySignPrediction,
  getTodayFormatted,
} from '../lib/rashifalEngine';
import { ALL_ZODIAC_SIGNS } from '../lib/zodiacEngine';
import {
  Sparkles,
  Calendar,
  Heart,
  Sun,
  Flame,
  Clock,
  Compass,
} from 'lucide-react';
import rashifalTodaySunriseImage from '../assets/images/rashifal-today-sunrise.webp';
import rashifalTodayMorningTeaImage from '../assets/images/rashifal-today-morning-tea.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const RashifalTodayPage: React.FC<Props> = ({ onNavigate }) => {
  // Modes: 'dob' | 'sign' | 'name'
  const [mode, setMode] = useState<RashifalMode>('dob');

  // Form states
  const [dob, setDob] = useState('');
  const [signId, setSignId] = useState('aries');
  const [name, setName] = useState('');

  // Result & Calculation
  const [isCalculating, setIsCalculating] = useState(false);
  const [prediction, setPrediction] = useState<DailySignPrediction | null>(null);
  const [error, setError] = useState('');

  const { dateStr } = getTodayFormatted();

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'dob' && !dob) {
      setError('Please select your date of birth.');
      return;
    }
    if (mode === 'name' && !name.trim()) {
      setError('Please enter your name to find your rashi.');
      return;
    }

    setIsCalculating(true);
    setTimeout(() => {
      const pred = findDailyRashifal(mode, {
        dob,
        signId,
        name: name.trim(),
      });
      setPrediction(pred);
      setIsCalculating(false);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }, 550);
  };

  const handleReset = () => {
    setPrediction(null);
    setDob('');
    setName('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqs = [
    {
      question: 'Which rashi should I read, my Moon sign or my Sun sign?',
      answer:
        'Read your Moon sign for a Vedic rashifal, and your Sun sign for a Western horoscope. The two can be different signs, because the Moon and the Sun stood in different places when you were born. If a site does not say which sign it uses, ask before you trust the reading.',
    },
    {
      question: 'Should I read my Moon sign or my lagna?',
      answer:
        'Read your Moon sign for the daily rashifal. Your lagna, the rising sign, is the ascendant of your birth chart, and it matters for the personal chart, not for the sign reading. The daily note is written for the Moon sign, so the lagna reading belongs to a full chart.',
    },
    {
      question: 'When is the horoscope updated?',
      answer:
        'Rashifal today is made fresh each morning, because the Moon\u2019s position is read for this date. Some publishers read the Moon at 6 am local time and others at midnight, so two sites can show a different Moon sign on the day the Moon changes sign. If the readings disagree, check which time the site uses.',
    },
    {
      question: 'Is the horoscope available in Hindi?',
      answer:
        'Yes, most Indian sites publish the same reading in Hindi as aaj ka rashifal, alongside the English version. The Hindi page uses the Hindi sign names, Mesh to Meen, and the same Moon-sign method. You can read either version; they say the same thing.',
    },
    {
      question: 'How do I get my own auspicious timings for today?',
      answer:
        'Auspicious timings, or muhurta, come from the same panchang as the rashifal: the tithi, the nakshatra and the yoga of the day, read against your birth chart. A sign reading cannot give a personal muhurta, because the timing depends on your own chart. Use a panchang or a birth chart calculator for the exact window.',
    },
    {
      question: 'Can a horoscope predict my future?',
      answer:
        'No, not in the sense of a dated event. A sign reading describes the day\u2019s themes from the Moon\u2019s position, and the best-controlled test of astrology, Carlson\u2019s 1985 study, found astrologers matching charts to profiles at chance levels. Read the note as guidance for the day, and leave marriage, job changes and investments to careful thought and expert advice.',
    },
    {
      question: 'Is there a daily horoscope app?',
      answer:
        'Yes, several apps publish a daily horoscope, and a daily horoscope app does the same job on your phone that this page does in the browser. An app is convenient for a morning reminder, but the reading itself is the same sign-based note. You can read it here without installing anything.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Rashifal Today',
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
        title="Rashifal Today: Aaj Ka Love Rashifal in Hindi | Calculate Love"
        description="Rashifal today for all 12 rashis by Moon sign, with love rashifal, Hindi reading, lucky number and colour."
        canonicalPath="/rashifal-today/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Rashifal Today', href: '/rashifal-today/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-3">
            <Heart className="w-3.5 h-3.5 fill-rose-500" />
            <span>Aaj Ka Love Rashifal · Refreshes Daily ({dateStr})</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Rashifal Today: Aaj Ka Rashifal for All 12 Signs
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Rashifal today is the daily horoscope for all 12 rashis, read by Moon sign in the Vedic way. Pick your rashi below and read what the Moon&apos;s position means for your day, from work and money to love and health. The reading is general guidance for everyone born under that sign, not a personal prediction, and it is refreshed every morning.
          </p>
        </div>

        {/* Tool Card at the Top */}
        <div className="rounded-3xl bg-white border border-rose-100 shadow-xl p-6 sm:p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

          {/* Copy on the tool card */}
          <div className="text-center mb-6">
            <p className="text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50/80 inline-block px-4 py-1.5 rounded-full border border-rose-100">
              Check your rashifal today free. Enter your date of birth.
            </p>
          </div>

          {/* Mode Selector Tabs */}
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
                setMode('sign');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'sign'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Choose Sign / Rashi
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

          {/* Form */}
          <form onSubmit={handleCheck} className="space-y-6">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-50/30 via-white to-pink-50/30 border border-rose-100/80 space-y-4 max-w-xl mx-auto">
              {mode === 'dob' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Your Date of Birth <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  />
                </div>
              )}

              {mode === 'sign' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Select Your Zodiac Sign / Rashi
                  </label>
                  <select
                    value={signId}
                    onChange={(e) => setSignId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  >
                    {ALL_ZODIAC_SIGNS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.glyph} {s.name} ({s.rashiName}) · {s.dates}
                      </option>
                    ))}
                  </select>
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
                    placeholder="e.g. Priya, Rahul, Rohit"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Phonetic classification via first letter (Janmakshar).
                  </p>
                </div>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium text-center max-w-xl mx-auto">
                {error}
              </div>
            )}

            {/* Submit */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full sm:w-auto min-w-[260px] px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 hover:from-rose-700 hover:to-pink-700 shadow-lg shadow-rose-500/20 active:scale-[0.99] transition-all text-sm flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Get Today&apos;s Love Rashifal</span>
              </button>
            </div>
          </form>

          {/* Loader */}
          {isCalculating && (
            <div className="mt-8">
              <CalculationLoader
                name1="Daily Moon Orbit"
                name2="Love Energy"
                type="love"
                minDuration={500}
                maxDuration={1000}
                onComplete={() => {}}
              />
            </div>
          )}

          {/* Result Card */}
          {prediction && !isCalculating && (
            <div className="mt-10 pt-8 border-t border-rose-100">
              <RashifalResultCard
                prediction={prediction}
                onReset={handleReset}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>

        {/* 12 Signs Quick-Jump Badges */}
        <div className="mb-12">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center mb-4">
            Select Any Sign to Read Today&apos;s Reading
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
            {ALL_ZODIAC_SIGNS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setSignId(s.id);
                  setMode('sign');
                  const pred = findDailyRashifal('sign', { signId: s.id });
                  setPrediction(pred);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }}
                className="p-3 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 hover:bg-rose-50/50 transition-all text-center group shadow-2xs"
              >
                <span className="text-2xl block mb-1 group-hover:scale-110 transition-transform">
                  {s.glyph}
                </span>
                <span className="text-xs font-bold text-slate-800 block">
                  {s.name}
                </span>
                <span className="text-[10px] text-slate-400 block truncate">
                  {s.rashiName.split('(')[0].trim()}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Article */}
        <div className="mt-12 space-y-12">
          {/* Table of contents: the 12 signs */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <ol className="max-w-3xl space-y-2 text-sm text-slate-600 leading-relaxed list-decimal list-inside">
              <li>
                <a href="#mesh-aries" className="text-rose-600 hover:underline font-semibold">Mesh (Aries)</a>
              </li>
              <li>
                <a href="#vrishabh-taurus" className="text-rose-600 hover:underline font-semibold">Vrishabh (Taurus)</a>
              </li>
              <li>
                <a href="#mithun-gemini" className="text-rose-600 hover:underline font-semibold">Mithun (Gemini)</a>
              </li>
              <li>
                <a href="#kark-cancer" className="text-rose-600 hover:underline font-semibold">Kark (Cancer)</a>
              </li>
              <li>
                <a href="#simha-leo" className="text-rose-600 hover:underline font-semibold">Simha (Leo)</a>
              </li>
              <li>
                <a href="#kanya-virgo" className="text-rose-600 hover:underline font-semibold">Kanya (Virgo)</a>
              </li>
              <li>
                <a href="#tula-libra" className="text-rose-600 hover:underline font-semibold">Tula (Libra)</a>
              </li>
              <li>
                <a href="#vrishchik-scorpio" className="text-rose-600 hover:underline font-semibold">Vrishchik (Scorpio)</a>
              </li>
              <li>
                <a href="#dhanu-sagittarius" className="text-rose-600 hover:underline font-semibold">Dhanu (Sagittarius)</a>
              </li>
              <li>
                <a href="#makar-capricorn" className="text-rose-600 hover:underline font-semibold">Makar (Capricorn)</a>
              </li>
              <li>
                <a href="#kumbh-aquarius" className="text-rose-600 hover:underline font-semibold">Kumbh (Aquarius)</a>
              </li>
              <li>
                <a href="#meen-pisces" className="text-rose-600 hover:underline font-semibold">Meen (Pisces)</a>
              </li>
            </ol>
          </section>

          {/* Section: What is rashifal */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Sun className="w-3.5 h-3.5 text-rose-600" />
                <span>The Basics</span>
              </div>
              <h2 id="what-is-rashifal" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What is rashifal
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Rashifal today works the same way every morning. The Moon&apos;s position is read against your rashi, and the reading follows from that count. The word comes from Sanskrit rashi, a sign, and phal, fruit or result, so rashifal means the results for a sign.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Vedic rashifal is read by the Moon sign, the Chandra rashi or janma rashi, which is the sign the Moon stood in when you were born. Western horoscopes use the Sun sign instead, the sign the Sun stood in on your birthday. The two systems also use different zodiacs: Vedic astrology follows the stars, Western astrology follows the seasons, and the gap between them is now about 24 degrees. That is why your Vedic rashi is often one sign behind your Western Sun sign.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Jyotisha, the science behind rashifal, is one of the six Vedangas, the limbs of the Veda, and its oldest surviving text, the Vedanga Jyotisha, covers timekeeping and says nothing about horoscopes. The classical horoscope texts came later, above all the Brihat Parashara Hora Shastra. Read this way, today&apos;s horoscope helps you plan the day around the Moon&apos;s position rather than react to it.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The daily horoscope column itself is a modern invention. The first regular newspaper horoscope column was R. H. Naylor&apos;s in the Sunday Express, starting with a horoscope for the newborn Princess Margaret published on 24 August 1930. The column proved so popular that other British newspapers copied it, and the 12-sign format became the daily reading millions now check each morning.
              </p>
            </div>
          </section>

          <figure>
            <img
              src={rashifalTodaySunriseImage}
              alt="Sun rising over a zodiac wheel at the start of a new day for rashifal today"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              A new day begins. The tool above shows today&apos;s line for your sign.
            </figcaption>
          </figure>

          {/* Section: Today's rashifal for all 12 signs */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Calendar className="w-3.5 h-3.5 text-rose-600" />
                <span>All 12 Signs</span>
              </div>
              <h2 id="todays-rashifal-12-signs" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Today&apos;s rashifal for all 12 signs
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Rashifal today covers the same life areas for every sign: work, money, love and health. Choose your rashi from the list above and read its note.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The table gives the Hindi names of the zodiac signs alongside the English ones, with the tropical dates most English horoscope pages use. Note that these dates are tropical: the Vedic reading itself is by Moon sign, so confirm your rashi by birth details if the dates put you near a boundary. If you want the pair reading rather than the day reading, check{' '}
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
                for the two signs together.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The 12 rashis with Hindi names, dates, elements and ruling planets</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Rashi</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Hindi name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Ruling planet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Aries</td>
                    <td className="px-4 py-2 text-slate-700">Mesh</td>
                    <td className="px-4 py-2 text-slate-700">21 March to 19 April</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Taurus</td>
                    <td className="px-4 py-2 text-slate-700">Vrishabh</td>
                    <td className="px-4 py-2 text-slate-700">20 April to 20 May</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Gemini</td>
                    <td className="px-4 py-2 text-slate-700">Mithun</td>
                    <td className="px-4 py-2 text-slate-700">21 May to 20 June</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Cancer</td>
                    <td className="px-4 py-2 text-slate-700">Kark</td>
                    <td className="px-4 py-2 text-slate-700">21 June to 22 July</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Leo</td>
                    <td className="px-4 py-2 text-slate-700">Simha</td>
                    <td className="px-4 py-2 text-slate-700">23 July to 22 August</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Virgo</td>
                    <td className="px-4 py-2 text-slate-700">Kanya</td>
                    <td className="px-4 py-2 text-slate-700">23 August to 22 September</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Libra</td>
                    <td className="px-4 py-2 text-slate-700">Tula</td>
                    <td className="px-4 py-2 text-slate-700">23 September to 22 October</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Scorpio</td>
                    <td className="px-4 py-2 text-slate-700">Vrishchik</td>
                    <td className="px-4 py-2 text-slate-700">23 October to 21 November</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Dhanu</td>
                    <td className="px-4 py-2 text-slate-700">22 November to 21 December</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Makar</td>
                    <td className="px-4 py-2 text-slate-700">22 December to 19 January</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Kumbh</td>
                    <td className="px-4 py-2 text-slate-700">20 January to 18 February</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Meen</td>
                    <td className="px-4 py-2 text-slate-700">19 February to 20 March</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                One slow planet colours every sign&apos;s reading right now. Saturn is in sidereal Pisces from 29 March 2025 to 3 June 2027, so Sade Sati runs for Aquarius, Pisces and Aries Moon signs, and dhaiya runs for Sagittarius and Leo Moon signs. The sign notes below say where each sign stands.
              </p>
            </div>

            {/* Sign notes */}
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="mesh-aries" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♈</span>
                  <span>Mesh (Aries)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mars rules Mesh, a fire sign. Its daily reading looks at courage, new starts and quick decisions. Saturn stands in the 12th house from Mesh, so this is the first phase of Sade Sati, when expenses and rest need more attention than new launches.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="vrishabh-taurus" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♉</span>
                  <span>Vrishabh (Taurus)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Venus rules Vrishabh, an earth sign. Its daily reading looks at money, comfort and steady routines, and at what is worth keeping. Saturn stands in the 11th house from Vrishabh, the house of gains, so steady effort through friends and networks carries extra weight.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="mithun-gemini" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♊</span>
                  <span>Mithun (Gemini)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mercury rules Mithun, an air sign. Its daily reading looks at messages, learning and short trips, and at what needs a clear answer. With the Moon moving fast, a Mithun reading can turn on a single conversation, so the morning note is worth reading before the day fills up.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="kark-cancer" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♋</span>
                  <span>Kark (Cancer)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The Moon rules Kark, a water sign. Its daily reading looks at home, family and mood, and at where to draw a kind line. Jupiter is moving through Kark in 2026, so growth, learning and confidence run through the sign&apos;s readings this year.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="simha-leo" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♌</span>
                  <span>Simha (Leo)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The Sun rules Simha, a fire sign. Its daily reading looks at recognition, authority and being seen, and at where pride helps or gets in the way. Saturn stands in the 8th house from Simha, so this is a dhaiya period, when shared money and deep study need patience.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="kanya-virgo" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♍</span>
                  <span>Kanya (Virgo)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mercury rules Kanya, an earth sign. Its daily reading looks at work, health and detail, and at the small fix that unblocks the day. Kanya readings lean practical: finish the pending task, check the numbers twice, and keep the routine simple.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="tula-libra" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♎</span>
                  <span>Tula (Libra)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Venus rules Tula, an air sign. Its daily reading looks at partnerships, balance and fair dealing, and at the conversation that sets the day. Tula is the sign most readers check for love, and a tula love rashifal is simply the love part of Tula&apos;s daily reading.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="vrishchik-scorpio" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♏</span>
                  <span>Vrishchik (Scorpio)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mars rules Vrishchik, a water sign. Its daily reading looks at shared money, change and research, and at what is better kept private. Vrishchik readings often point to the deep work of the day: the account to fix, the study to finish, the talk to have behind closed doors.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="dhanu-sagittarius" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♐</span>
                  <span>Dhanu (Sagittarius)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Jupiter rules Dhanu, a fire sign. Its daily reading looks at learning, travel and teachers, and at the bigger picture behind a small decision. Saturn stands in the 4th house from Dhanu, so this is a dhaiya period, when home, property and steady routine ask for attention.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="makar-capricorn" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♑</span>
                  <span>Makar (Capricorn)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Saturn rules Makar, an earth sign. Its daily reading looks at career, discipline and long plans, and at the slow work that pays later. Saturn has moved on from the signs around Makar, so its Sade Sati is over, and Saturn now stands in the 3rd house, a traditionally favourable place.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="kumbh-aquarius" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♒</span>
                  <span>Kumbh (Aquarius)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Saturn rules Kumbh, an air sign. Its daily reading looks at friends, ideas and networks, and at the group effort that moves a plan forward. Saturn is in the 2nd house from Kumbh, so this is the last phase of Sade Sati, when money, family and careful speech matter most.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <h3 id="meen-pisces" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mb-2 flex items-center gap-2">
                  <span className="text-2xl">♓</span>
                  <span>Meen (Pisces)</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Jupiter rules Meen, a water sign. Its daily reading looks at rest, compassion and sleep, and at what to let go of. Saturn sits on Meen itself, so this is the peak phase of Sade Sati, a weighty period when structure, rest and honest priorities help most.
                </p>
              </div>
            </div>
          </section>

          {/* Section: How the daily rashifal is calculated */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Compass className="w-3.5 h-3.5 text-rose-600" />
                <span>The Method</span>
              </div>
              <h2 id="how-rashifal-calculated" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                How the daily rashifal is calculated
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The daily reading starts with the Moon, and that is how rashifal today is worked out. The Moon circles the zodiac in 27.3 days and changes sign about every 2.25 days, so it is the fastest body in the chart and the one that sets the tone of the day. The astrologer finds which sign the Moon is in, then counts that sign from your rashi as the 1st house. That count is the Chandra gochar, and it gives the day its theme.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Each house has a settled theme in the tradition. The Moon is read as supportive in the 1st, 3rd, 6th, 7th, 10th and 11th houses from your rashi, and more testing in the 4th, 8th and 12th. The 2nd, 5th and 9th are mixed and depend on the other planets. When the Moon stands in the 8th house from your rashi, the day is called Chandrashtama, and tradition puts off new work and big decisions on it.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The Moon&apos;s house from your rashi and the traditional theme for the day</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Moon&apos;s house from your rashi</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional theme for the day</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">1st</td>
                    <td className="px-4 py-2 text-slate-700">Focus on self, energy, new starts</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">2nd</td>
                    <td className="px-4 py-2 text-slate-700">Money, family talk, food, speech</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">3rd</td>
                    <td className="px-4 py-2 text-slate-700">Courage, short travel, siblings, communication</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">4th</td>
                    <td className="px-4 py-2 text-slate-700">Home, mother, comfort; mood can feel heavy</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">5th</td>
                    <td className="px-4 py-2 text-slate-700">Creativity, children, romance, study</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">6th</td>
                    <td className="px-4 py-2 text-slate-700">Competition, health routines, clearing debts or tasks</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">7th</td>
                    <td className="px-4 py-2 text-slate-700">Partnerships, spouse, meetings, contracts</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">8th</td>
                    <td className="px-4 py-2 text-slate-700">Chandrashtama: caution, avoid risky decisions</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">9th</td>
                    <td className="px-4 py-2 text-slate-700">Luck, elders, teachers, dharma, long journeys</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">10th</td>
                    <td className="px-4 py-2 text-slate-700">Career, reputation, visibility at work</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">11th</td>
                    <td className="px-4 py-2 text-slate-700">Gains, friends, networks, wishes fulfilled</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">12th</td>
                    <td className="px-4 py-2 text-slate-700">Expenses, rest, sleep, spiritual retreat</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Horoscope predictions change every day because the Moon keeps moving: a new house count each morning means a new theme, even when the slower planets stay put. The day&apos;s panchang adds four more layers: the tithi, the lunar day; the nakshatra, the Moon&apos;s star; the yoga, the Sun-Moon angle; and the karana. There are 27 nakshatras, each 13 degrees 20 minutes wide, and the Moon spends about one day in each. The same panchang that fixes the rashifal also lists the tithi for fasts and the dates of upcoming festivals.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The slower planets set the background. The Sun spends roughly a month in each sign, so it shapes the month, while Jupiter, Saturn and Rahu-Ketu take months or years to move, so they shape the year.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The nine planets today, the Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu, are the raw material of the reading, and their positions are worked out from an ephemeris in the sidereal zodiac. The tropical and sidereal zodiacs differ by about 24 degrees, which is why two sites can show different signs for the same day. That gap comes from the precession of the equinoxes.
              </p>
            </div>
          </section>

          {/* Section: Rashifal by date of birth */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Calendar className="w-3.5 h-3.5 text-rose-600" />
                <span>By Date of Birth</span>
              </div>
              <h2 id="rashifal-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Rashifal by date of birth
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Rashifal today by date of birth starts with your Moon sign, and your Moon sign comes from your birth chart. You need the birth date, the birth time and the place of birth, because the Moon can change sign during the day you were born. The Moon stays in one sign for about 54 hours, so the date alone is usually enough, and the time only decides the matter on the day the Moon changes sign.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A rashifal as per date of birth is the same reading as any daily rashifal, and a daily horoscope by date of birth is the same idea in English, with the Moon sign fixed by your birth details instead of guessed from a date range. A today horoscope by date of birth works the same way, and a rashifal according to date of birth is simply the same phrase in different words. If you have no birth time at all, read the rashifal for both signs on either side of the change and see which fits your life better. Readers also search for date of birth se rashifal, the same idea in Hindi.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                There is a second way to find your rashi, by name. In many Indian families a baby&apos;s name is picked from syllables linked to the birth nakshatra, and each part of a nakshatra belongs to a rashi, so the first syllable of your name points to your naam rashi.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                This helps when you have no birth details at all, but it is only as accurate as the way your name was chosen. If your name was not picked by nakshatra, your naam rashi may not be your real Moon sign. A{' '}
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
                gives your Moon sign from your birth details, and that is the surer route.
              </p>
            </div>
          </section>

          <figure>
            <img
              src={rashifalTodayMorningTeaImage}
              alt="Reading the morning rashifal with a cup of tea by the window"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              A quiet minute with tea and the morning reading. Love line first, then the day.
            </figcaption>
          </figure>

          {/* Section: Love rashifal today */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Heart className="w-3.5 h-3.5 text-rose-600" />
                <span>Love</span>
              </div>
              <h2 id="love-rashifal-today" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Love rashifal today
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Aaj ka love rashifal is the love part of the daily reading: how the day looks for couples, for singles and for talks that matter. It is read from the 5th house for romance and the 7th house for partnership, and from Venus, the planet of love and comfort. A good day in this part of the reading means conversations go smoothly and small gestures land well, while a cautious day means slow down and say less.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The same reading covers the week as well. A weekly love rashifal follows the Moon through about three sign changes in seven days, so it reads as three daily moods rather than one steady week. For the daily love note itself, the{' '}
                <a
                  href="/love-horoscope/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-horoscope/');
                  }}
                  className="text-rose-600 hover:underline font-semibold"
                >
                  love horoscope
                </a>{' '}
                on this site gives the love reading for each sign.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A tula love rashifal is a common search, because Libra is the sign of partnership itself. The advice stays the same whatever the sign: read the note, take the nudge, and leave the big decisions for a calm day.
              </p>
            </div>
          </section>

          {/* Section: Rashifal today in Hindi */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Flame className="w-3.5 h-3.5 text-rose-600" />
                <span>Hindi</span>
              </div>
              <h2 id="rashifal-today-in-hindi" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Rashifal today in Hindi
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Aaj ka rashifal hindi is the same daily reading in Hindi, and most Indian astrology sites publish both versions side by side. Readers type aj ka rashifal when they want the quick Hindi spelling, and aaj ka rashifal hindi when they want the full Hindi page. The Hindi names of the signs are Mesh, Vrishabh, Mithun, Kark, Simha, Kanya, Tula, Vrishchik, Dhanu, Makar, Kumbh and Meen.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hindi is the reason these pages draw such large readership. Hindi was the mother tongue of 43.63 percent of Indians, about 528 million people, in Census 2011, and 57.11 percent spoke Hindi as a first, second or third language. A Hindi rashifal page therefore reaches readers who never search in English, and the English and Hindi readings say the same thing.
              </p>
            </div>
          </section>

          {/* Section: Daily, weekly, monthly and yearly rashifal */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Clock className="w-3.5 h-3.5 text-rose-600" />
                <span>Daily, Weekly, Yearly</span>
              </div>
              <h2 id="daily-weekly-yearly" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Daily, weekly, monthly and yearly rashifal
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A daily rashifal follows the Moon, so it changes every day. A weekly rashifal follows the Moon through about three signs, a monthly rashifal follows the Sun through one sign, and a yearly rashifal follows the slow planets, Jupiter, Saturn and Rahu-Ketu. The longer the span, the broader the reading, and the daily one is the only one that speaks to today.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Old yearly archives stay online long after their year ends. The love rashifal 2022 and love rashifal 2023 pages still appear in search, but they describe past years, so only the daily reading applies to today. If a page shows a year in its title, check that the year is the current one before you read it as today&apos;s guidance.
              </p>
            </div>
          </section>

          {/* Section: Today's lucky number and lucky colour */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Sparkles className="w-3.5 h-3.5 text-rose-600" />
                <span>Lucky Number &amp; Colour</span>
              </div>
              <h2 id="lucky-number-colour" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Today&apos;s lucky number and lucky colour
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Every sign has a lucky number and a lucky colour, and both come from its ruling planet, not from the sign itself. The numbers are planetary: Sun 1, Moon 2, Jupiter 3, Rahu 4, Mercury 5, Venus 6, Ketu 7, Saturn 8, Mars 9. A sign inherits the number of its ruler, so two signs that share a ruler share a number.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Each planet, its lucky number, traditional colours and weekday</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional colours</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Weekday</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                    <td className="px-4 py-2 text-slate-700">1</td>
                    <td className="px-4 py-2 text-slate-700">Orange, gold</td>
                    <td className="px-4 py-2 text-slate-700">Sunday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                    <td className="px-4 py-2 text-slate-700">2</td>
                    <td className="px-4 py-2 text-slate-700">White, silver</td>
                    <td className="px-4 py-2 text-slate-700">Monday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                    <td className="px-4 py-2 text-slate-700">9</td>
                    <td className="px-4 py-2 text-slate-700">Red</td>
                    <td className="px-4 py-2 text-slate-700">Tuesday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                    <td className="px-4 py-2 text-slate-700">5</td>
                    <td className="px-4 py-2 text-slate-700">Green</td>
                    <td className="px-4 py-2 text-slate-700">Wednesday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                    <td className="px-4 py-2 text-slate-700">3</td>
                    <td className="px-4 py-2 text-slate-700">Yellow</td>
                    <td className="px-4 py-2 text-slate-700">Thursday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                    <td className="px-4 py-2 text-slate-700">6</td>
                    <td className="px-4 py-2 text-slate-700">White, pink</td>
                    <td className="px-4 py-2 text-slate-700">Friday</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                    <td className="px-4 py-2 text-slate-700">8</td>
                    <td className="px-4 py-2 text-slate-700">Blue, black</td>
                    <td className="px-4 py-2 text-slate-700">Saturday</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Rahu is 4 and Ketu is 7 in this system, but neither number appears as a sign&apos;s lucky number, because Rahu and Ketu rule no sign. The colours track the same planetary links: Mars is red, Mercury is green, Jupiter is yellow, Saturn is black and dark blue, and the Moon is white and silver. These are traditional associations, not causes, and the tradition itself does not claim that a colour brings a result.
              </p>
            </div>
          </section>

          {/* Section: How accurate is rashifal */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Compass className="w-3.5 h-3.5 text-rose-600" />
                <span>Accuracy</span>
              </div>
              <h2 id="how-accurate-is-rashifal" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                How accurate is rashifal
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A 12-sign rashifal is written for roughly one twelfth of the population, so it shows broad trends, not a personal reading. Your lagna, your running dasha and the rest of your chart decide how much of a sign reading applies to you, and a birth chart is where that gets answered. A daily note is best read as a nudge: slow down, speak gently, finish pending work, or call an elder.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The sharpest test of astrology ran in 1985. In Carlson&apos;s double-blind test published in Nature, astrologers matched natal charts to the correct personality profile in 40 of 116 trials, 34 percent, against 33 percent by chance, after predicting at least 50 percent. A 2009 reanalysis by Ertel found a small, marginally significant advantage in the same data, at p = .054, and said it did not establish astrology empirically. One study cannot settle the question, but it sets the honest limit: a sign reading is guidance, not a forecast.
              </p>
            </div>
          </section>

          {/* Closing */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Rashifal today is a short morning habit: find your Moon sign, read its note, and carry the nudge into the day. The method is old, the sky is new each morning, and the reading is only as good as the chart behind it. Explore more daily astrology tools on Calculate Love, from the birth chart calculator to the love horoscope, and read the note as guidance, not as a verdict.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Disclaimer: this reading is general guidance based on the traditional Vedic method, and it is not medical, legal or financial advice.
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
