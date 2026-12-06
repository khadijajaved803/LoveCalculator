import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { CalculationLoader } from '../components/CalculationLoader';
import { KundaliResultCard } from '../components/KundaliResultCard';
import {
  calculateKundaliMilan,
  KundaliMatchMode,
  KundaliMatchResult,
} from '../lib/kundaliEngine';
import {
  Sparkles,
  Calendar,
  Users,
  Layers,
  Award,
  ShieldCheck,
  Star,
  MapPin,
  Heart,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import kundaliMatchingGunaMilanImage from '../assets/images/kundali-matching-guna-milan-chart.webp';
import kundaliMatchingTwoChartsImage from '../assets/images/kundali-matching-two-birth-charts.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const KundaliMatchingPage: React.FC<Props> = ({ onNavigate }) => {
  // Mode selection: 'full' | 'name-only' | 'dob-only'
  const [mode, setMode] = useState<KundaliMatchMode>('full');

  // Partner 1 inputs
  const [name1, setName1] = useState('');
  const [dob1, setDob1] = useState('');
  const [time1, setTime1] = useState('');
  const [place1, setPlace1] = useState('');

  // Partner 2 inputs
  const [name2, setName2] = useState('');
  const [dob2, setDob2] = useState('');
  const [time2, setTime2] = useState('');
  const [place2, setPlace2] = useState('');

  // State
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<KundaliMatchResult | null>(null);
  const [error, setError] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation according to selected mode
    if (mode === 'full') {
      if (!name1.trim() || !name2.trim()) {
        setError('Please enter names for both Partner 1 and Partner 2.');
        return;
      }
      if (!dob1 || !dob2) {
        setError('Please select dates of birth for both partners.');
        return;
      }
    } else if (mode === 'name-only') {
      if (!name1.trim() || !name2.trim()) {
        setError('Please enter names for both partners to match by name.');
        return;
      }
    } else if (mode === 'dob-only') {
      if (!dob1 || !dob2) {
        setError('Please select dates of birth for both partners.');
        return;
      }
    }

    setIsCalculating(true);
    setTimeout(() => {
      const matchResult = calculateKundaliMilan(
        {
          name: name1.trim() || (mode === 'dob-only' ? 'Partner 1' : ''),
          dob: dob1,
          birthTime: time1,
          birthPlace: place1,
        },
        {
          name: name2.trim() || (mode === 'dob-only' ? 'Partner 2' : ''),
          dob: dob2,
          birthTime: time2,
          birthPlace: place2,
        },
        mode
      );
      setResult(matchResult);
      setIsCalculating(false);
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }, 600);
  };

  const handleReset = () => {
    setResult(null);
    setName1('');
    setName2('');
    setDob1('');
    setDob2('');
    setTime1('');
    setTime2('');
    setPlace1('');
    setPlace2('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // FAQ list matching the new article
  const faqs = [
    {
      question: 'How many gunas should match for marriage?',
      answer:
        'Traditionally, 18 or more out of 36 is considered acceptable, 25 to 32 good, and 33 or more excellent. Astrologers also look at which kootas score low, especially Nadi and Bhakoot, rather than the total alone.',
    },
    {
      question: 'Is 18 gunas a good match?',
      answer:
        '18 is the traditional minimum, not a strong endorsement, and it counts as an average, acceptable match. A low score is a reason for a fuller chart study, not a verdict, so read the eight koota scores before deciding.',
    },
    {
      question: 'Can Nadi dosha be cancelled?',
      answer:
        'Yes, many traditions list cancellations, for example when both have the same Moon sign but different nakshatras, or the same nakshatra but different Moon signs. The exact rules vary between texts and astrologers.',
    },
    {
      question: 'Is online horoscope matching accurate?',
      answer:
        'Online matching is as accurate as the birth details entered. The maths is fixed, so the result depends on the date, time and place being right. A small error in the birth time can shift the Lagna, though the 36-point score itself needs only the Moon sign and the birth star.',
    },
    {
      question: 'Does kundali matching really work?',
      answer:
        'It works as a traditional guide, not as a prediction. It compares the Moon positions of two people and reports a score, and families have used it for generations as a starting point. It does not decide a marriage, and it cannot measure love, character or communication.',
    },
    {
      question: 'Is kundali matching necessary for marriage?',
      answer:
        'It is a tradition, not a rule, and many families marry without it. It is most useful when both families value it, because then the score gives them a shared basis for discussion. If either side does not value it, the score adds little.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Kundali Matching',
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
        title="Kundali Matching by Name: Free Online Gun Milan for Marriage"
        description="Kundali matching: the 36-point gun milan, 8 kootas, doshas, and matching by name and date of birth."
        canonicalPath="/kundali-matching/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Kundali Matching', href: '/kundali-matching/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200/80 text-rose-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Vedic Ashta Kuta Gun Milan (36 Gunas)</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Kundali Matching
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Kundali matching compares two birth charts before marriage and gives a score out of 36. You enter the birth details of both people, and the tool reads the Moon sign and the birth star of each person, then counts how many of the 36 gunas match. It is free, it runs online, and it needs no sign-up.
          </p>
        </div>

        {/* Calculator Card (Top of page as requested) */}
        <div className="rounded-3xl bg-white border border-rose-100/90 shadow-xl p-6 sm:p-8 mb-12 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

          {/* Copy on the tool card */}
          <div className="text-center mb-6">
            <p className="text-xs sm:text-sm font-semibold text-rose-600 bg-rose-50/80 inline-block px-4 py-1.5 rounded-full border border-rose-100">
              Free{' '}
              <a
                href="/kundali/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali/');
                }}
                className="hover:underline font-bold text-rose-600"
              >
                kundali
              </a>{' '}
              matching online, no app needed, no sign-up.
            </p>
          </div>

          {/* Mode Tabs */}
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
              Name &amp; DOB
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
          </div>

          {/* Input Form */}
          <form onSubmit={handleCalculate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Partner 1 Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-50/40 via-white to-pink-50/30 border border-rose-100/80 space-y-3.5">
                <div className="flex items-center justify-between pb-2 border-b border-rose-100/60">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-700">
                    Partner 1 (Groom / Bride)
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">First Chart</span>
                </div>

                {/* Name (shown if not dob-only) */}
                {mode !== 'dob-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name1}
                      onChange={(e) => setName1(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* DOB (shown if not name-only) */}
                {mode !== 'name-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={dob1}
                      onChange={(e) => setDob1(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* Optional Time & Place (for full mode or dob-only) */}
                {mode !== 'name-only' && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Birth Time <span className="text-[10px] text-slate-400">(optional)</span>
                      </label>
                      <input
                        type="time"
                        value={time1}
                        onChange={(e) => setTime1(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-rose-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Birth Place <span className="text-[10px] text-slate-400">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={place1}
                        onChange={(e) => setPlace1(e.target.value)}
                        placeholder="City"
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-rose-500 bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Partner 2 Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-purple-50/40 via-white to-pink-50/30 border border-purple-100/80 space-y-3.5">
                <div className="flex items-center justify-between pb-2 border-b border-purple-100/60">
                  <span className="text-xs font-bold uppercase tracking-wider text-purple-700">
                    Partner 2 (Bride / Groom)
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">Second Chart</span>
                </div>

                {/* Name */}
                {mode !== 'dob-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={name2}
                      onChange={(e) => setName2(e.target.value)}
                      placeholder="e.g. Priya Patel"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* DOB */}
                {mode !== 'name-only' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Date of Birth <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={dob2}
                      onChange={(e) => setDob2(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all bg-white"
                    />
                  </div>
                )}

                {/* Optional Time & Place */}
                {mode !== 'name-only' && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Birth Time <span className="text-[10px] text-slate-400">(optional)</span>
                      </label>
                      <input
                        type="time"
                        value={time2}
                        onChange={(e) => setTime2(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-rose-500 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-slate-500 mb-1">
                        Birth Place <span className="text-[10px] text-slate-400">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={place2}
                        onChange={(e) => setPlace2(e.target.value)}
                        placeholder="City"
                        className="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-rose-500 bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-medium text-center">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={isCalculating}
                className="w-full sm:w-auto min-w-[280px] px-8 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-rose-700 hover:from-rose-700 hover:to-pink-700 shadow-lg shadow-rose-500/20 active:scale-[0.99] transition-all text-sm flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Calculate Kundali Milan (36 Gunas)</span>
              </button>
            </div>
          </form>

          {/* Loader Overlay */}
          {isCalculating && (
            <div className="mt-8">
              <CalculationLoader
                name1={name1 || 'Partner 1'}
                name2={name2 || 'Partner 2'}
                type="marriage"
                minDuration={600}
                maxDuration={1200}
                onComplete={() => {}}
              />
            </div>
          )}

          {/* Result Section */}
          {result && !isCalculating && (
            <div className="mt-10 pt-8 border-t border-rose-100">
              <KundaliResultCard
                result={result}
                onReset={handleReset}
                onNavigate={onNavigate}
              />
            </div>
          )}
        </div>

        {/* Quick answer: below the calculator so the tool sits above the fold */}
        <blockquote className="mb-12 rounded-r-2xl border-l-4 border-rose-500 bg-rose-50/70 px-5 py-4 text-left">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Use the{' '}
            <a href="#how-kundali-matching-works" className="text-rose-600 hover:underline font-semibold">
              free kundali matching tool
            </a>{' '}
            above: enter two names and two birth dates, and you get a gun milan score out of 36 with the 8-koota breakdown.
          </p>
        </blockquote>

        {/* Article Sections */}
        <div className="mt-12 space-y-12">
          {/* Section 1 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Calendar className="w-3.5 h-3.5 text-rose-600" />
                <span>The Basics</span>
              </div>
              <h2 id="what-is-kundali-matching" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What is kundali matching
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Kundali matching is the Vedic method of comparing two janam kundalis, the birth charts of the bride and groom, before a marriage is fixed. A kundali is a map of the sky at the exact moment and place of a birth, and the match reads the Moon&apos;s position in each chart: the Janma Rashi, or Moon sign, and the Nakshatra, or birth star. The two charts are compared point by point, and the result is a score out of 36 gunas.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The practice goes by several names, and they all describe the same check. Kundli matching is the same method spelled with an i, kundali milan and kundli milan are the Hindi names for it, gun milan names the scoring, horoscope matching is the English name, and patrika matching is the name used most in North India. Milan means matching, and patrika is the birth chart itself, so patrika matching is matching the two patrikas.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The matching of birth stars is an old practice in India, and families have used it for generations before fixing a marriage. The tidy 36-point scoresheet, though, is traced to the muhurta tradition, the branch of astrology that picks auspicious times, and the best-dated text there is the Muhurta Chintamani, written at Benares in 1601. Many websites say the 36-point system comes from the Brihat Parashara Hora Shastra, but careful readers have checked that text and found no chapter on koota matching in it. The practice is old; the scoresheet is younger than the claim.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                What the match actually measures is narrow, and that is worth knowing before you read the score. Guna milan uses only the Moon&apos;s position, the Moon sign and the birth star of each person. It does not look at the full birth chart, the 7th house, the dasha periods, or the two people themselves. That is why experienced astrologers treat it as a first screen, not a final answer.
              </p>
              <figure>
                <img
                  src={kundaliMatchingTwoChartsImage}
                  alt="Two circular Vedic birth charts side by side, joined by a golden thread, with marigold flowers and a brass lamp"
                  width="1200"
                  height="800"
                  loading="lazy"
                  className="w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-2 text-center text-xs text-slate-500">
                  Two birth charts, compared side by side, the heart of kundali matching.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Users className="w-3.5 h-3.5 text-rose-600" />
                <span>Why It Matters</span>
              </div>
              <h2 id="why-kundali-matching-matters" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Why families check kundali matching before marriage
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Families check the match for four reasons, and each one maps to a part of the score. Emotional compatibility is read from Gana and Graha Maitri, the kootas that show whether the two temperaments and minds get along. Financial stability is read from Bhakoot and Graha Maitri, which show whether the couple is likely to pull in the same direction with money. Health and longevity are read from Nadi and Tara, and progeny and family growth are read from Nadi and the 5th house, with Jupiter&apos;s placement.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The match also gives families a shared language for a hard decision. A number out of 36 is easy to pass on, and it lets both sides talk about the same thing instead of arguing from feeling alone. That is the real use of the score: it starts a conversation, and the conversation, not the number, is what decides a marriage.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Still, the score says nothing about the things that decide most marriages. Guna Milan uses only the Moon, so it says nothing about the full charts, and no koota measures values, character or communication. Two people can score 30 and still fail at listening to each other, and two people can score 19 and build a steady life together. Use the score as one input among many, and weigh what it cannot see as heavily as what it can.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Layers className="w-3.5 h-3.5 text-rose-600" />
                <span>Step by Step</span>
              </div>
              <h2 id="how-kundali-matching-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                How kundali matching works
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The match runs in five steps, and the tool on this page does all of them in seconds. You enter the birth details of both people, the tool works out the Moon sign and the birth star for each, it scores the eight kootas, it checks the doshas, and it shows the total with a plain reading. The steps below are what happens behind the result.
              </p>
              <ol className="list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li>Enter both birth details: name, date of birth, birth time and birth place for each person. The birth time refines the Moon's nakshatra, so enter it exactly when you know it.</li>
                <li>The tool finds the Moon sign and the birth star for each person from the birth details. These two are the only inputs the 36-point score uses.</li>
                <li>Each of the eight kootas is scored from the two Moon signs and birth stars, and the points are added to a total out of 36.</li>
                <li>The tool checks the doshas: Mangal dosha from Mars, Nadi dosha from the nadis, and Bhakoot dosha from the Moon signs.</li>
                <li>You get the total, the eight koota scores, the dosha flags and a plain verdict. Save or print the report to discuss it with family or an astrologer.</li>
              </ol>
              <p className="text-sm text-slate-600 leading-relaxed">
                You need the date of birth for both people to get the full reading. The birth star and the Moon sign are worked out from the date, and then each koota is scored. The 36-point score itself needs only the Moon sign and the birth star. If you know the birth time, add it: it refines the Moon's nakshatra. If you do not know the birth time, the tool still gives the full guna score from the date alone, and you can add the time later.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A{' '}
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
                shows the full chart behind the score, with the planets, the houses and the ascendant, so you can see what the 36 points leave out.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Award className="w-3.5 h-3.5 text-rose-600" />
                <span>The 36 Points</span>
              </div>
              <h2 id="gun-milan-36-points" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Gun milan: the 8 kootas and 36 points
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Gun milan is the scoring heart of the match. Guna means quality, and the match is scored on 36 gunas, grouped into 8 kootas. Each koota is worth a fixed number of points, and the weights rise from 1 to 8, so the last two kootas carry far more weight than the first ones. Bhakoot and Nadi together carry 15 of the 36 points, while the first three kootas together carry only 6.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800">
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Varna</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">1</td>
                      <td className="px-4 py-2 text-slate-600">Temperament and outlook, from the Moon sign&apos;s element</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Vashya</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">2</td>
                      <td className="px-4 py-2 text-slate-600">Mutual attraction and influence</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Tara</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">3</td>
                      <td className="px-4 py-2 text-slate-600">Harmony of the birth stars, counted from one star to the other</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Yoni</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">4</td>
                      <td className="px-4 py-2 text-slate-600">Physical and instinctive compatibility, from 14 animal yonis</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Graha Maitri</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">5</td>
                      <td className="px-4 py-2 text-slate-600">Friendship between the lords of the two Moon signs</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Gana</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">6</td>
                      <td className="px-4 py-2 text-slate-600">Temperament: Deva, Manushya or Rakshasa</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Bhakoot</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">7</td>
                      <td className="px-4 py-2 text-slate-600">Relative position of the two Moon signs</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Nadi</td>
                      <td className="px-4 py-2 font-bold text-slate-900 text-center">8</td>
                      <td className="px-4 py-2 text-slate-600">Health and family, from the three nadis</td>
                    </tr>
                    <tr className="border-t border-slate-200 bg-rose-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">Total</td>
                      <td className="px-4 py-2 font-extrabold text-rose-700 text-center">36</td>
                      <td className="px-4 py-2 text-slate-600"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Varna, Vashya and Tara are the three lightest kootas, worth 1, 2 and 3 points. Varna groups the 12 rashis into four varnas by element, water, fire, earth and air, and reads temperament from that; here the word is a label for temperament, not anything about caste or family. Vashya groups the signs by type, human, quadruped, water-dwelling, wild and insect, and asks whether one sign is naturally drawn to the other. Tara counts from the bride&apos;s nakshatra to the groom&apos;s and back again, divides each count by 9, and treats remainders of 3, 5 and 7 as unfavourable, the Vipat, Pratyak and Naidhana taras.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yoni and Graha Maitri are the middle kootas, worth 4 and 5 points. Each of the 27 nakshatras is linked to an animal, such as horse, elephant, serpent or cat, and there are 14 animal yonis in all. The same yoni gets 4 points, friendly yonis get 2 or 3, and natural enemies such as cat and rat get 0. Graha Maitri checks whether the planets that rule the two Moon signs are friends, neutral or enemies, and it is often read as how easily the two think alike.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gana is worth 6 points and reads temperament from the birth star. Every nakshatra belongs to one of three ganas: Deva, gentle; Manushya, human and balanced; and Rakshasa, intense and independent. The same gana scores 6, and Deva with Rakshasa scores lowest. Rakshasa here is a temperament label, and it does not mean a person is bad.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bhakoot and Nadi are the two heaviest kootas, worth 7 and 8 points. Bhakoot looks at how far apart the two Moon signs are: if the signs are 2nd and 12th, 5th and 9th, or 6th and 8th from each other, the score is 0 and this is Bhakoot dosha, while any other combination gets the full 7. Nadi gives each nakshatra one of three nadis, Aadi, Madhya or Antya: different nadis get the full 8, and the same nadi gives 0, which is Nadi dosha. Nadi carries the most points, so it is the koota families worry about most.
              </p>
              <figure>
                <img
                  src={kundaliMatchingGunaMilanImage}
                  alt="A traditional Vedic kundali chart with planet symbols, drawn on aged paper with marigold flowers"
                  width="1200"
                  height="800"
                  loading="lazy"
                  className="w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-2 text-center text-xs text-slate-500">
                  A Vedic kundali chart, the twelve houses of the birth chart that kundali matching compares.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Section 5 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Reading the Result</span>
              </div>
              <h2 id="kundali-matching-score" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What your kundali matching score means
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Kundali matching scores run from 0 to 36, and tradition reads the total in four bands. The bands are a guide, not a verdict, and the breakdown matters more than the total. A 26 with Nadi dosha is discussed more carefully than a 20 with good Nadi, Bhakoot and Graha Maitri, because the dosha, not the total, is what an astrologer looks at first.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800">
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Score out of 36</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional reading</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">Below 18</td>
                      <td className="px-4 py-2 text-slate-600">Not advised; a fuller chart study is usually suggested</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">18 to 24</td>
                      <td className="px-4 py-2 text-slate-600">Average, acceptable match</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">25 to 32</td>
                      <td className="px-4 py-2 text-slate-600">Good match</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">33 to 36</td>
                      <td className="px-4 py-2 text-slate-600">Excellent match</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                18 gunas is the conventional minimum for marriage, and it counts as an average, acceptable match, not a strong endorsement. Whether it works well depends more on the breakdown and the two full charts than on the number. Some sources group the bands a little differently, for example 24 to 31 as very good and 32 to 36 as excellent, so read the label on your own report rather than comparing numbers across sites.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                What a kundali matching report shows
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A report shows the total out of 36, the score for each of the eight kootas, the dosha flags, and a plain verdict band. Read all eight lines, not just the summary, because the lines tell you where the match is strong and where it is weak. The report also notes the Moon signs and birth stars it was calculated from, so you can check that the birth details were entered right.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A very high score is not a promise of a happy marriage, and a low score is not a prediction of an unhappy one. The score measures the Moon positions, and the Moon positions are only one part of two charts and two lives. Families who treat the number as a starting point, and then look at the charts and the couple, use it well.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
                <span>Doshas</span>
              </div>
              <h2 id="doshas-in-kundali-matching" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Doshas in kundali matching
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Doshas are planetary imbalances that astrologers check alongside the 36 points. Three of them sit inside the scoring, and three sit outside it. The ones inside the score remove points; the ones outside it are read from the full charts. Astrologers also read the yogas, the planetary combinations in each chart, alongside the doshas, because a strong yoga can balance a dosha.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Mangal dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Mangal dosha, also called Manglik dosha, Kuja dosha or Chevvai dosham, is read when Mars sits in the 1st, 4th, 7th, 8th or 12th house of the birth chart. Many South Indian astrologers also include the 2nd house. It is checked separately from the 36 points, so it does not change the guna total. The traditional reading links it with friction and delays in marriage, but the texts also list many cancellations, including the common rule that two Manglik partners balance each other.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Nadi dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Nadi dosha forms when both partners share the same Nadi, Aadi, Madhya or Antya, and it removes all 8 Nadi points. It is the dosha families worry about most, because it carries the most points and is traditionally linked with health and family. It is also the dosha with the most widely cited cancellations: it is often considered cancelled when both have the same Moon sign but different nakshatras, or the same nakshatra but different Moon signs.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Bhakoot dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bhakoot dosha forms when the two Moon signs are 2nd and 12th, 5th and 9th, or 6th and 8th from each other, and it removes all 7 Bhakoot points. It is traditionally linked with family harmony, prosperity and the emotional bond. Like Nadi dosha, it has cancellations: it is often considered cancelled when the two Moon signs are ruled by the same planet, for example Mesha and Vrischika, both ruled by Mars, or when the two lords are natural friends.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Gana dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gana dosha is read from the Gana koota, which carries 6 points. It appears when the two ganas clash, most of all Deva with Rakshasa, and it is read as a difference in temperament and behaviour. It does not remove points beyond the Gana score itself, and it is weighed against the rest of the chart, especially Graha Maitri.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Kaal Sarp dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kaal Sarp dosha forms when all seven planets sit between Rahu and Ketu, the two lunar nodes. It is not part of the Ashtakoota 36-point system, and astrologers examine it only as part of a broader birth chart reading. It does not appear in the foundational classical texts of Vedic astrology, and it is a post-medieval development, not an ancient dosha, though it is widely discussed today.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Pitra dosha
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pitra dosha is formed by certain planetary combinations and afflictions, often involving the Sun, the 9th house, Saturn or Rahu, and it is traditionally linked with ancestral concerns. Like Kaal Sarp dosha, it sits outside the 36-point Ashtakoota system, and it is read from the full charts rather than from the guna score.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Star className="w-3.5 h-3.5 text-rose-600" />
                <span>Three Ways to Match</span>
              </div>
              <h2 id="kundali-matching-by-date-of-birth-vs-by-name" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Kundali matching by date of birth vs by name
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                There are three ways to run the match: by name and date of birth, by date of birth only, or by name only. The full mode, by name and date of birth, is the most accurate, because it uses the complete charts. The date-only mode is the standard check, and the name-only mode is the quick first look. Which one you use depends on what birth details you have.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                  <thead>
                    <tr className="bg-slate-50 text-slate-800">
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Method</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">What it needs</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                      <th scope="col" className="px-4 py-2.5 text-left font-bold">Best for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">By name and date of birth</td>
                      <td className="px-4 py-2 text-slate-600">Names, dates, times, places</td>
                      <td className="px-4 py-2 text-slate-600">Full charts, all 8 kootas, doshas, houses, dasha</td>
                      <td className="px-4 py-2 text-slate-600">A serious marriage decision</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">By date of birth only</td>
                      <td className="px-4 py-2 text-slate-600">Dates, times, places</td>
                      <td className="px-4 py-2 text-slate-600">Full charts and all 8 kootas, without names</td>
                      <td className="px-4 py-2 text-slate-600">When you have the birth details</td>
                    </tr>
                    <tr className="border-t border-slate-200">
                      <td className="px-4 py-2 font-semibold text-slate-900">By name only</td>
                      <td className="px-4 py-2 text-slate-600">Two names</td>
                      <td className="px-4 py-2 text-slate-600">Moon sign and birth star from the first syllable</td>
                      <td className="px-4 py-2 text-slate-600">A quick first check, or when no birth details exist</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Matching by date of birth
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Matching by date of birth uses the exact birth details, date, time and place, to analyse the birth charts of both people. This method lets astrologers study the houses, the planetary positions, the dasha periods and the navamsa chart, and the deeper compatibility patterns behind the score. It is the method astrologers recommend for a serious marriage decision, and it is the default mode of the tool on this page.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                Matching by name
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Kundali milan by name is the simplest way to check a match, and you only need the two names. It reads the first syllable of each name as one of the 108 naming syllables, which gives that name&apos;s nakshatra and rashi, and it scores the same eight kootas out of 36 as a birth-chart match. Gun milan by name is the same check under another name, and kundli milan by name is the same method again. The catch is that a name&apos;s star is not the Moon&apos;s star at birth, so every koota, Nadi and Bhakoot included, is read from the names, and Mangal dosha, the Lagna and the dosha cancellations cannot be checked.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The classical rule puts the birth sign first. In marriage, the birth sign, the janma rashi, comes first, and the name sign is a fallback for when no birth detail exists. That is because the method assumes the name followed the birth nakshatra, and many names do not: family names, names after a grandparent, modern names and English names often break the link.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you know even the date of birth, use that too, because it makes the result more accurate. A{' '}
                <a
                  href="/love-calculator-by-date-of-birth/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator-by-date-of-birth/');
                  }}
                  className="text-rose-600 hover:underline font-semibold"
                >
                  date of birth calculator
                </a>{' '}
                shows what a date alone can tell you about two people, and it is a useful cross-check before a full match.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Matching by date of birth only works from the date alone, and the tool still gives the full guna score, because the 36 points need only the Moon sign and the birth star. Adding the birth time improves the report, because it refines the Moon's nakshatra, but it is not needed for the score itself.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <MapPin className="w-3.5 h-3.5 text-rose-600" />
                <span>Two Traditions</span>
              </div>
              <h2 id="north-indian-vs-south-indian" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                North Indian vs South Indian kundali matching
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                North India and South India match horoscopes in different ways, and the two systems are not the same score. North India uses the Ashtakoota Guna Milan system, the eight kootas out of 36 points that this guide explains. South India, especially Tamil Nadu and Kerala, uses the 10 Porutham system, also called Thirumana Porutham or Dashakoota, which is a different method with different rules. Both aim at the same thing, a stable marriage, but they count it differently.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The 10 Porutham system does not add points at all. Each porutham is marked as matching or not, and families look for a good number of matching poruthams, paying special attention to Rajju and Vedhai. The exact number considered enough varies from family to family and astrologer to astrologer.
              </p>
              <ol className="list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li><strong>Dinam:</strong> harmony of the birth stars in daily life</li>
                <li><strong>Ganam:</strong> temperament, Deva, Manushya or Rakshasa</li>
                <li><strong>Mahendram:</strong> growth of family and children</li>
                <li><strong>Stree Deergham:</strong> wellbeing and prosperity for the bride</li>
                <li><strong>Yoni:</strong> physical compatibility</li>
                <li><strong>Rasi:</strong> relationship between the two Moon signs</li>
                <li><strong>Rasi Adhipathi:</strong> friendship of the Moon sign lords</li>
                <li><strong>Vasya:</strong> mutual attraction</li>
                <li><strong>Rajju:</strong> given great weight in the South; the same rajju is traditionally avoided</li>
                <li><strong>Vedhai:</strong> certain star pairs that obstruct each other are avoided</li>
              </ol>
              <p className="text-sm text-slate-600 leading-relaxed">
                Some families use both systems together, running the 36-point Guna Milan and the 10 Porutham side by side. That is a reasonable approach, because the two systems look at different things, and agreement between them is more reassuring than either one alone.
              </p>
            </div>
          </section>

          {/* Section 9 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Heart className="w-3.5 h-3.5 text-rose-600" />
                <span>Love Marriages</span>
              </div>
              <h2 id="kundali-matching-love-marriages" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Does kundali matching work for love marriages
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Yes, it is used for love marriages just as much as for arranged ones. Many couples seek the match after becoming emotionally committed, and the reading is the same. It checks how the relationship will function in practice after marriage, not whether the two people love each other, because there is no reliable way to measure love. Sometimes a couple feels deeply invested before marriage, and an incompatible dasha, a Manglik imbalance or a conflicting temperament still creates problems after it, and the match helps spot those patterns early.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The match does not judge the love, and it does not bless or block a marriage on its own. It reads the charts and reports what it finds, and the couple decides what to do with it. An{' '}
                <a
                  href="/love-or-arranged-marriage-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-or-arranged-marriage-calculator/');
                  }}
                  className="text-rose-600 hover:underline font-semibold"
                >
                  arranged marriage calculator
                </a>{' '}
                compares love and arranged marriage on the same question from a different angle, and it is worth a look if the family is weighing both paths.
              </p>
            </div>
          </section>

          {/* Section 10 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <HelpCircle className="w-3.5 h-3.5 text-rose-600" />
                <span>Low Scores</span>
              </div>
              <h2 id="low-kundali-matching-score" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What to do if your kundali matching score is low
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A low score does not mean a marriage will not work, and it is not a verdict. Expert astrologers read the full charts before giving a final conclusion, and in many cases a strong Navamsa and supportive dashas balance out a lower score. The first step is to read the breakdown, not the total, and to check whether any dosha is actually active.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Check cancellations before any remedy, because many doshas are already cancelled. Nadi dosha is often cancelled when both have the same Moon sign but different nakshatras, and Bhakoot dosha is often cancelled when the two Moon signs share a ruling planet. A dosha that is cancelled needs no remedy, and remedying a cancelled dosha is wasted effort.
              </p>
              <ul className="list-disc space-y-3 pl-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <li>Nadi Dosha Nivaran Puja, a specific puja a priest performs before the marriage, often with Mahamrityunjaya mantra recitation.</li>
                <li>Bhakoot Dosha remedies, including worship of the lords of both Moon signs and Graha Shanti.</li>
                <li>Mangal Graha Shanti Puja, to pacify Mars, sometimes with Hanuman Chalisa recitation or fasting on Tuesdays.</li>
                <li>Mantras and charity to strengthen benefic planets, such as donating grains, clothes or gold.</li>
                <li>Uma-Maheshwar or Gauri-Shankar worship, to bless the union itself when the total is low but no single dosha stands out.</li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                The classical remedies cost little or nothing. Mantra, prayer, charity, fasting and service are the core of the tradition, and nothing expensive is mandatory. Be wary of anyone who sells a costly ritual as the only fix for a low score. A good astrologer will also ask about the 7th house and its lord, Venus and Jupiter, the dasha periods, and the Navamsa chart, because those often matter more than the guna total.
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display pt-2">
                What else astrologers read: 7th house, dasha and Navamsa
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                After the 36 points, astrologers read the 7th house, which represents marriage and relationships, along with its ruling planet, Venus and Jupiter, to understand stability between spouses. They read the dasha periods, because even a good score can bring challenges if one partner enters a Saturn or Rahu Mahadasha. And they read the Navamsa chart, the D9 chart, which shows the deeper strengths and weaknesses of a relationship and the long-term stability that the main chart can hide.
              </p>
            </div>
          </section>

          {/* Section 11 */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <BookOpen className="w-3.5 h-3.5 text-rose-600" />
                <span>Languages</span>
              </div>
              <h2 id="kundali-matching-hindi" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Kundali matching in Hindi and other languages
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Matching is offered in Hindi and in other Indian languages, and the method is the same in each. In Hindi it is called kundali milan, and the same 36-point score is used. Tamil families often use the Porutham system alongside it, and Telugu families use the same Ashtakoota method with Telugu names for the kootas. The language changes the words, not the maths.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The name mode reads sounds, not script, so a name written in English letters is read the same way as the same name in Devanagari. That is why online kundli matching and online free kundli matching work the same in any language: the first syllable of the name points to a nakshatra pada, and the pada fixes the Moon sign, whatever script the name is written in.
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
          <RelatedTools onNavigate={onNavigate} currentToolId="marriage" />
          <RelatedArticles onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
};
