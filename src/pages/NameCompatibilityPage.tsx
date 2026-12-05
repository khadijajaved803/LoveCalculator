import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { CalculationLoader } from '../components/CalculationLoader';
import { calculateLoveScore } from '../lib/calculatorEngine';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import {
  Sparkles,
  RotateCcw,
  Download,
  MessageCircle,
} from 'lucide-react';

import nameCompatibilityTestImage from '../assets/images/name-compatibility-test-names.webp';
import nameCompatibilityMatchImage from '../assets/images/name-compatibility-do-our-names-match.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const NameCompatibilityPage: React.FC<Props> = ({ onNavigate }) => {
  const [partner1, setPartner1] = useState('');
  const [partner2, setPartner2] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateLoveScore> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleDownloadCard = async () => {
    if (!result) return;
    setDownloading(true);
    setNotice(null);
    try {
      const blob = await generateCardImageBlob({
        type: 'name-compatibility',
        names: { person1: partner1, person2: partner2 },
        score: result.score,
        tagline: result.hinglishTagline || 'Name Compatibility Match',
        suggestion: result.hinglishSuggestion || result.summary,
        tip: result.hinglishTip || 'A fixed formula: the same two names always give the same score.',
        details: `Name Match · Score: ${result.score}%`,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Name-Compatibility-Certificate-${partner1}-${partner2}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice('Certificate downloaded successfully!');
    } catch {
      setNotice('Could not generate certificate card.');
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (!result) return;
    setDownloading(true);
    setNotice(null);
    try {
      const blob = await generateCardImageBlob({
        type: 'name-compatibility',
        names: { person1: partner1, person2: partner2 },
        score: result.score,
        tagline: result.hinglishTagline || 'Name Compatibility Match',
        suggestion: result.hinglishSuggestion || result.summary,
        tip: result.hinglishTip || 'A fixed formula: the same two names always give the same score.',
        details: `Name Match · Score: ${result.score}%`,
      });
      const file = new File([blob], `${partner1}-${partner2}-name-compatibility.png`, { type: 'image/png' });
      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Name Compatibility Certificate',
          text: `Check out our name compatibility test score on CalculateLove! https://calculatelove.online/name-compatibility/`,
        });
      } else {
        const text = encodeURIComponent(`We got a ${result.score}% Name Compatibility Test match on CalculateLove! Check yours: https://calculatelove.online/name-compatibility/`);
        window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
      }
    } catch {
      handleDownloadCard();
    } finally {
      setDownloading(false);
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partner1.trim() || !partner2.trim()) {
      setError('Please enter both names to test compatibility.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setPartner1('');
    setPartner2('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const faqs = [
    {
      question: 'What is a name compatibility test?',
      answer:
        'The test compares two names and returns a score, usually as a percentage, with a short verdict on the match. The test on this page is free, takes two names, and gives a score from 54% to 98% with a certificate to share. It is a game for fun, not a measurement of a real relationship.',
    },
    {
      question: 'What is the name compatibility test TikTok trend about?',
      answer:
        'The name compatibility test TikTok trend has three formats: the Love Tester effect in the app, the handwritten TRUE LOVE game filmed on paper, and couples question challenges. The Love Tester effect was created by a TikTok user in October 2022. TikTok does not publish how the effect works out its number.',
    },
    {
      question: 'How do you check name matching for marriage?',
      answer:
        'Type both first names into the test on this page for a fast name check, then add the birth dates for name matching for marriage with date of birth. In India the fuller check is Guna Milan in the north or Porutham in the south, which read birth stars and Moon signs. When the two readings point in different directions, families usually trust the chart reading over the name score.',
    },
    {
      question: 'What does 91 percent mean per numerology?',
      answer:
        'Ninety-one percent is read as a strong match, and this page puts it in its highest band, Exceptional Resonance. In the wider tradition, any score above 90 is read as a rare and deeply aligned match. The number still says nothing about how the two people handle a disagreement.',
    },
    {
      question: 'What is the significance of Namank?',
      answer:
        'Namank is the number of a name, worked out through Chaldean letter values, and it is read as social and professional image. Its significance is that it describes how the world meets a person, while Moolank describes temperament and Bhagyank describes life direction. A Namank check compares two names, not two birth dates.',
    },
    {
      question: 'What is name compatibility in Hindi?',
      answer:
        'In Hindi, a name compatibility check is called naam anukoolta jaanch (नाम अनुकूलता जांच). Indian astrology sites use the Hindi term beside the English one, and the fuller Hindu matching systems are Guna Milan in the north and Porutham in the south.',
    },
    {
      question: 'Can a low score improve?',
      answer:
        'The calculator score itself will not change unless the inputs change, because the formula is fixed. Real compatibility can grow through shared effort, patience and better communication, and the score section above lists three habits that help. If the two of you keep choosing each other and talking honestly, the number matters less every month.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Name Compatibility Test: Check Your Love Match by Name',
    url: 'https://calculatelove.online/name-compatibility/',
    description:
      'Name compatibility test: two names in, one score out. Charts, marriage checks, TikTok and low scores.',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Name Compatibility Test: Check Your Love Match by Name"
        description="Name compatibility test: two names in, one score out. Charts, marriage checks, TikTok and low scores."
        canonicalPath="/name-compatibility/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Name Compatibility' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-3 border border-rose-200">
          <Sparkles className="w-3.5 h-3.5 text-rose-600" />
          <span>Fixed Formula · Same Names, Same Score</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Name Compatibility Test: Check Your Love Match by Name
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Name compatibility is the practice of comparing two names and reading a score from them, usually as a percentage. Type two names into the test at the top of this page and you get a number between 54% and 98%, a short verdict on the match, and a certificate you can download and share. People run the check for a crush, a partner, a best friend or a business partner, and the same pair always gives the same result. The idea is old, with Indian numerology reading names through Moolank, Bhagyank and Namank for generations and marriage matching in India still running on Guna Milan in the north and Porutham in the south, and this guide explains how the test on this page works, how to work out the numbers by hand, what the marriage systems actually check, and what a low score means.
        </p>
      </div>

      {/* Interactive Tool Section */}
      <div className="w-full mb-12">
        {isCalculating ? (
          <CalculationLoader
            name1={partner1}
            name2={partner2}
            type="love"
            onComplete={() => {
              const res = calculateLoveScore(partner1, partner2, 'general', {
                bondType: 'Couple',
                vibe: 'Phonetic Harmony',
              });
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-rose-200/90 shadow-lg p-5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

            <form onSubmit={handleCalculate} className="space-y-5">
              <div className="border-b border-slate-100 pb-3 mb-2">
                <h2 className="text-base font-extrabold text-slate-900 font-display">
                  Compare Two Names
                </h2>
                <p className="text-xs text-slate-500">
                  A fixed formula turns two names into a score from 54% to 98%. No birth details needed.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="p1NameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    First Name
                  </label>
                  <input
                    id="p1NameInput"
                    type="text"
                    value={partner1}
                    onChange={(e) => setPartner1(e.target.value)}
                    placeholder="e.g. Kabir"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="p2NameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Second Name
                  </label>
                  <input
                    id="p2NameInput"
                    type="text"
                    value={partner2}
                    onChange={(e) => setPartner2(e.target.value)}
                    placeholder="e.g. Tara"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 min-h-[42px]"
                    required
                  />
                </div>
              </div>

              {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-rose-600/20 transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <Sparkles className="w-4 h-4 fill-white" />
                <span>Calculate Name Compatibility</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-rose-200/90 shadow-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">
                  Name Compatibility Score
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
                  {partner1} &amp; {partner2}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Test Other Names</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-200 text-center space-y-2">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">
                  Compatibility Score
                </span>
                <div className="text-5xl font-extrabold text-rose-600 font-display">
                  {result.score}%
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  {result.grade}
                </p>
              </div>

              <div className="md:col-span-2 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Score Breakdown
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {result.summary}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Communication</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.communication}%</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Emotional Harmony</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.emotionalHarmony}%</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Passion</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.passion}%</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Longevity</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.longevity}%</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificate Card Actions */}
            <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-3">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  Official Name Compatibility Certificate Card
                </h4>
                <p className="text-[11px] text-slate-500">
                  Save a high-resolution 1080×1350 certificate of your couple name match for WhatsApp Status &amp; Instagram Stories
                </p>
              </div>

              {notice && (
                <p className="text-xs text-rose-700 font-semibold bg-rose-100/60 p-2 rounded-xl">
                  {notice}
                </p>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={downloading}
                  className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{downloading ? 'Generating...' : 'Download Certificate PNG'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  disabled={downloading}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp Status</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Intent block: quick answer right after the tool */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-rose-500 bg-rose-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Try the free{' '}
          <a href="#how-the-test-works" className="text-rose-600 hover:underline font-semibold">
            name compatibility test
          </a>{' '}
          on this page: type two names, read the score, and save the certificate to share.
        </p>
      </blockquote>

      {/* Guide: content-writer article */}
      <div className="mt-12 space-y-12 [&_p]:text-justify">
        {/* Section 1: What is name compatibility? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="what-is-name-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            What is name compatibility?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Name compatibility is a reading of two names, not a reading of two people. It takes the letters, the sounds or the numbers behind the names and turns them into one score, then labels the match. Your partner&apos;s name plays a significant role in your life simply because it is the word you say, write and hear most often, which is why a check built on names feels personal even though it only ever looks at letters.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The same idea wears different clothes in different traditions. Western numerology reduces each name to one number and compares the two numbers. Indian numerology adds birth-date numbers to the name numbers, and Vedic astrology goes further still, comparing birth stars and Moon signs. A name test is the lightest version of all of them: two names in, one number out, no birth details needed.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            That lightness is also its limit. A name check cannot see how two people talk, fight, forgive or plan, so treat the score as a starting point for a conversation, not a verdict on a relationship. The sections below show what each method actually measures, so you can tell which part of a result is a game, which part is tradition, and which part is worth listening to.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The same check also covers friendship, family and business partners, which is what makes it broader than love compatibility.
          </p>
          <figure>
            <img src={nameCompatibilityTestImage} alt="Name Compatibility Test: two names written in elegant script with hearts and rose petals" loading="lazy" width={1200} height={675} className="w-full rounded-2xl border border-rose-100" />
            <figcaption className="text-[11px] text-slate-500 mt-2 text-center">
              A name compatibility test compares two names and returns one score.
            </figcaption>
          </figure>
        </section>

        {/* Section 2: How the name compatibility test works */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="how-the-test-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            How the name compatibility test works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The calculator on this page needs only two names. It turns them into a fixed number with a set formula, then maps that number onto a compatibility score between 54% and 98% and picks a verdict to match. Because the formula is fixed, the same two names always give the same score, in either order, and spelling matters: a nickname and a full name are different inputs and can give different numbers.
          </p>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed pl-1">
            <li>Type the first name in the first box and the second name in the second box.</li>
            <li>Tap the button to run the check. The score, the verdict and four sub-scores appear together.</li>
            <li>Read the breakdown: communication, emotional harmony, passion and longevity, each with its own number.</li>
            <li>Save the certificate if you want to share the result. It downloads as a 1080 by 1350 card made for WhatsApp Status and Instagram Stories.</li>
          </ol>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The four sub-scores come from the same calculation as the headline number, so they are four views of one result rather than four separate measurements. The bands are fixed, and the score section below shows all four. Nothing here asks you to sign up, and the result appears the moment both names are in. The score on this page never falls below 54 percent, because the formula maps its result into the 54 to 98 range.
          </p>
        </section>

        {/* Section 3: How to calculate name compatibility by hand */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="how-to-calculate-by-hand" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            How to calculate name compatibility by hand
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            You can work out a name number by hand with the Pythagorean chart, the one most Western guides use. Each letter carries a value from 1 to 9, and the values run through the alphabet in order, so A is 1, B is 2, and the cycle restarts after I at 9. Add the values of every letter in a name, then add the digits of the total until one digit remains.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Letters</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">A, J, S</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">B, K, T</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">C, L, U</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">D, M, V</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">E, N, W</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">F, O, X</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">G, P, Y</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">H, Q, Z</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">I, R</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed pl-1">
            <li>Write the full name in capitals and drop spaces, hyphens and apostrophes.</li>
            <li>Write the Pythagorean value under each letter.</li>
            <li>Add all the values together.</li>
            <li>Add the digits of the total until a single digit remains. That digit is the name number, also called the Expression number.</li>
            <li>Repeat for the second name, then compare the two numbers in the chart section below.</li>
          </ol>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Here is the method on two real names. RAHUL is R 9, A 1, H 8, U 3, L 3, which adds to 24, and 2 plus 4 is 6. PRIYA is P 7, R 9, I 9, Y 7, A 1, which adds to 33, and 3 plus 3 is 6. Both names reduce to 6, so the pair reads as two 6s, and the chart in the number section shows how 6 pairs with 6.
          </p>
        </section>

        {/* Section 4: Pythagorean vs Chaldean */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="pythagorean-vs-chaldean" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Pythagorean vs Chaldean: two charts, two answers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The Pythagorean chart is not the only one. The Chaldean chart is older, comes from Babylonian number lore, and assigns values by the sound of each letter rather than its place in the alphabet. Its table looks different in almost every row, and it never uses the number 9 at all, because 9 is held sacred and kept apart from the letters. The Chaldean system was popularised in the West by Cheiro, whose Book of Numbers appeared in 1926.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pythagorean letters</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Chaldean letters</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">A, J, S</td>
                  <td className="px-4 py-2 text-slate-700">A, I, J, Q, Y</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">B, K, T</td>
                  <td className="px-4 py-2 text-slate-700">B, K, R</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">C, L, U</td>
                  <td className="px-4 py-2 text-slate-700">C, G, L, S</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">D, M, V</td>
                  <td className="px-4 py-2 text-slate-700">D, M, T</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">E, N, W</td>
                  <td className="px-4 py-2 text-slate-700">E, H, N, X</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">F, O, X</td>
                  <td className="px-4 py-2 text-slate-700">U, V, W</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">G, P, Y</td>
                  <td className="px-4 py-2 text-slate-700">O, Z</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">H, Q, Z</td>
                  <td className="px-4 py-2 text-slate-700">F, P</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">I, R</td>
                  <td className="px-4 py-2 text-slate-700">Never assigned</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The same two names can give different answers under the two charts. Run RAHUL and PRIYA through the Chaldean values and RAHUL is R 2, A 1, H 5, U 6, L 3, which adds to 17 and reduces to 8, while PRIYA is P 8, R 2, I 1, Y 1, A 1, which adds to 13 and reduces to 4. The pair that read 6 and 6 in Pythagorean reads 8 and 4 in Chaldean. Neither answer is wrong, because each chart is a different convention, so a result should always name the chart it used.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Most free calculators online use the Pythagorean chart because it is simpler to explain, while Indian name numerology usually uses Chaldean values for the name number. If a calculator does not say which chart it uses, its number cannot be checked against a hand calculation, so that is the first thing worth looking for.
          </p>
        </section>

        {/* Section 5: Moolank, Bhagyank and Namank */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="indian-name-numbers" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Moolank, Bhagyank and Namank: the three Indian name numbers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Indian numerology reads a person through three numbers, and each one answers a different question. Moolank comes from the day of birth and is read as temperament, the way a person reacts day to day. Bhagyank, also called the Life Path number, comes from the full date of birth and is read as life direction, the longer arc a life follows. Namank comes from the name itself, worked out through Chaldean letter values, and is read as social and professional image, the way the world meets the person.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Comes from</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Read as</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Moolank</td>
                  <td className="px-4 py-2 text-slate-700">Day of birth, reduced</td>
                  <td className="px-4 py-2 text-slate-700">Temperament and daily reactions</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Bhagyank</td>
                  <td className="px-4 py-2 text-slate-700">Full date of birth, reduced</td>
                  <td className="px-4 py-2 text-slate-700">Life direction and karma</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Namank</td>
                  <td className="px-4 py-2 text-slate-700">Name letters, Chaldean values</td>
                  <td className="px-4 py-2 text-slate-700">Social and professional image</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Take a person born on 14 July 1998. Moolank is the day alone: 1 plus 4 is 5. Bhagyank is the whole date: 1 plus 4 plus 0 plus 7 plus 1 plus 9 plus 9 plus 8 is 39, and 3 plus 9 is 12, and 1 plus 2 is 3.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Together, the name and date of birth give the full Indian reading: a Moolank 5 with a Bhagyank 3, plus a Namank from the name. Each number also carries a planet: 1 is the Sun, 2 the Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn and 9 Mars.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A reading that uses birth dates needs both dates, so the next step is a{' '}
            <a href="/love-calculator-by-date-of-birth/" onClick={(e) => { e.preventDefault(); onNavigate('/love-calculator-by-date-of-birth/'); }} className="text-rose-600 font-semibold underline hover:text-rose-700">
              date of birth calculator
            </a>{' '}
            that compares two birth dates instead of two names. The name check and the date check often disagree, because they measure different things, and the comparison section near the end of this guide puts them side by side.
          </p>
        </section>

        {/* Section 6: Soul urge and personality numbers */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="soul-urge-and-personality" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Soul urge and personality numbers
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Two more numbers come from splitting a name in half. The Soul Urge number uses the vowels only and is read as inner desire, what a person wants when nobody is watching. The Personality number uses the consonants only and is read as outer impression, the face a person shows the world. The Expression number uses every letter, and the three readings fit together: the vowel total and the consonant total add back to the Expression total, which gives a built-in check on the arithmetic.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Y is the awkward letter in this split. It counts as a vowel only when it is the only vowel sound in a syllable, or when it ends a word, as in Lily or Mary. Everywhere else it is a consonant, so the same name can give a different Soul Urge number if you count its Y differently.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            For a couple, the Soul Urge pair is the more telling half of the reading: two people whose inner desires point the same way argue less about the big choices, even when their Expression numbers clash. The Personality pair is the lighter half: it describes first impressions and social ease, which matter on a first date and fade in importance over years. Both numbers come from the names alone, so they change with a nickname or a married name just as the Expression number does.
          </p>
        </section>

        {/* Section 7: Master numbers */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="master-numbers" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Master numbers 11, 22 and 33
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Most totals reduce to a single digit, but three totals are kept whole: 11, 22 and 33. They are called master numbers, and each one reads as its root number turned up: 11 reads as 2 with more intensity, 22 reads as 4 with more intensity, and 33 reads as 6 with more intensity. In the classical tradition only 11 and 22 are recognised, and 33 was added by later writers, so older guides will reduce a 33 to 6 without a second thought.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Chaldean numerology keeps no master numbers at all: every total reduces to a single digit, so an 11 becomes a 2 and a 22 becomes a 4. That is one more reason the same names can give different readings on different sites. If a result mentions a master number, it is using the Western Pythagorean tradition, and if it never mentions one, it is probably using Chaldean values or a simple formula.
          </p>
        </section>

        {/* Section 8: The number compatibility chart */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="number-compatibility-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            The number compatibility chart
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Once each person has a number, the chart below says how the pair usually reads. It groups the numbers into three clusters that get on easily: 3 with 6 and 9, 2 with 4 and 8, and 1 with 5 and 7. Pairs inside a cluster share a pace, while pairs across clusters ask for more patience. The chart is a traditional reading, not a measurement, and the smoothest pairs in it are 2 and 8, 6 and 8, 2 and 4, and 3 and 9.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Your number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pairs easily with</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Workable with</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Takes effort with</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5, 7, 9</td>
                  <td className="px-4 py-2 text-slate-700">2, 6</td>
                  <td className="px-4 py-2 text-slate-700">4, 8</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 6, 7, 8</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5</td>
                  <td className="px-4 py-2 text-slate-700">9</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5, 6, 9</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 7, 8</td>
                  <td className="px-4 py-2 text-slate-700">None</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 6, 7, 8</td>
                  <td className="px-4 py-2 text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">1, 5, 9</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5, 7, 9</td>
                  <td className="px-4 py-2 text-slate-700">2, 6, 8</td>
                  <td className="px-4 py-2 text-slate-700">4</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">2, 3, 4, 6, 9</td>
                  <td className="px-4 py-2 text-slate-700">1, 5, 7, 8</td>
                  <td className="px-4 py-2 text-slate-700">None</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">1, 2, 4, 5, 7</td>
                  <td className="px-4 py-2 text-slate-700">3, 6, 9</td>
                  <td className="px-4 py-2 text-slate-700">8</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 8</td>
                  <td className="px-4 py-2 text-slate-700">3, 5, 6, 9</td>
                  <td className="px-4 py-2 text-slate-700">1, 7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5, 6, 9</td>
                  <td className="px-4 py-2 text-slate-700">7, 8</td>
                  <td className="px-4 py-2 text-slate-700">2, 4</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The pairs with the most built-in friction are 4 and 5, 2 and 5, and 8 and 8. Friction is not a verdict: a 4 and a 5 can work well when the 4 builds the routine and the 5 brings the change, and an 8 and an 8 can work when they agree early on who decides what. Read the chart as a description of where the easy ground lies, not as a pass mark.
          </p>
        </section>

        {/* Section 9: Name matching for marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="name-matching-for-marriage" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Name matching for marriage
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Name matching for marriage is the oldest use of this kind of check. Before a proposal goes ahead, families want to know whether the two names sit well together, and a name check is the fastest way to ask. The test on this page works the same way for a marriage match as for any other pair: type both first names and read the score. For a fuller picture, families add the birth dates, which is name matching for marriage with date of birth, and then the chart-based systems in the next sections.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            In India the name check is only the first layer. A match that looks good on names still goes through Guna Milan in the north or Porutham in the south before a wedding date is fixed, and those systems read birth stars and Moon signs rather than letters. A name score and a chart score can disagree, and when they do, most families follow the chart. The name check stays useful for one thing the charts cannot do: it answers in seconds, with no birth time needed.
          </p>
        </section>

        {/* Section 10: Guna Milan */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="guna-milan" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Guna Milan: the 36-point marriage check
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Guna Milan, also called Ashtakoot Milan, is the North Indian marriage matching system, and it scores a pair out of 36 points across eight kootas. Each koota compares one thing about the two Moon positions: Varna reads spiritual level, Vashya reads influence, Tara reads health and luck, Yoni reads physical temperament, Graha Maitri reads mental friendship, Gana reads temperament, Bhakoot reads prosperity and family welfare, and Nadi reads constitution and health. The commonly used minimum is 18 points, with 18 to 24 read as acceptable, 25 to 32 as good, and 33 and above as excellent.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it compares</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Varna</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Spiritual level and ego</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vashya</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Influence and attraction</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Tara</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Health and luck from the birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Yoni</td>
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Physical and instinctive temperament</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Graha Maitri</td>
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Mental friendship of the Moon rulers</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gana</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Temperament: Deva, Manushya or Rakshasa</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Bhakoot</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Prosperity and family welfare</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Nadi</td>
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Constitution and health</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Total</td>
                  <td className="px-4 py-2 font-mono text-slate-700">36</td>
                  <td className="px-4 py-2 text-slate-700"></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            About 63.6 percent of all Moon pairings reach the 18-point minimum, so most pairs pass the basic bar and the score works as a ranking rather than a filter. Two warnings carry extra weight: Nadi dosha, where both partners share the same nadi, and Bhakoot dosha, where the Moon signs sit in certain difficult positions. Gotra matching, the check on family lines, sits outside the 36 points and is handled separately in Hindu matchmaking.
          </p>
        </section>

        {/* Section 11: Nakshatra compatibility */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="nakshatra-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Nakshatra compatibility
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Nakshatra compatibility reads the Moon&apos;s birth star for each person, one of 27 lunar mansions the Moon was passing through at birth. Four of the eight Guna Milan kootas come from the birth star alone: Tara at 3 points, Yoni at 4, Gana at 6 and Nadi at 8, which is 21 of the 36 points. The other four kootas come from the two Moon signs. Two people who know only their birth stars can already see most of the marriage score, which is why star matching is often the first check a family runs.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Gana</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Temperament</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Nakshatras</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Deva</td>
                  <td className="px-4 py-2 text-slate-700">Gentle and calm</td>
                  <td className="px-4 py-2 text-slate-700">Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Manushya</td>
                  <td className="px-4 py-2 text-slate-700">Balanced and human</td>
                  <td className="px-4 py-2 text-slate-700">Bharani, Rohini, Ardra, Purva Phalguni, Uttara Phalguni, Purva Ashadha, Uttara Ashadha, Purva Bhadrapada, Uttara Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rakshasa</td>
                  <td className="px-4 py-2 text-slate-700">Intense and strong-willed</td>
                  <td className="px-4 py-2 text-slate-700">Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishtha, Shatabhisha</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Gana scoring is simple: the same gana gives 6 of 6, Deva with Manushya gives 5 of 6, Manushya with Rakshasa gives 1 of 6, and Deva with Rakshasa gives 0 of 6. Nadi is the heaviest single koota at 8 points: different nadis give the full 8, while the same nadi on both sides gives 0, which is Nadi dosha. A pair that shares a nadi can still marry, because the classical texts list cancellations, but the match needs a full chart reading rather than a star-only check.
          </p>
        </section>

        {/* Section 12: Porutham (Tamil) */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="porutham-tamil" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Name matching for marriage in Tamil: the 10 poruthams
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            In Tamil Nadu, Kerala, Karnataka and Andhra, marriage matching runs on Porutham, also called thirumana porutham, instead of the 36-point Guna Milan system. It checks ten poruthams, one at a time, and each one is read as agreeing or not, with no total out of 36 at the end. The counts run from the bride&apos;s star to the groom&apos;s, counting the bride&apos;s star as 1. If you search for matching for marriage Tamil guides, you will find the same ten checks under the name thirumana porutham, and Telugu and Kannada families use similar names for the same system.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Porutham</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it compares</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditionally read for</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Dina</td>
                  <td className="px-4 py-2 text-slate-700">Star count divided by 9; remainder 2, 4, 6, 8 or 0 agrees</td>
                  <td className="px-4 py-2 text-slate-700">Day-to-day well-being</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gana</td>
                  <td className="px-4 py-2 text-slate-700">Deva, Manushya or Rakshasa class of each star</td>
                  <td className="px-4 py-2 text-slate-700">Temperament</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Mahendra</td>
                  <td className="px-4 py-2 text-slate-700">Star count of 4, 7, 10, 13, 16, 19, 22 or 25</td>
                  <td className="px-4 py-2 text-slate-700">Family growth and prosperity</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Stree Deergha</td>
                  <td className="px-4 py-2 text-slate-700">Star count of 13 or more</td>
                  <td className="px-4 py-2 text-slate-700">The bride&apos;s long-term welfare</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Yoni</td>
                  <td className="px-4 py-2 text-slate-700">Animal symbol of each star; enemy pairs fail</td>
                  <td className="px-4 py-2 text-slate-700">Physical and instinctive harmony</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rasi</td>
                  <td className="px-4 py-2 text-slate-700">Rasi count 1, 3, 4, 7, 10 or 11 agrees</td>
                  <td className="px-4 py-2 text-slate-700">Harmony of the two Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rasi Adhipathi</td>
                  <td className="px-4 py-2 text-slate-700">Rulers of the two Moon signs</td>
                  <td className="px-4 py-2 text-slate-700">Friendship between the sign rulers</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vashya</td>
                  <td className="px-4 py-2 text-slate-700">Attraction and influence between the signs</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rajju</td>
                  <td className="px-4 py-2 text-slate-700">Both stars in the same of five body groups fails</td>
                  <td className="px-4 py-2 text-slate-700">The bond itself; weighed most heavily</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vedha</td>
                  <td className="px-4 py-2 text-slate-700">Fifteen fixed star pairs that obstruct each other</td>
                  <td className="px-4 py-2 text-slate-700">Freedom from friction</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Rajju is the check most families treat as decisive. The 27 stars fall into five body groups, from head to feet, and two people whose stars share a group are said to share a cord, which is Rajju dosha. Tradition commonly looks for at least 6 of the 10 poruthams agreeing, with Rajju and Vedha met, but practice varies by family, community and astrologer, and some lists count twelve poruthams instead of ten.
          </p>
        </section>

        {/* Section 13: TikTok */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="name-compatibility-test-tiktok" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            The name compatibility test on TikTok
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The name compatibility test TikTok trend is three formats under one name. The first is the Love Tester effect inside the app: type two names, press record, and a percentage appears on screen with a caption. The second is the handwritten name-counting game, filmed on paper or a whiteboard, which is the TRUE LOVE game from the next section. The third is a couples question challenge, where two people answer questions about each other on camera.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A TikTok user created the Love Tester effect in October 2022, and it spread because the reveal is instant: two names in, one number out, and a reaction to film. TikTok does not publish how the effect turns names into a number, so nobody outside the app can check whether it counts letters, runs a fixed formula or draws a number at random. The test on this page works the other way round: its method is fixed and described in the section above, and the same two names always give the same number.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If you want to join the trend, film the screen while you type the two names, let the score pop up, and read your reaction on camera. Couples test each other, friends test celebrity pairs, and the comments fill with people asking for their own names next. Use the full names you actually go by, and spell them the same way every time, because one extra letter changes a name game&apos;s count and the count changes the result.
          </p>
        </section>

        {/* Section 14: The game on paper */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="name-compatibility-game" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            The name compatibility game on paper
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Long before websites, the same idea lived on paper as the TRUE LOVE game, and it still travels well in classrooms and group chats. You need two names, a pen and about two minutes. The full step-by-step version, with a worked example, is in our{' '}
            <a href="/love-percentage-on-paper/" onClick={(e) => { e.preventDefault(); onNavigate('/love-percentage-on-paper/'); }} className="text-rose-600 font-semibold underline hover:text-rose-700">
              love percentage on paper
            </a>{' '}
            guide, and the short version runs like this.
          </p>
          <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed pl-1">
            <li>Write both names together in capitals, letters only.</li>
            <li>Count the letters T, R, U, E, L, O, V, E across both names, writing the E count twice.</li>
            <li>Write the eight counts as a row of digits, splitting any count above nine into separate digits.</li>
            <li>Add each pair of neighbouring digits to make the next row, keeping only the last digit of each sum.</li>
            <li>Repeat until two digits remain, then read them as a percentage.</li>
          </ol>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            House rules vary from video to video, so two creators can get different numbers for the same pair from the same game. The version above keeps the last digit of every sum, which keeps every row shorter than the last; other versions keep full sums and split them, which can give a different answer. Played this way, the game is a party trick with a real score behind it, and the certificate from the test on this page gives the winner something to post.
          </p>
          <figure>
            <img src={nameCompatibilityMatchImage} alt="Do Our Names Match? A couple writing their names on paper together over tea" loading="lazy" width={960} height={1200} className="w-full rounded-2xl border border-rose-100" />
            <figcaption className="text-[11px] text-slate-500 mt-2 text-center">
              Checking name compatibility together: two names, one score.
            </figcaption>
          </figure>
        </section>

        {/* Section 15: Friendship and business */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="friendship-and-business" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Name compatibility for friendship and business
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The same check works for a best friend or a business partner, because the numbers do not know what kind of relationship they are reading. A name check for a friend is usually played for fun: two names in, one score, and the highest pair of the night wins the round. A name check for a business partner is read differently: the same numbers are read for working style, trust and pace instead of affection, and business partners with compatible numbers are traditionally said to grow faster.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The same numbers work for business as well as for love, and a company name can be checked the same way as a person&apos;s name. Founders sometimes test a brand name against their own name before a launch, looking for a number that reads as steady or lucky. Treat that reading the same way as any other on this page: a pleasant hint, not a business plan.
          </p>
        </section>

        {/* Section 16: Name vs love compatibility */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="name-vs-love-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Name compatibility vs love compatibility
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            It is the wider idea and love compatibility is one corner of it. A name check covers friendship, family, business and romance with the same input, while a love compatibility reading focuses on romance and reads the result for affection, communication and partnership. The two can share a calculation and still disagree in meaning, because the question being asked is different. Numerology determines which aspect of love each method can speak to: the name check speaks to first impressions, the date check to temperament, and the chart check to timing.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold"></th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Name check</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Date of birth check</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Full kundli matching</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">You need</td>
                  <td className="px-4 py-2 text-slate-700">Two names</td>
                  <td className="px-4 py-2 text-slate-700">Two birth dates</td>
                  <td className="px-4 py-2 text-slate-700">Date, time and place for both</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Changes with spelling</td>
                  <td className="px-4 py-2 text-slate-700">Yes</td>
                  <td className="px-4 py-2 text-slate-700">No</td>
                  <td className="px-4 py-2 text-slate-700">No</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Based on</td>
                  <td className="px-4 py-2 text-slate-700">Letter games or formulas</td>
                  <td className="px-4 py-2 text-slate-700">Numerology and zodiac</td>
                  <td className="px-4 py-2 text-slate-700">Vedic astrology, 36 gunas and doshas</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Explains why</td>
                  <td className="px-4 py-2 text-slate-700">Rarely</td>
                  <td className="px-4 py-2 text-slate-700">Yes, in part</td>
                  <td className="px-4 py-2 text-slate-700">In detail</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Best for</td>
                  <td className="px-4 py-2 text-slate-700">Fast fun</td>
                  <td className="px-4 py-2 text-slate-700">A more personal match</td>
                  <td className="px-4 py-2 text-slate-700">Marriage decisions</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Western astrology has its own version of the same comparison, called synastry: a synastry chart lays two birth charts side by side and reads the aspects between them. If you want the zodiac half of the picture, a{' '}
            <a href="/love-compatibility-by-zodiac-sign/" onClick={(e) => { e.preventDefault(); onNavigate('/love-compatibility-by-zodiac-sign/'); }} className="text-rose-600 font-semibold underline hover:text-rose-700">
              zodiac sign compatibility
            </a>{' '}
            check compares two sun signs and their elements. Neither a name score nor a star chart replaces knowing the person, and the next section says what a low number actually means. A name score changes with spelling while a birth-date score is fixed, which is why date-based methods feel steadier.
          </p>
        </section>

        {/* Section 17: What your score means */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="what-your-score-means" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            What your score means
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A name compatibility score of 91 percent, per numerology, means a strong match, and it sits in the top band of the test on this page, Exceptional Resonance. The bands below are the ones this page uses, and every score the test returns falls into one of them, because the formula maps its result into the 54 to 98 range.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Band</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Verdict</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">90 to 98</td>
                  <td className="px-4 py-2 font-semibold text-slate-900">Exceptional Resonance</td>
                  <td className="px-4 py-2 text-slate-700">Rab Ne Bana Di Jodi</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">78 to 89</td>
                  <td className="px-4 py-2 font-semibold text-slate-900">Strong Harmony</td>
                  <td className="px-4 py-2 text-slate-700">Deep Connection and Sukoon</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">65 to 77</td>
                  <td className="px-4 py-2 font-semibold text-slate-900">Promising Dynamic</td>
                  <td className="px-4 py-2 text-slate-700">Masaledaar Chemistry</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">54 to 64</td>
                  <td className="px-4 py-2 font-semibold text-slate-900">Dynamic Exploration</td>
                  <td className="px-4 py-2 text-slate-700">Growing Bond</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            A low score means the formula found less overlap between the numbers or symbols linked to the two names, and it is not a verdict on the relationship. The score itself will not change unless the inputs change, but real compatibility can grow through shared effort, patience and better communication. Research on real couples points to communication quality, conflict handling and emotional responsiveness as the strongest predictors of success, and couples who stayed together answered 86 percent of small bids for connection, against 33 percent for couples who later divorced.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If the number still bothers you, use it as a prompt rather than a verdict. Say your defaults out loud instead of assuming the other person already knows them, build a short weekly check-in habit, and swap &quot;you always&quot; for &quot;I need&quot; when a disagreement starts. If communication feels consistently difficult, a licensed counsellor can offer tools that an online quiz cannot, and around 70 percent of couples who go through therapy report improved satisfaction.
          </p>
        </section>

        {/* Section 18: Is name compatibility accurate? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-4">
          <h2 id="is-name-compatibility-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
            Is name compatibility accurate?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            No, not as a measurement. A name test is a game with old roots: it turns letters into numbers through a fixed rule and shows the result as a percentage, and nothing in that rule looks at how two people actually get on. There is no established scientific evidence that the numerical values of names can predict romantic compatibility, and the same pair can score differently on different sites because each site uses its own formula.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Researchers have tested the wider claim more than once. A 2017 study of 806 Nobel laureates found that birth-number patterns matched chance, and a 1985 double-blind test published in Nature found that astrologers did no better than chance at matching birth charts to people. The numbers say nothing about sexual compatibility, finances, family habits or timing, which are the things that decide most relationships. Read the score as entertainment with a tradition behind it, and judge the relationship by how the two of you talk, fight and forgive.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Three checks separate a tool you can read from one you cannot. First, the formula is published or at least described, so you can see what it counts. Second, the same two names give the same number twice, because a tool that changes its mind is drawing, not calculating. Third, the page says what kind of thing the result is: a letter game, a tradition or a questionnaire are three different claims, and a page that mixes them up is selling a feeling rather than a reading.
          </p>
        </section>
      </div>

      <RelatedTools currentToolId="name-compatibility" onNavigate={onNavigate} />
      <RelatedArticles
        onNavigate={onNavigate}
        preferredSlugs={['how-love-calculator-works', 'what-does-love-percentage-mean']}
      />
      <FAQSection faqs={faqs} />

      {/* Article closing line, after the FAQ */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-center max-w-3xl mx-auto mt-10">
        The honest conclusion is that it is a game with old roots and a useful habit behind it: it gets two people talking about how they fit. Use the test for fun, learn the numbers if the tradition interests you, and judge the relationship by the conversations that follow.
      </p>
    </div>
  );
};
