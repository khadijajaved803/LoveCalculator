import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import { Hash, RotateCcw, Download, MessageCircle } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

// Pythagorean letter values (1-9)
const pythagoreanMap: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

// Chaldean letter values (1-8)
const chaldeanMap: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

function calculateRootNumber(str: string, map: Record<string, number>): { root: number; breakdown: { char: string; val: number }[] } {
  const clean = str.toUpperCase().replace(/[^A-Z]/g, '');
  const breakdown = clean.split('').map((char) => ({
    char,
    val: map[char] || 0,
  }));

  let sum = breakdown.reduce((acc, curr) => acc + curr.val, 0);
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = sum
      .toString()
      .split('')
      .reduce((a, b) => a + parseInt(b, 10), 0);
  }
  return { root: sum, breakdown };
}

export const NameNumerologyPage: React.FC<Props> = ({ onNavigate }) => {
  const [name1, setName1] = useState('');
  const [name2, setName2] = useState('');
  const [system, setSystem] = useState<'pythagorean' | 'chaldean'>('chaldean');
  const [result, setResult] = useState<{
    p1: { name: string; root: number; breakdown: { char: string; val: number }[] };
    p2: { name: string; root: number; breakdown: { char: string; val: number }[] };
    compatibility: number;
    verdict: string;
  } | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleDownloadCard = async () => {
    if (!result) return;
    setDownloading(true);
    setNotice(null);
    try {
      const blob = await generateCardImageBlob({
        type: 'numerology',
        names: { person1: result.p1.name, person2: result.p2.name },
        score: result.compatibility,
        tagline: result.verdict,
        suggestion: `Name Destiny Numbers: ${result.p1.name} (Number ${result.p1.root}) & ${result.p2.name} (Number ${result.p2.root})`,
        tip: 'Numerological root vibration reflects conversational harmony and shared life expression.',
        details: `${system === 'pythagorean' ? 'Pythagorean' : 'Chaldean'} Name Numerology · Destiny Compatibility`,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Name-Numerology-Certificate-${result.p1.name}-${result.p2.name}.png`;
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
        type: 'numerology',
        names: { person1: result.p1.name, person2: result.p2.name },
        score: result.compatibility,
        tagline: result.verdict,
        suggestion: `Name Destiny Numbers: ${result.p1.name} (#${result.p1.root}) & ${result.p2.name} (#${result.p2.root})`,
        tip: 'Numerological root vibration reflects conversational harmony.',
        details: `${system === 'pythagorean' ? 'Pythagorean' : 'Chaldean'} Name Match`,
      });
      const file = new File([blob], `${result.p1.name}-${result.p2.name}-numerology.png`, { type: 'image/png' });
      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Name Numerology Certificate',
          text: `Check out our name numerology compatibility score on CalculateLove! https://calculatelove.online/numerology/name-numerology/`,
        });
      } else {
        const text = encodeURIComponent(`We got a ${result.compatibility}% Name Numerology compatibility match on CalculateLove! Check yours: https://calculatelove.online/numerology/name-numerology/`);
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
    if (!name1.trim() || !name2.trim()) return;

    const map = system === 'pythagorean' ? pythagoreanMap : chaldeanMap;
    const res1 = calculateRootNumber(name1, map);
    const res2 = calculateRootNumber(name2, map);

    // Deterministic compatibility based on root numbers
    const diff = Math.abs((res1.root % 9) - (res2.root % 9));
    let score = 85 - diff * 7;
    if (res1.root === res2.root) score = 96;
    if (score < 55) score = 62;

    let verdict = 'Complementary Numerical Chemistry';
    if (score >= 90) verdict = 'Sacred Harmonic Alignment';
    else if (score >= 75) verdict = 'Natural Dynamic Harmony';

    setResult({
      p1: { name: name1.trim(), ...res1 },
      p2: { name: name2.trim(), ...res2 },
      compatibility: score,
      verdict,
    });
  };

  const handleReset = () => {
    setName1('');
    setName2('');
    setResult(null);
  };

  const faqs = [
    {
      question: 'What is a name numerology calculator?',
      answer:
        'It turns the letters of two names into numbers and adds them up to find each name number, and compares the two. The soul number and the personality number come from the same letters, worked out by hand from the vowels and the consonants, and each number describes a different part of the person the name belongs to.',
    },
    {
      question: 'Which numerology system does this calculator use?',
      answer:
        'It runs both, and Chaldean is the default. In the Chaldean chart each letter has a value from 1 to 8 and no letter is given 9. The Pythagorean chart is the other common system, and it gives letters values from 1 to 9 in alphabetical order. Use the toggle above to switch between them.',
    },
    {
      question: 'Should I use my full name or the name I use every day?',
      answer:
        'Try both. In the Chaldean system the name people actually call you is the one that counts, so the name you use every day matters most. The Pythagorean system works from the full name as it appears on official papers. The two can give different numbers, so note both.',
    },
    {
      question: 'What is a good name number?',
      answer:
        'There is no bad number. The fit is what counts: a name number that matches the life path number is read as a good fit for that person.',
    },
    {
      question: 'Can changing the spelling of my name change my life?',
      answer:
        'A spelling change moves the name number, and the tradition reads the new number as a different energy. It is not magic, and it is not a substitute for effort, but many people feel things move more easily once their name and birth numbers support each other.',
    },
    {
      question: 'Is my name number the same as my destiny number?',
      answer:
        'Yes. The destiny number is another name for the name number. Both are the total of every letter in a name, and the number that comes from the date of birth is the life path number, which is a different number and cannot be changed by a name change.',
    },
    {
      question: 'Is this calculator free?',
      answer:
        'Yes, completely free. Check your own name, a partner\'s name, a child\'s name or a business name as many times as you like, with no sign-up.',
    },
    {
      question: 'What is namank?',
      answer:
        'Namank is the name for the name number in Indian numerology. It is the single digit you get by adding the Chaldean values of the letters in a name and reducing the total.',
    },
    {
      question: 'Can I check a business name here?',
      answer:
        'Yes. Enter the business name as the first name and a second name to compare it with, and the calculator gives both numbers. For the full reading, compare it with the owner\'s life path number, as the business section above explains.',
    },
    {
      question: 'Do I need a date of birth to use the calculator?',
      answer:
        'No. The calculator finds the name number from the names alone, and it has no date of birth field. For the life path comparison, take the life path number from the life path calculator and read the two numbers side by side; that shows whether the name number supports the birth numbers.',
    },
    {
      question: 'Can name numerology check compatibility between two people?',
      answer:
        'Yes, in a limited way. Comparing two name numbers shows whether the two names pull in the same direction, and comparing the life path numbers shows the deeper fit. For a fuller check, use a name compatibility reading, which compares both.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Name Numerology Calculator: Chaldean Chart',
    url: 'https://calculatelove.online/numerology/name-numerology/',
    description:
      'Name numerology calculator: find your name number free with the Chaldean chart, check it by date of birth.',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Name Numerology Calculator: Chaldean Chart | Calculate Love"
        description="Name numerology calculator: find your name number free with the Chaldean chart, check it by date of birth."
        canonicalPath="/numerology/name-numerology/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Numerology', href: '/numerology/' },
          { label: 'Name Numerology' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-3 border border-purple-200">
          <Hash className="w-3.5 h-3.5 text-purple-600" />
          <span>Vibrational Sound Mathematics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Name Numerology Calculator: Find Your Name Number, Soul Number and Personality Number
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Your name carries a number. In name numerology, every letter of your name has a value, and adding those values gives a single number that is read as the energy of your name. A name numerology calculator does that addition for you in seconds: enter two names and it gives each name number, with the letter values shown, and a compatibility score between the two. The same name also holds two more numbers, the soul number from the vowels and the personality number from the consonants, which the sections below show you how to work out by hand. This page explains how the calculation works, which letter chart it uses, what each number means, and how to check whether your name supports your date of birth.
        </p>
      </div>

      {/* Calculator Dashboard */}
      <div className="w-full mb-12">
        {!result ? (
          <div className="bg-white rounded-3xl border border-purple-200/90 shadow-lg p-5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-rose-400" />

            <form onSubmit={handleCalculate} className="space-y-5">
              <div className="border-b border-slate-100 pb-3 mb-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900 font-display">
                    Enter Names for Numerology Analysis
                  </h2>
                  <p className="text-xs text-slate-500">
                    Translates Latin alphabet letters into root numeric frequencies
                  </p>
                </div>

                {/* System Switcher */}
                <div className="inline-flex rounded-xl p-1 bg-purple-50 border border-purple-200 text-xs">
                  <button
                    type="button"
                    onClick={() => setSystem('pythagorean')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      system === 'pythagorean'
                        ? 'bg-purple-600 text-white shadow-2xs'
                        : 'text-purple-700 hover:text-purple-900'
                    }`}
                  >
                    Pythagorean (1-9)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSystem('chaldean')}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                      system === 'chaldean'
                        ? 'bg-purple-600 text-white shadow-2xs'
                        : 'text-purple-700 hover:text-purple-900'
                    }`}
                  >
                    Chaldean (1-8)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="numName1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="numName1"
                    type="text"
                    value={name1}
                    onChange={(e) => setName1(e.target.value)}
                    placeholder="e.g. Ananya"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 min-h-[42px]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="numName2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Partner / Crush Name
                  </label>
                  <input
                    id="numName2"
                    type="text"
                    value={name2}
                    onChange={(e) => setName2(e.target.value)}
                    placeholder="e.g. Siddharth"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-100 min-h-[42px]"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-600/20 transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <Hash className="w-4 h-4 fill-white" />
                <span>Calculate Name Numerology Numbers</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-purple-200/90 shadow-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block mb-1">
                  {system === 'pythagorean' ? 'Pythagorean' : 'Chaldean'} Numerology Analysis
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
                  {result.p1.name} &amp; {result.p2.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Calculate Again</span>
              </button>
            </div>

            {/* Side-by-side Number Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-900">{result.p1.name}</span>
                  <span className="w-8 h-8 rounded-lg bg-purple-600 text-white font-bold text-sm flex items-center justify-center font-mono">
                    {result.p1.root}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 text-[11px] font-mono bg-white p-2.5 rounded-xl border border-purple-100">
                  {result.p1.breakdown.map((item, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-purple-50 text-purple-800">
                      {item.char}={item.val}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600">
                  Name Destiny Number: <strong className="text-slate-900 font-semibold">{result.p1.root}</strong>
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-900">{result.p2.name}</span>
                  <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center font-mono">
                    {result.p2.root}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 text-[11px] font-mono bg-white p-2.5 rounded-xl border border-indigo-100">
                  {result.p2.breakdown.map((item, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-800">
                      {item.char}={item.val}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600">
                  Name Destiny Number: <strong className="text-slate-900 font-semibold">{result.p2.root}</strong>
                </p>
              </div>
            </div>

            {/* Compatibility Score */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-50 via-pink-50 to-purple-50 border border-purple-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider block mb-1">
                  Name Number Compatibility
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 font-display">
                  {result.verdict}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  Calculated from the numeric resonance between Number {result.p1.root} and Number {result.p2.root}.
                </p>
              </div>
              <div className="text-4xl font-extrabold text-purple-600 font-display shrink-0">
                {result.compatibility}%
              </div>
            </div>

            {/* Certificate Download Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-purple-50/60 border border-purple-200 space-y-3">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  Download Name Numerology Certificate Card
                </h4>
                <p className="text-[11px] text-slate-500">
                  Save your official 1080×1350 name numerology match certificate for WhatsApp Status, Stories &amp; sharing
                </p>
              </div>

              {notice && (
                <p className="text-xs text-purple-700 font-semibold bg-purple-100/60 p-2 rounded-xl">
                  {notice}
                </p>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={downloading}
                  className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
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

      {/* Article */}
      <section className="bg-white rounded-3xl border border-purple-200/90 shadow-sm p-6 sm:p-8 md:p-10 mb-12">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-8">
          Type two names in the name numerology calculator above and it gives each name number at once, with the letter values shown, and a compatibility score between the two. To work the same sum out by hand, follow the{' '}
          <a href="#how-to-calculate-name-number" className="text-purple-600 hover:underline font-semibold">
            steps below
          </a>
          {' '}and check your answer against the Chaldean chart.
        </p>

        <div className="pt-8 border-t border-purple-100">
          <h2 id="what-is-name-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            What Is Name Numerology?
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              Name numerology is the practice of turning the letters of a name into numbers and reading the result. Each letter is given a value from a fixed chart, the values are added, and the total is reduced to a single digit from 1 to 9. That digit is the name number, and it is read as the energy the name carries into the world.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Name numerology calculator results are read the same way whether the name belongs to a person, a business or a brand. The calculator only does the arithmetic, and the reading comes from what each number is traditionally said to mean. A name number never proves anything about a person, and it is best used as a prompt for reflection rather than a verdict.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The idea behind the practice is simple. A name is used every day, spoken, written and signed, so the tradition treats it as a vibration that shapes how a person is seen and how they move through life. The date of birth gives the other half of the picture, because it fixes the life path number, which no name change can alter. Together the name number and the life path number make a fuller reading than either one alone.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="how-to-calculate-name-number" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            How to Calculate Your Name Number
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              The calculation has four steps, and the same four steps work for a first name, a full name or a business name. You only need the letter chart and a pen, or the calculator above. A name numerology calculator does the same four steps instantly, and it shows each step so you can check the arithmetic.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Write the name in English letters, exactly as it is used. Spaces and punctuation are ignored.</li>
              <li>Give every letter its value from the Chaldean chart below.</li>
              <li>Add all the values together. That total is the compound number.</li>
              <li>Add the digits of the compound number until one digit is left. If the total reaches 11, 22 or 33, keep it as a master number.</li>
            </ol>
            <p className="text-sm text-slate-600 leading-relaxed">
              Take the name Priya Sharma. In the Chaldean chart, P is 8, R is 2, I is 1, Y is 1 and A is 1, so PRIYA adds to 13. S is 3, H is 5, A is 1, R is 2, M is 4 and A is 1, so SHARMA adds to 16.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The full total is 29, and 2 + 9 gives 11, which is a master number with the root 2. Priya Sharma&apos;s name number is therefore 11, read as 11/2.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same name also gives the soul number and the personality number. The vowels in Priya Sharma are I, A, A and A, which add to 4, so the soul number is 4. The consonants are P, R, Y, S, H, R and M, which add to 25, and 2 + 5 gives 7, so the personality number is 7.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Add the two together, 4 + 25, and you get 29, the same as the full total. That cross-check catches most arithmetic slips.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use the name people actually call you. In the Chaldean system the name you are known by is the one that counts, so a nickname you use every day can matter more than the name on your birth certificate. In the Pythagorean system the full name on legal documents is used instead. Try both spellings if you use two names, and note which number each one gives.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="name-numerology-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Name Numerology Chart: The Chaldean Letter Values
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              The name numerology calculator on this page uses the Chaldean chart. Use the toggle above to switch to Pythagorean and see the same name in the other system. It gives every letter a value from 1 to 8, grouped by sound rather than by alphabetical order. Letters that sound alike share a value, so A, I, J, Q and Y are all 1, while F and P are both 8. No letter is given the value 9.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-purple-200 bg-purple-50/60 text-slate-900 font-bold">
                    <th scope="col" className="py-2.5 px-3">Value</th>
                    <th scope="col" className="py-2.5 px-3">Letters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 text-slate-700">
                  <tr><td className="py-2.5 px-3 font-mono font-medium">1</td><td className="py-2.5 px-3">A, I, J, Q, Y</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">2</td><td className="py-2.5 px-3">B, K, R</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">3</td><td className="py-2.5 px-3">C, G, L, S</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">4</td><td className="py-2.5 px-3">D, M, T</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">5</td><td className="py-2.5 px-3">E, H, N, X</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">6</td><td className="py-2.5 px-3">U, V, W</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">7</td><td className="py-2.5 px-3">O, Z</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">8</td><td className="py-2.5 px-3">F, P</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">9</td><td className="py-2.5 px-3">No letter</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 9 is left out on purpose. Cheiro, who set out the table in his Book of Numbers in 1926, wrote that 9 was held sacred, and so no single letter was given it. The number 9 still appears, but only as the result of a calculation, never as the value of a letter.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The table is often called ancient, but the version in use today is Cheiro&apos;s. Cheiro was the pen name of William John Warner, an Irish palmist and astrologer who lived from 1866 to 1936, and he said he had learned the system in India. Babylonian scribes wrote in cuneiform and had no Latin alphabet, so no letter table of this kind survives from Babylon. The name describes a claimed lineage, and the documented record begins with Cheiro&apos;s book.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="chaldean-vs-pythagorean" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Chaldean vs Pythagorean Numerology
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              Two letter charts are in common use, and they often give the same name a different number. The Chaldean chart groups letters by sound and runs from 1 to 8. The Pythagorean chart runs through the alphabet in order and gives every letter a value from 1 to 9. That is why a name numerology calculator should always say which chart it uses, because the answer depends on it.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-purple-200 bg-purple-50/60 text-slate-900 font-bold">
                    <th scope="col" className="py-2.5 px-3"></th>
                    <th scope="col" className="py-2.5 px-3">Chaldean</th>
                    <th scope="col" className="py-2.5 px-3">Pythagorean</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 text-slate-700">
                  <tr><td className="py-2.5 px-3 font-semibold text-slate-900">Letter values</td><td className="py-2.5 px-3">1 to 8, no letter is 9</td><td className="py-2.5 px-3">1 to 9</td></tr>
                  <tr><td className="py-2.5 px-3 font-semibold text-slate-900">How letters get numbers</td><td className="py-2.5 px-3">Grouped by sound</td><td className="py-2.5 px-3">Alphabetical order, restarting after 9</td></tr>
                  <tr><td className="py-2.5 px-3 font-semibold text-slate-900">Name used</td><td className="py-2.5 px-3">The name people call you</td><td className="py-2.5 px-3">The full name on legal documents</td></tr>
                  <tr><td className="py-2.5 px-3 font-semibold text-slate-900">Documented origin</td><td className="py-2.5 px-3">Cheiro&apos;s Book of Numbers, 1926</td><td className="py-2.5 px-3">L. Dow Balliett&apos;s book, 1905</td></tr>
                  <tr><td className="py-2.5 px-3 font-semibold text-slate-900">Most used in</td><td className="py-2.5 px-3">Indian name-number practice</td><td className="py-2.5 px-3">Western books and most calculators</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Pythagorean chart is named after Pythagoras, the Greek thinker of the 6th century BCE, but the table itself is modern. It is the chart printed by L. Dow Balliett in her 1905 book, where she divided the alphabet into nine parts. The two charts agree on only 10 of the 26 letters, A, B, C, D, E, J, K, L, M and N, and differ on the other 16. A calculator that does not say which chart it uses hides half the method.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rajesh Kumar Sharma shows the gap clearly. In the Pythagorean chart the name totals 68, which reduces to 5. In the Chaldean chart the same name totals 48, which reduces to 3.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              One name, two numbers, and neither is wrong inside its own system. The choice of chart is the choice that matters most.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="three-name-numbers" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Your Three Name Numbers: Destiny, Soul Urge and Personality
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              One name gives three numbers, because the same letters can be added three different ways. The destiny number uses every letter. The soul urge number uses only the vowels. The personality number uses only the consonants.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Each one reads a different part of the same person. The name numerology calculator gives the destiny number for each name you enter; the soul urge and personality numbers are worked out by hand from the vowel and consonant splits, as the sections below show.
            </p>
            <h3 id="destiny-number" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Destiny Number (Expression Number)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The destiny number, also called the expression number, is the sum of all the letters in the name. It is the main number of the name, and it is read as the person&apos;s abilities and the way they operate in the world. For Priya Sharma it is 11/2, a master number with the root 2.
            </p>
            <h3 id="soul-urge-number" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Soul Urge Number (Heart&apos;s Desire)
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The soul urge number, also called the heart&apos;s desire number, comes from the vowels only. Vowels carry the sound a name is built around, so the tradition reads them as the inner motive, what a person truly wants and often keeps private. It is the quietest of the three numbers, and it often differs from the impression the name gives.
            </p>
            <h3 id="personality-number" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
              Personality Number
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The personality number comes from the consonants only. Consonants shape the edges of a name, so the tradition reads them as the outer impression, the first thing strangers notice. For Priya Sharma the consonants add to 25, which reduces to 7, so the personality number is 7.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The letter Y needs care. In the Chaldean system Y is always counted as a consonant, because its value is 1 and it sits with the consonants in the chart. In the Pythagorean system whether Y counts as a vowel depends on where it stands in the word, for example at the end of Mary it sounds like a vowel.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The strict Chaldean rule is that Y is always a consonant, and the vowel-or-consonant rule for Y belongs to the Pythagorean system. If a name has a Y, check which rule the calculator follows before trusting the split.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The three numbers check each other. The vowel total and the consonant total must add back to the full name total, so if they do not, one of the sums is wrong. That single check catches most mistakes, and it is worth doing by hand even when a calculator gives the answer.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="name-number-meanings" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Name Number Meanings 1 to 9
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each single digit carries a ruling planet and a set of themes. The table below uses the Indian and Vedic assignment of planets, which is the one most calculators in India follow. Read the number the name numerology calculator gives you against the table below, and read it alongside the soul and personality numbers, not on its own.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-purple-200 bg-purple-50/60 text-slate-900 font-bold">
                    <th scope="col" className="py-2.5 px-3">Number</th>
                    <th scope="col" className="py-2.5 px-3">Ruling planet</th>
                    <th scope="col" className="py-2.5 px-3">Themes</th>
                    <th scope="col" className="py-2.5 px-3">Watch out for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 text-slate-700">
                  <tr><td className="py-2.5 px-3 font-mono font-medium">1</td><td className="py-2.5 px-3">Sun</td><td className="py-2.5 px-3">Leadership, independence, originality</td><td className="py-2.5 px-3">Impatience, wanting to do everything alone</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">2</td><td className="py-2.5 px-3">Moon</td><td className="py-2.5 px-3">Sensitivity, cooperation, diplomacy</td><td className="py-2.5 px-3">Overthinking, taking things to heart</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">3</td><td className="py-2.5 px-3">Jupiter</td><td className="py-2.5 px-3">Creativity, expression, optimism</td><td className="py-2.5 px-3">Scattering energy across too many things</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">4</td><td className="py-2.5 px-3">Rahu</td><td className="py-2.5 px-3">Practicality, hard work, original thinking</td><td className="py-2.5 px-3">Rigidity, sudden ups and downs</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">5</td><td className="py-2.5 px-3">Mercury</td><td className="py-2.5 px-3">Adaptability, communication, business sense</td><td className="py-2.5 px-3">Restlessness, starting more than you finish</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">6</td><td className="py-2.5 px-3">Venus</td><td className="py-2.5 px-3">Care, artistry, responsibility, home</td><td className="py-2.5 px-3">Pleasing everyone, forgetting yourself</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">7</td><td className="py-2.5 px-3">Ketu</td><td className="py-2.5 px-3">Intuition, analysis, spirituality</td><td className="py-2.5 px-3">Withdrawing, overthinking alone</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">8</td><td className="py-2.5 px-3">Saturn</td><td className="py-2.5 px-3">Ambition, discipline, patience</td><td className="py-2.5 px-3">Delays, carrying too much alone</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">9</td><td className="py-2.5 px-3">Mars</td><td className="py-2.5 px-3">Courage, compassion, energy</td><td className="py-2.5 px-3">Anger, impatience when things move slowly</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The planets for 4 and 7 differ between traditions. Indian and Vedic practice puts Rahu at 4 and Ketu at 7. Cheiro&apos;s Western assignment puts Uranus at 4 and Neptune at 7.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The letter values are the same in both, so the name number does not change, but the planet named beside it does. If two readings give different planets for the same number, that is usually the reason.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="master-numbers" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Master Numbers 11, 22 and 33
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              Three totals are kept whole instead of being reduced. When a calculation lands on 11, 22 or 33, the number is read as it stands, with its root noted beside it: 11/2, 22/4 and 33/6. Each one is read as its root number with extra weight.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 11 is intuition, the 22 is building on a large scale, and the 33 is care and teaching widened to everyone. A name numerology calculator keeps these three totals whole, so a total of 11 stays 11 instead of reducing to 2.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The rule is a modern convention, not an ancient one. The classical tradition recognises only 11 and 22 as master numbers, and 33 is a later addition. Cheiro himself did not use master numbers at all.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              He read a name total as a compound number from 10 to 52, gave each compound a title and a meaning, and then reduced it to a single digit. A calculator that keeps 11, 22 and 33 is following the modern Pythagorean practice, and a calculator that reduces them is following Cheiro.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 11 is the most common of the three. Many totals pass through 11 on the way down, while 22 and 33 need a total that lands on them exactly. A total of 29 gives 2 + 9 = 11, so the 11 is kept and read as 11/2.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A total of 38 gives 3 + 8 = 11 in the same way. The 22 and the 33 turn up far less often, which is part of why they carry a stronger reputation.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="name-numerology-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Name Numerology Calculator by Date of Birth
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              A name on its own gives one number. Add a date of birth and the reading gains a second number, the life path number, which comes from adding every digit of the full birth date and reducing it to a single digit. The two numbers are then read side by side: the name number shows how a person presents and works, and the life path number shows the longer direction of the life.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That is what a name numerology calculator for date of birth is for: it reads the name number next to the life path number. This page&apos;s calculator takes names only, so the life path half comes from the life path calculator, and you read the two numbers side by side yourself.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Enter your name above and the calculator shows its name number. To check the name against the date of birth, take the life path number from the life path calculator and read the two numbers side by side; the comparison is what decides whether the name is working for you. The name number alone cannot answer that question, because it has nothing to be compared against.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In Indian numerology the name number is called namank, and the life path number is called bhagyank. The birth number, or mulank, is the single digit from the day of birth alone. A full reading reads all three, and it adds the Lo Shu grid, a 3 by 3 square that maps which numbers are present or missing in the birth date, and the personal year number, which shifts each January and places a person in a nine-year cycle.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The life path number is the one number in a chart that a name change can never touch, because it is fixed at birth. To find yours, use the{' '}
              <a
                href="/life-path-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/life-path-calculator/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                life path calculator
              </a>
              {' '}and compare it with the name number from this page. The comparison is the part of the reading that a name alone cannot give.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same method is used for more than personal names. A mobile number, a vehicle number or a house number can be added up the same way, and many people check those too. The reading is the same in each case: the number describes the energy attached to the thing, and the question is whether it supports the numbers from the date of birth.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="business-name-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Business Name Numerology
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              A business name is read with the same three numbers as a personal name. The expression number comes from all the letters and is the main number of the brand. The soul urge number comes from the vowels and shows what drives the business from inside. The personality number comes from the consonants and shows the first impression the name gives customers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A business name numerology calculator reads a brand name the same way it reads a personal name, and it gives the same name number for it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use the public brand name, the name customers see and say, not the legal entity behind it. Legal suffixes such as Pvt Ltd, LLP or Inc are removed before the calculation, unless the suffix is part of the spoken brand. If the legal name and the brand name differ, calculate both and note which energy each one carries. A calculator must state which way it reads the name, because reading it word by word instead of whole changes the compound number.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sunrise Bakery shows the method. In the Chaldean chart, SUNRISE adds to 25 and BAKERY adds to 13, so the full total is 38, which reduces to the master number 11. A bakery with an 11 name is read as a business that runs on intuition and inspiration, with the root 2 behind it, which suits a business built on care and repeat customers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Add the owner&apos;s date of birth and the reading gains a second layer. A name that suits the owner&apos;s life path number is read as a business that works with its founder, and a name that clashes with it is read as one that will need more effort to carry. That comparison is the main reason business owners check a name before they register it. For the wider numbers behind a business, the{' '}
              <a
                href="/numerology-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/numerology-calculator/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                numerology calculator
              </a>
              {' '}gives the life path and birth numbers from the owner&apos;s date of birth, which is the other half of the comparison.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Different numbers suit different kinds of work. A 1 name suits a startup or a personal brand that wants to lead. A 3 or a 5 suits a creative agency or a media business. A 4 suits a firm that sells trust and structure, such as a law firm or a finance company.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A 6 or a 33 suits healthcare and education. The number is a tiebreaker between names on a shortlist, not a substitute for market research, trademark checks or a clear offer.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="name-correction" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Name Correction: Changing a Spelling to Change the Number
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              Name correction means changing the spelling of a name so that its total moves to a chosen number. The mechanism is plain arithmetic. Add a letter and you add its value to the total. Remove a letter and you subtract it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Swap a letter and the total shifts by the difference. The sound of the name usually stays the same, but the numbers move. A name numerology calculator makes it easy to compare spellings, because it shows the total for each variant side by side.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-purple-200 bg-purple-50/60 text-slate-900 font-bold">
                    <th scope="col" className="py-2.5 px-3">Spelling</th>
                    <th scope="col" className="py-2.5 px-3">Chaldean total</th>
                    <th scope="col" className="py-2.5 px-3">Name number</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 text-slate-700">
                  <tr><td className="py-2.5 px-3 font-mono font-medium">AARAV</td><td className="py-2.5 px-3">11</td><td className="py-2.5 px-3">11 (master)</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">ARAV</td><td className="py-2.5 px-3">10</td><td className="py-2.5 px-3">1</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">AARAAV</td><td className="py-2.5 px-3">12</td><td className="py-2.5 px-3">3</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">VIKRAM</td><td className="py-2.5 px-3">16</td><td className="py-2.5 px-3">7</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">VICKRAM</td><td className="py-2.5 px-3">19</td><td className="py-2.5 px-3">1</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">NEHA</td><td className="py-2.5 px-3">16</td><td className="py-2.5 px-3">7</td></tr>
                  <tr><td className="py-2.5 px-3 font-mono font-medium">NEHAA</td><td className="py-2.5 px-3">17</td><td className="py-2.5 px-3">8</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The examples show how small the change can be. Adding one A to Neha gives Nehaa, and the name number moves from 7 to 8. Adding a C to Vikram gives Vickram, and the number moves from 7 to 1. The spoken name barely changes, which is the point: a correction keeps the name recognisable to friends and family while moving its total.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A correction only counts if the new spelling is used consistently. The tradition reads the name people actually use, so a spelling that appears on one document and nowhere else changes nothing. Use the corrected spelling on documents, in signatures and in introductions, and let people learn it. That is also why a correction is usually a small tweak, an extra letter or a doubled vowel, rather than a new name altogether.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A correction is not always needed. If the current name number already sits comfortably with the birth numbers, the best move is to leave it alone. A correction is worth considering only when the name number and the birth numbers pull in different directions, and even then it is a nudge, not a guarantee. Anyone who promises that a spelling change will change a life is overselling.
            </p>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-purple-100">
          <h2 id="is-your-name-lucky" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Is Your Name Lucky?
          </h2>
          <div className="space-y-3">
            <p className="text-sm text-slate-600 leading-relaxed">
              There is no single lucky number. What counts is whether the name number supports the numbers from the date of birth. A name number that matches the life path number, or that shares its ruling planet, is read as lucky for that person. The same name number can be lucky for one person and unhelpful for another, because the birth numbers differ.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A lucky name numerology check therefore needs both pieces: the name and the date of birth. Enter two names above and you get each name number and a compatibility score between them. For the date of birth half, take the life path number from the life path calculator and read it next to the name number; that comparison is what decides whether the name is working for you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use the name numerology calculator above to run the name check, and read the life path comparison rather than the single number. That comparison is the real question behind every lucky name search.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The letters of a name also carry their own luck in the tradition. The first letter of a name is sometimes read on its own, because it sets the tone of the whole name, and a name that begins with a letter whose value matches the life path number is read as a good start. This is a small detail beside the full total, but it is the reason some people care more about the first letter than about the rest.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If the name number and the birth numbers do not support each other, the usual next step is a spelling correction, not a new name. A small change to the spelling can move the name number to one that supports the birth numbers, and the correction section above shows how. That is the practical use of a lucky name check: it points to the smallest change that brings the numbers into line.
            </p>
          </div>
        </div>
      </section>

      <RelatedTools currentToolId="name-numerology" onNavigate={onNavigate} />
      <RelatedArticles
        onNavigate={onNavigate}
        preferredSlugs={['love-compatibility-by-date-of-birth', 'how-love-calculator-works']}
      />
      <FAQSection faqs={faqs} />
    </div>
  );
};
