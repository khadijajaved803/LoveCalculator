import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { CalculationLoader } from '../components/CalculationLoader';
import { KundaliDisplayCard } from '../components/KundaliDisplayCard';
import {
  generateKundali,
  KundaliInputMode,
  KundaliReport,
} from '../lib/kundaliChartEngine';
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  HelpCircle,
  Award,
  ChevronDown,
  Layers,
  Star,
  Users,
  Compass,
  ShieldCheck,
  BookOpen,
  Heart,
} from 'lucide-react';
import kundaliWheelImage from '../assets/images/kundali-birth-chart-wheel.webp';
import kundaliAstrologerImage from '../assets/images/kundali-astrologer-reading-chart.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const KundaliPage: React.FC<Props> = ({ onNavigate }) => {
  // Modes: 'full' | 'dob-only' | 'name-only'
  const [mode, setMode] = useState<KundaliInputMode>('full');

  // User input states
  const [name, setName] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');

  // Status
  const [isCalculating, setIsCalculating] = useState(false);
  const [report, setReport] = useState<KundaliReport | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'full') {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
      if (!dob) {
        setError('Please select your date of birth.');
        return;
      }
    } else if (mode === 'dob-only') {
      if (!dob) {
        setError('Please select your date of birth.');
        return;
      }
    } else if (mode === 'name-only') {
      if (!name.trim()) {
        setError('Please enter your name.');
        return;
      }
    }

    setIsCalculating(true);
    setTimeout(() => {
      const generated = generateKundali(
        {
          name: name.trim() || 'Native',
          gender,
          dob,
          birthTime,
          birthPlace,
        },
        mode
      );
      setReport(generated);
      setIsCalculating(false);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }, 600);
  };

  const handleReset = () => {
    setReport(null);
    setName('');
    setGender('Prefer not to say');
    setDob('');
    setBirthTime('');
    setBirthPlace('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqs = [
    {
      question: 'What is a kundali in Vedic astrology?',
      answer:
        'A kundli is a birth chart showing the Ascendant and the position of every planet at your time and place of birth. Vedic astrologers read the signs, houses and planets together.',
    },
    {
      question: 'How do I make a kundli by date of birth?',
      answer:
        'Enter your name, date, time and place of birth in the form on this page and press generate. Your Lagna and Navamsa charts, planet table, dasha and yogas open on the same page, free of charge.',
    },
    {
      question: 'Can I make a kundli without my birth time?',
      answer:
        'You can enter an approximate time, but the Lagna, houses, D9 chart and dasha dates may be wrong. The Moon sign is usually still correct. Check hospital or municipal records first, and ask an astrologer about birth-time rectification if no record exists.',
    },
    {
      question: 'Is this kundali free?',
      answer:
        'Yes. The chart, the divisional charts, the dasha, the yogas and the doshas are free, with no sign-up and no payment.',
    },
    {
      question: 'How long does each Mahadasha last?',
      answer:
        'Ketu 7 years, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19 and Mercury 17, adding up to 120 years. You start in the period of your Moon\'s nakshatra lord, with only the unexpired balance left.',
    },
    {
      question: 'What is the difference between a kundali and a horoscope?',
      answer:
        'A kundli is calculated from your exact birth date, time and place. A newspaper horoscope is a general forecast for everyone who shares a Sun or Moon sign, so it cannot reflect your own chart.',
    },
    {
      question: 'What is Raj Yoga in a kundli?',
      answer:
        'Raj Yoga is the name for a combination in which the lords of the kendra and trikona houses join, and tradition reads it as a rise in status. It is read from the whole chart, not from one planet alone, and the dasha decides when it shows.',
    },
    {
      question: 'How do I check my kundli for love marriage?',
      answer:
        'Read the 7th house and its lord, Venus and Jupiter, and the dasha running now. Then run the matching check on the two charts and read the eight kootas. A love marriage is read from the same chart as an arranged one; the chart does not know how the two people met.',
    },
    {
      question: 'Does your kundali change with time?',
      answer:
        'No. The chart is fixed at your birth, and the positions never move. What changes is the dasha you are running and the transits passing over your chart, so the same chart reads differently at different ages.',
    },
    {
      question: 'Is the Western natal chart different from a Vedic kundli?',
      answer:
        'Yes. The Western chart uses the tropical zodiac and the Vedic chart uses the sidereal zodiac, so your signs can differ by about one sign. The houses and the reading method differ too, though both start from the same birth moment.',
    },
    {
      question: 'How is marriage age calculated from a kundli?',
      answer:
        'It is not a fixed date. Astrologers read the 7th house, Venus and Jupiter, and the dasha and transits running at the time, and they give a likely window, not a year. Any site that names an exact age from a chart alone is guessing.',
    },
    {
      question: 'Can a birth chart predict marriage, children or wealth?',
      answer:
        'It can show the houses and periods linked to those areas, and an astrologer reads them together with the dasha. It cannot promise a date or an outcome, and no chart on its own settles a decision about marriage, children or money.',
    },
    {
      question: 'How do I find my Lagna, Rashi and Nakshatra?',
      answer:
        'Your Lagna is the rising sign, shown in the summary and as the first house in the chart. Your Rashi is the sign the Moon was in, and your Nakshatra is the 13°20\' segment the Moon was crossing. The date alone is not enough, because the Moon moves about 13 degrees a day. A sun-sign horoscope cannot tell you whether you are in Sade Sati, because Sade Sati is counted from your Vedic Moon sign, not your Western Sun sign.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Kundali Free Online by Date of Birth and Time',
    'url': 'https://calculatelove.online/kundali/',
    'description': 'Kundali: free online chart by date of birth and time with Lagna, Rashi, Nakshatra, dasha, yogas and doshas.',
    'applicationCategory': 'LifestyleApplication',
    'operatingSystem': 'Web browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
    },
  };

  return (
    <>
      <SEOHead
        title="Kundali Free Online by Date of Birth and Time | Calculate Love"
        description="Kundali: free online chart by date of birth and time with Lagna, Rashi, Nakshatra, dasha, yogas and doshas."
        canonicalPath="/kundali/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Kundali', href: '/kundali/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5 text-amber-600" />
            <span>Vedic Janam Kundali Generator &amp; Planetary Analysis</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Kundali: Free Online Birth Chart by Date of Birth and Time
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A kundali is a map of the sky at the moment you were born. It records where the Sun, Moon and planets stood, which sign was rising on the eastern horizon, and how the twelve houses fall around that rising sign. In India it is called a janam kundli, and the same chart is also known as a janam patri or a Vedic birth chart. You need only your date, time and place of birth to make one, and this page shows you how to read it.
          </p>
        </div>

        {/* Tool Card at the Top */}
        <div className="rounded-3xl bg-white border border-amber-100 shadow-xl p-6 sm:p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />

          {/* Copy on the tool card */}
          <div className="text-center mb-6">
            <p className="text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 inline-block px-4 py-1.5 rounded-full border border-amber-200">
              Free kundali online, no app needed, no sign-up.
            </p>
          </div>

          {/* Mode Selector Tabs */}
          <div className="flex p-1 bg-slate-100/90 rounded-2xl mb-6 max-w-md mx-auto text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setMode('full');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'full'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Date &amp; Time (Full)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('dob-only');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'dob-only'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              By DOB Only
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('name-only');
                setError('');
              }}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                mode === 'name-only'
                  ? 'bg-white text-rose-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              By Name Only
            </button>
          </div>

          {/* Generator Form */}
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50/30 via-white to-orange-50/30 border border-amber-100/80 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                {mode !== 'dob-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aryan Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* Gender */}
                {mode !== 'dob-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Gender <span className="text-[10px] text-slate-400 font-normal">(optional)</span>
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm transition-all bg-white"
                    >
                      <option value="Prefer not to say">Prefer not to say</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                    </select>
                  </div>
                )}

                {/* Date of Birth */}
                {mode !== 'name-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* Birth Time */}
                {mode === 'full' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Birth Time <span className="text-[10px] text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="time"
                      value={birthTime}
                      onChange={(e) => setBirthTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* Birth Place */}
                {mode !== 'name-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Birth Place <span className="text-[10px] text-slate-400 font-normal">(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={birthPlace}
                      onChange={(e) => setBirthPlace(e.target.value)}
                      placeholder="City or Town (e.g. New Delhi)"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium text-center">
                {error}
              </div>
            )}

            {/* Submit Action */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full sm:w-auto min-w-[280px] px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-amber-600 via-orange-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 shadow-lg shadow-orange-500/20 active:scale-[0.99] transition-all text-sm flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Generate Free Janam Kundali</span>
              </button>
            </div>
          </form>

          {/* Loader */}
          {isCalculating && (
            <div className="mt-8">
              <CalculationLoader
                name1={name || 'Native'}
                name2="Cosmic Sky"
                type="dob"
                minDuration={600}
                maxDuration={1200}
                onComplete={() => {}}
              />
            </div>
          )}

          {/* Report Display Result */}
          {report && !isCalculating && (
            <div className="mt-10 pt-8 border-t border-amber-100">
              <KundaliDisplayCard
                report={report}
                onReset={handleReset}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>

        {/* Quick answer: below the calculator so the tool sits above the fold */}
        <blockquote className="mb-12 rounded-r-2xl border-l-4 border-amber-500 bg-amber-50/70 px-5 py-4 text-left">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Make yours now:{' '}
            <a href="#make-your-kundli-online" className="text-rose-600 hover:underline font-semibold">
              make your free kundli
            </a>
            {' '}with your date, time and place of birth. The chart, the planet table and the dasha timeline all open on this page in this free online tool, with no sign-up.
          </p>
        </blockquote>

      {/* Unique In-Depth Editorial Showcase & Guide Section */}
      <div className="mt-12 space-y-12">
        {/* Section 1: What is a kundali */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Compass className="w-3.5 h-3.5 text-amber-600" />
              <span>The Basics</span>
            </div>
            <h2 id="what-is-a-kundali" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What is a kundali
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A kundli is a birth chart made from the exact moment and place of birth. The nine grahas, Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu, are placed in the twelve signs and the twelve houses of the sidereal zodiac. The sign rising on the eastern horizon at that moment is the Lagna, and it sets the layout of the whole chart. That is the whole method: positions, signs and houses, read together.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kundali shows the same chart that a pandit would draw by hand, only faster. The calculation is astronomy: the positions come from an ephemeris, the same kind of table astronomers use, and the houses follow from the birth time and place. The reading that follows is the traditional part, and it is where different astrologers can disagree. The chart itself does not change; the interpretation does.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Janam kundli, janam patri, jatakam and birth chart all mean the same thing. A newspaper horoscope is different: it is one forecast for everyone born under a sign, while a kundli depends on your exact date, time and place. That is why a kundli is personal and a horoscope is general.
            </p>
          </div>
          <figure className="max-w-3xl">
            <img
              src={kundaliWheelImage}
              alt="Kundli birth chart wheel in the North Indian style, with the twelve houses and planet symbols"
              width="1200"
              height="1200"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              The twelve houses of a kundli, with the planets placed as they were at birth.
            </figcaption>
          </figure>
        </section>

        {/* Section 2: What your kundli includes */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Parts</span>
            </div>
            <h2 id="what-your-kundli-includes" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What your kundli includes
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A full kundali has more than the diamond chart. It has the Lagna, the Moon sign and the nakshatra, the nine planets with their signs and houses, the twelve houses, the dasha timeline, and the yogas and doshas that shape the reading. Here is what each part is.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li><strong>Lagna (Ascendant):</strong> the rising sign and the layout of the chart.</li>
              <li><strong>Rashi (Moon sign):</strong> the sign the Moon was in, used for dasha and Sade Sati.</li>
              <li><strong>Nakshatra:</strong> your birth star, the 13°20&apos; segment the Moon was crossing.</li>
              <li><strong>The nine planets:</strong> Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu.</li>
              <li><strong>The twelve houses:</strong> one for each area of life, from self to foreign lands.</li>
              <li><strong>Vimshottari dasha:</strong> your life timeline of planetary periods.</li>
              <li><strong>Yogas and doshas:</strong> the combinations that strengthen or strain the chart.</li>
              <li><strong>Divisional charts:</strong> D1, D9 and others that confirm what the main chart shows.</li>
            </ul>
            <h3 id="lagna-rising-sign" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Lagna: the rising sign
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Lagna is the sign rising on the eastern horizon at your birth, and it is the most personal point in the chart. It changes roughly every two hours, so it is the part that most depends on an exact birth time. The Lagna sets the 1st house, and the other eleven houses follow from it in order. Two people born on the same day in the same city can have different Lagnas if they were born hours apart, and their charts will read differently from the first house on.
            </p>
            <h3 id="rashi-and-nakshatra" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Rashi and Nakshatra
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your Rashi is the sign the Moon was in at your birth, and in India it is usually what people mean by &quot;your sign&quot;. The dasha timing and Sade Sati are both measured from it. Your nakshatra is finer: the Moon crosses 27 nakshatras, each an equal 13°20&apos; slice of the sky, from Ashwini to Revati.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Moon takes about 27.3 days to circle the zodiac, spending about one day in each nakshatra. Each nakshatra is cut into four padas of 3°20&apos; each, giving 108 padas in all, and the pada fixes the first syllable of a traditional name. The dasha you start in comes from the Moon&apos;s nakshatra, not from the Lagna, so two people born on the same day can run different dashas if the Moon crossed into a new nakshatra.
            </p>
            <h3 id="the-nine-planets" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              The nine planets
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The chart holds nine grahas. The Sun and Moon lead them, followed by the five visible planets Mars, Mercury, Jupiter, Venus and Saturn. The last two are the nodes, Rahu and Ketu, which are not bodies but the two points where the Moon&apos;s path crosses the Sun&apos;s path, and they are always exactly opposite each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Each planet has a sign, a house, a degree and a nakshatra in your chart, and a planet is read by all four together. A planet can also be retrograde, combust or vargottama, and each of those marks changes how strongly it speaks.
            </p>
            <h3 id="the-twelve-zodiac-signs" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              The twelve zodiac signs
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The twelve signs run Mesha, Vrishabha, Mithuna, Karka, Simha, Kanya, Tula, Vrishchika, Dhanu, Makara, Kumbha and Meena. In the sidereal zodiac used here, each sign is 30° wide, and your Lagna decides which sign sits in the 1st house. A Western Sun sign can differ by one sign, because the Western zodiac is tropical and does not shift with the precession of the equinoxes. That is the most common reason a Vedic chart and a Western chart give different signs for the same person.
            </p>
          </div>
        </section>

        {/* Section 3: The twelve houses and what they mean */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Star className="w-3.5 h-3.5 text-rose-600" />
              <span>The Houses</span>
            </div>
            <h2 id="the-twelve-houses" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The twelve houses and what they mean
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each house covers one area of life, and the planets in it show how that area plays out. Read the house, then the planet in it, then the lord of the house, in that order.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The twelve houses and the main themes of each one</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">House</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Main themes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1st</td>
                  <td className="px-4 py-2 text-slate-700">Self, body, temperament</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2nd</td>
                  <td className="px-4 py-2 text-slate-700">Money, family, speech</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3rd</td>
                  <td className="px-4 py-2 text-slate-700">Courage, siblings, effort</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4th</td>
                  <td className="px-4 py-2 text-slate-700">Home, mother, peace of mind</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5th</td>
                  <td className="px-4 py-2 text-slate-700">Education, creativity, children</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6th</td>
                  <td className="px-4 py-2 text-slate-700">Health, debts, daily work</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7th</td>
                  <td className="px-4 py-2 text-slate-700">Marriage, partnerships</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8th</td>
                  <td className="px-4 py-2 text-slate-700">Change, longevity, hidden matters</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9th</td>
                  <td className="px-4 py-2 text-slate-700">Luck, father, higher learning</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">10th</td>
                  <td className="px-4 py-2 text-slate-700">Career, status, reputation</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">11th</td>
                  <td className="px-4 py-2 text-slate-700">Income, gains, friends</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">12th</td>
                  <td className="px-4 py-2 text-slate-700">Expenses, retreat, foreign lands</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Houses also fall into groups. Houses 1, 4, 7 and 10 are the kendras, the angles that carry the most weight. Houses 1, 5 and 9 are the trikonas, the supportive trines.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Houses 6, 8 and 12 are the dusthanas, the harder houses. Houses 2 and 7 are the maraka houses. No house is good or bad on its own; the planets in it and the running dasha matter more.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An empty house does not mean that area of life is empty. The lord of the house still sits somewhere, and its placement speaks for the house. A planet can also sit in a different house in the Bhava Chalit chart than in the sign chart, because Bhava Chalit divides the houses by the exact Lagna degree instead of by whole signs.
            </p>
          </div>
        </section>

        {/* Section 4: How Vimshottari dasha works */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              The Timeline
            </span>
            <h2 id="how-vimshottari-dasha-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How Vimshottari dasha works
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              Vimshottari is a 120-year cycle of planetary periods, and it is the dasha most charts use. Nobody starts at the beginning. You begin in the period of the planet that rules your Moon&apos;s nakshatra, with only the unused part of it left.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-white/20 rounded-2xl overflow-hidden">
              <caption className="sr-only">The nine Vimshottari dasha lords and how many years each one lasts</caption>
              <thead>
                <tr className="bg-white/10 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Dasha lord</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Years</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Ketu</td>
                  <td className="px-4 py-2 font-mono text-slate-300">7</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Venus</td>
                  <td className="px-4 py-2 font-mono text-slate-300">20</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Sun</td>
                  <td className="px-4 py-2 font-mono text-slate-300">6</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Moon</td>
                  <td className="px-4 py-2 font-mono text-slate-300">10</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Mars</td>
                  <td className="px-4 py-2 font-mono text-slate-300">7</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Rahu</td>
                  <td className="px-4 py-2 font-mono text-slate-300">18</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Jupiter</td>
                  <td className="px-4 py-2 font-mono text-slate-300">16</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Saturn</td>
                  <td className="px-4 py-2 font-mono text-slate-300">19</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">Mercury</td>
                  <td className="px-4 py-2 font-mono text-slate-300">17</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Here is how the balance is worked out. If the Moon is at 5° Aries in Ashwini, it has covered 5° of Ashwini&apos;s 13°20&apos;, which is 37.5 percent, so 62.5 percent of Ketu&apos;s 7 years remains, about 4 years 4 and a half months. Venus Mahadasha then begins. Sub-periods split time the same way: the Venus-in-Venus Antardasha lasts 20 times 20 divided by 120, about 3 years 4 months.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Astrologers use dasha to talk about when a theme may become more visible. It does not promise that an event lands on a particular date. The dasha dates slide if the birth time is off, because the Moon&apos;s nakshatra and degree decide where the cycle starts. Longer-range views also exist, such as the Chakra 10-year prediction and the Sudarshana forecast, but Vimshottari is the one almost every chart starts with.
            </p>
          </div>
        </section>

        {/* Section 5: North Indian vs South Indian chart */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>The Styles</span>
            </div>
            <h2 id="north-indian-vs-south-indian-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              North Indian vs South Indian chart
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The same chart can be drawn two ways, and both show exactly the same information. The calculation underneath is identical; only the drawing changes.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">How the North Indian and South Indian chart styles differ</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold"><span className="sr-only">Aspect</span></th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">North Indian</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">South Indian</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Shape</td>
                  <td className="px-4 py-2 text-slate-700">Diamond of triangles and kites</td>
                  <td className="px-4 py-2 text-slate-700">4 by 4 square grid, twelve outer boxes</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">What stays fixed</td>
                  <td className="px-4 py-2 text-slate-700">Houses: 1st always top-centre</td>
                  <td className="px-4 py-2 text-slate-700">Signs: Pisces always top-left</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">What moves</td>
                  <td className="px-4 py-2 text-slate-700">Sign numbers rotate to your Lagna</td>
                  <td className="px-4 py-2 text-slate-700">The Lagna marker; houses counted from it</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Direction</td>
                  <td className="px-4 py-2 text-slate-700">Houses run anticlockwise</td>
                  <td className="px-4 py-2 text-slate-700">Signs run clockwise</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-bold text-slate-900">Common in</td>
                  <td className="px-4 py-2 text-slate-700">North and central India</td>
                  <td className="px-4 py-2 text-slate-700">Tamil Nadu, Kerala, Karnataka, Andhra, Telangana</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Beyond the main chart there are divisional charts. The D1 Lagna chart is the main chart, and the D9 Navamsa is traditionally checked for marriage and a planet&apos;s real strength. There are 16 divisional charts in all, called Shodashvarga, and D10 is the one most often read for career. Start with the D1 and use the D9 to confirm what you see.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A third East Indian style is used in Bengal, Odisha and Assam, with the signs fixed, Mesha in the top-centre section and the signs running anticlockwise. In Tamil Nadu the same chart is drawn as a jathagam online, and in Kerala it is called a jathakam. A jathakam based on date of birth and time works the same way as a North Indian kundli, and the numbers are the same in both.
            </p>
          </div>
        </section>

        {/* Section 6: How to make your kundali online */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Calendar className="w-3.5 h-3.5 text-rose-600" />
              <span>Make Yours</span>
            </div>
            <h2 id="make-your-kundli-online" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to make your kundali online
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Kundli making is a fixed set of calculations, and a free kundli online does all of them in one pass. You do not need to visit an astrologer, wait for a pandit or download any software. Here are the steps.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Enter your name and gender. The name only helps you find the chart later.</li>
              <li>Enter your date of birth. Copy it from a birth certificate if you have one.</li>
              <li>Enter your exact time of birth. Use the recorded time and check AM or PM.</li>
              <li>Enter your place of birth. The chart is worked out from the date and time.</li>
              <li>Press generate. The Lagna and Navamsa charts, the planet table and the dasha timeline open on the same page.</li>
            </ol>
            <h3 id="how-the-calculation-works" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              How the calculation works
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Planet positions here are a simplified calculation from your birth date and time, not a full ephemeris. The tool uses whole-sign houses, places Ketu exactly opposite Rahu, and starts the dasha dates from the Moon&apos;s nakshatra. This page works like a{' '}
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
              {' '}that follows the Vedic system, so your signs here can differ from a Western chart.
            </p>
            <h3 id="your-data-and-privacy" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Your data and privacy
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A good kundli maker asks for nothing it does not need. This one is free and needs no sign-up, no OTP and no email. Your name, date and place never appear in the result link, and the chart is calculated in your browser, so your birth details never leave your device. You can save it or print it for later.
            </p>
          </div>
        </section>

        {/* Section 7: Why birth time matters */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Accuracy</span>
            </div>
            <h2 id="why-birth-time-matters" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Why birth time matters
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The date fixes the slow planets and the dasha sequence. The time fixes your Lagna and the Moon degree, which change roughly every two hours and every fifty minutes respectively. A few minutes can move the Lagna degree, and a few hours can change the Lagna sign. These are the mistakes seen most often.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li><strong>AM and PM swapped.</strong> The chart still looks believable, but the Ascendant can move about six signs.</li>
              <li><strong>Wrong town.</strong> Many place names repeat, so choose the suggestion showing the right district or state.</li>
              <li><strong>Rounded time.</strong> &quot;Around 6&quot; is a guess, and if your Lagna degree is close to 0° or 30°, a small error can change the sign.</li>
              <li><strong>Midnight births.</strong> A baby born at 1:30 AM on the 15th was born on the 15th, even if the family says &quot;the night of the 14th.&quot;</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you do not know your birth time, look at hospital papers, municipal records, school forms or an old janam patri. Without a time, the Moon sign is still right for most birthdays, but the Lagna, houses, D9 and dasha dates are not reliable.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Entering 12:00 noon as a placeholder gives arbitrary houses, so do not read anything into them. An experienced astrologer can try birth-time rectification, though results vary between practitioners. If you only know the dates, a{' '}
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
              {' '}gives a quick compatibility read, while a full kundli needs the time and place too.
            </p>
          </div>
        </section>

        {/* Section 8: How to read your kundli */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Reading It</span>
            </div>
            <h2 id="how-to-read-your-kundli" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to read your kundli
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Read the chart in a fixed order, and do not start with a single planet. The chart is read as a whole, and one placement is never a verdict on its own.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Start with the Lagna. Note the rising sign and its lord, and which houses that lord touches.</li>
              <li>Read the Moon sign and the nakshatra. They set the dasha and the mind&apos;s baseline.</li>
              <li>Read the dasha you are running now, with its start and end dates.</li>
              <li>Check each planet&apos;s sign, house and dignity, and whether it is retrograde or combust.</li>
              <li>Check the D9 Navamsa to confirm what the D1 shows, then read the yogas and doshas together.</li>
            </ol>
            <p className="text-sm text-slate-600 leading-relaxed">
              Here is a worked example using a sample chart. Take a chart with Leo rising and the Moon in Pisces in Revati. The first check is the Lagna lord, the Sun, and where it sits.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The second is the Moon&apos;s nakshatra, Revati, which sets Mercury as the dasha lord. The third is the dasha running now. A single placement, like Saturn in the 7th or the Moon in the 8th, is not a verdict on its own: the sign, the planet&apos;s strength, its aspects and the running dasha all change what it says.
            </p>
          </div>
          <figure className="max-w-3xl">
            <img
              src={kundaliAstrologerImage}
              alt="A Vedic astrologer reading a kundli chart by lamplight"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Reading a kundli means reading the planets in their houses. The chart is the starting point, not the answer.
            </figcaption>
          </figure>
        </section>

        {/* Section 9: What a kundli can help with */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              <span>Uses</span>
            </div>
            <h2 id="what-a-kundli-can-help-with" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What a kundli can help with
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A kundli is a starting point for questions, not an answer on its own. Here is what people most often use it for.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li><strong>Career and business:</strong> the 10th house, its lord and the running dasha.</li>
              <li><strong>Marriage and relationships:</strong> the 7th house, Venus and Jupiter.</li>
              <li><strong>Finance:</strong> the 2nd and 11th houses and the yogas for wealth.</li>
              <li><strong>Education:</strong> the 5th house and Mercury, and the dasha running through school years.</li>
              <li><strong>Family:</strong> the 2nd and 4th houses and the Moon&apos;s strength.</li>
              <li><strong>Health:</strong> the 6th house, the Lagna and Saturn&apos;s transits.</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same 27 nakshatras carry muhurta temperaments, so a kundli is also used to pick dates for weddings and other beginnings, not only to read personality. If you search for a kundli near me, you will find astrologers who read the same chart in person, and they will ask for the same three details: date, time and place.
            </p>
          </div>
        </section>

        {/* Section 10: Free kundali vs paid report */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>Free vs Paid</span>
            </div>
            <h2 id="free-kundli-vs-paid-report" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Free kundali vs paid report
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A free kundali gives you the full calculated chart and the full dasha timeline. The paid reports give you the interpretation, which is where most people actually need help. Here is how they compare.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">What a free kundli gives you compared with a paid report</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What you get</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Free kundli</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Paid report</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Lagna, D9 and planet table</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Vimshottari dasha timeline</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Yogas and doshas listed</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                  <td className="px-4 py-2 text-slate-700">Yes, with remedies</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Written interpretation</td>
                  <td className="px-4 py-2 text-slate-700">Short notes</td>
                  <td className="px-4 py-2 text-slate-700">Full reading</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">One-to-one astrologer time</td>
                  <td className="px-4 py-2 text-slate-700">No</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Price</td>
                  <td className="px-4 py-2 text-slate-700">Free</td>
                  <td className="px-4 py-2 text-slate-700">Paid</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              You can make a kundli in a kundli app on your phone, in a free kundli software program on a computer, or in a kundli maker on the web. A kundli online check gives you the same chart as a desktop program when the settings match. An ai kundli adds a written reading to the same calculation, and a kundli generator turns a date, time and place into the positions of the nine grahas against the sidereal zodiac. A free kundli analysis on this page gives you the chart, the dasha and the yogas without asking for payment or a login.
            </p>
          </div>
        </section>

        {/* Section 11: Kundali matching for marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Users className="w-3.5 h-3.5 text-rose-600" />
              <span>Marriage</span>
            </div>
            <h2 id="kundli-matching-for-marriage" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Kundali matching for marriage
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Kundli matching compares two birth charts before a marriage. In the north this is usually the Ashtakoota, or eight-part, score, called guna milan, out of 36 points. In the south it is the Dasha porutham, or ten agreements. Both use the Moon&apos;s nakshatra and sign of the two people.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The eight Ashtakoota kootas, their points, and what each one compares</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it compares</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Varna</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">The class of the two Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Vashya</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Whether one sign is amenable to the other</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Tara</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">The count between the two nakshatras</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Yoni</td>
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">The animal symbol of each nakshatra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Graha Maitri</td>
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">The friendship of the two Moon-sign lords</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Gana</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">The temperament of each nakshatra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Bhakoot</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">The distance between the two Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Nadi</td>
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">The pulse group of each nakshatra</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A total above 18 is the classical minimum for marriage approval. The modern bands of 18 to 24 average, 24 to 32 good and 32 to 36 excellent appear in no classical text; the Muhurta Martanda only says a total above 18 is auspicious. Nadi and Bhakoot alone hold 15 of the 36 points, so a couple can score well on the first six kootas and still fall under 18 if both are zero.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That is why a match can look strong on the surface and still be called a poor match. Regional guides such as a kundli match marathi tool use the same 36 guna method, and matching by name only guesses the nakshatra from the first syllable of a name, so it is a first look, not the birth-chart match. Read our{' '}
              <a
                href="/blog/love-compatibility-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog/love-compatibility-by-date-of-birth/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                love compatibility guide
              </a>
              {' '}for the full method and what each koota means.
            </p>
            <h3 id="doshas-and-their-remedies" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Doshas and their remedies
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mangal dosha, Kaal Sarp dosha, Pitra dosha and Shani dosha are the four most often checked. Mangal dosha is read from the position of Mars in the chart, and it is the dosha most often checked before a marriage. Kaal Sarp dosha is read when all seven planets fall between Rahu and Ketu.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sade Sati is the roughly seven-and-a-half-year stretch when Saturn passes over the sign before your Moon sign, your Moon sign itself and the sign after it, about two and a half years in each sign, returning about every 29.5 years. Most charts that show a dosha also carry a reason it is reduced, so a dosha on its own is not a verdict. The remedies most often given are simple ones: charity, fasting on a set day, a mantra, or a gemstone, and a good astrologer will first check whether the dosha is cancelled before naming a remedy.
            </p>
          </div>
        </section>

        {/* Section 12: Why your kundali looks different on another site */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>The Honest Answer</span>
            </div>
            <h2 id="why-your-kundli-looks-different" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Why your kundali looks different on another site
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              If another site shows different degrees or a different dasha start, check the settings first. A Raman or KP ayanamsa, or a tropical zodiac, will change the numbers for the same person. The house system and the mean or true node can also shift the result. Small degree differences are normal, but a different Lagna sign usually means a different birth time or place was entered.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A kundli is not 100 percent accurate, and astrology cannot predict the future accurately. No site can promise a perfect chart, because the chart is only as good as the details entered. Astrology is an interpretive tradition, not a scientifically proven way to predict events, so use the chart as a starting point for reflection, not as a basis for medical, legal or money decisions.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The calculation, meaning planet positions, Lagna and dasha dates, can be just as precise online as from an astrologer if the birth details are right. An astrologer adds interpretation, weighing the full chart, the running dasha and your circumstances together.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="kundali" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['love-compatibility-by-date-of-birth', 'love-vs-arranged-marriage']} />
        <FAQSection faqs={faqs} />
      </div>
      </div>
    </>
  );
};
