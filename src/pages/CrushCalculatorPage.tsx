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
  Heart,
  Sparkles,
  RotateCcw,
  MessageCircle,
  Download,
  CheckCircle2,
} from 'lucide-react';

import crushCalculatorDoesMyCrushLikeMeImage from '../assets/images/crush-calculator-does-my-crush-like-me.webp';
import crushCalculatorSecretCrushDetectorImage from '../assets/images/crush-calculator-secret-crush-detector.webp';

interface Props {
  onNavigate: (path: string) => void;
}

// The six signs from the article's signs table. The quiz and the table
// below both read from this one list, so they can never drift apart.
const SIGNS = [
  {
    label: 'They start conversations',
    detail: 'They text first and ask you questions back',
    alt: 'They are friendly with everyone',
  },
  {
    label: 'They remember small details',
    detail: 'They bring up something you mentioned weeks ago',
    alt: 'They have a good memory in general',
  },
  {
    label: 'They hold eye contact',
    detail: 'Their gaze lingers, then looks away and comes back',
    alt: 'They are a good listener',
  },
  {
    label: 'They find reasons to be near',
    detail: 'They sit close and join the same group',
    alt: 'The room layout puts you together',
  },
  {
    label: 'They laugh at your jokes',
    detail: 'They laugh even when the joke is weak',
    alt: 'They are kind, or nervous',
  },
  {
    label: 'They ask follow-up questions',
    detail: 'They ask what happened next, not just how you are',
    alt: 'They are polite and curious',
  },
];

const SCORE_BANDS = [
  { band: '90 to 100%', reading: 'A strong match on paper. The letters line up well, so the reading is warm and encouraging.' },
  { band: '75 to 89%', reading: 'A good match on paper. The reading points to easy conversation and shared interests.' },
  { band: '50 to 74%', reading: 'A mixed match on paper. The reading suggests friendship first, then see how it grows.' },
  { band: '25 to 49%', reading: 'A weak match on paper. The reading stays light and reminds you the number is only a game.' },
  { band: '0 to 24%', reading: 'A low match on paper. The reading says the letters do not line up, and nothing more.' },
];

const CRUSH_LOVE_LIMERENCE = [
  { feature: 'How it feels', crush: 'Exciting, nervous, giddy', love: 'Warm, steady, safe', limerence: 'Intense, all-consuming, anxious' },
  { feature: 'What you know', crush: 'Mostly the spark and the messages', love: 'The real person, flaws included', limerence: 'An idealised picture, not the person' },
  { feature: 'Thoughts', crush: 'Frequent daydreams', love: 'Occasional, contextual thoughts', limerence: 'Intrusive thoughts that disrupt your day' },
  { feature: 'Mood', crush: 'Rises and falls with their replies', love: 'Steady, even when apart', limerence: 'Euphoric at a small kindness, hopeless at a small distance' },
  { feature: 'Duration', crush: 'Days to months', love: 'Ongoing, long-term', limerence: 'Weeks to a few years' },
  { feature: 'What it needs', crush: 'Uncertainty and novelty', love: 'Knowing, care and shared life', limerence: 'Reciprocation, or it stays stuck' },
];

const CRUSH_DURATIONS = [
  { type: 'Light crush, little contact', duration: 'A few days to a couple of months' },
  { type: 'Typical crush, regular contact', duration: 'About three to six months' },
  { type: 'Crush with no contact at all', duration: 'Often cools within four to eight weeks' },
  { type: 'Infatuation, intense and idealised', duration: 'Several months, sometimes up to a year' },
  { type: 'Limerence, obsessive and unreciprocated', duration: 'Often 18 months to three years' },
  { type: 'Crush that becomes a relationship', duration: 'Excitement settles between six months and two years' },
];

const DETECTOR_KINDS = [
  { kind: 'Quiz or name calculator', source: 'Your own answers', real: 'No. It reflects your hopes back at you.' },
  { kind: 'Tracker or scanner app', source: 'Nowhere. It picks at random.', real: 'No. It cannot see anyone’s feelings.' },
  { kind: 'Two-way matching app', source: 'The other person, who chooses you too', real: 'Yes, but only when they choose you back.' },
];

const HOROSCOPE_SIGNS = [
  { sign: 'Aries', act: 'Bold and direct, they charge at what they want', dates: '21 Mar to 19 Apr' },
  { sign: 'Taurus', act: 'Slow and sensual, they show it with touch and small gifts', dates: '20 Apr to 20 May' },
  { sign: 'Gemini', act: 'They talk your ear off and try to impress you with wit', dates: '21 May to 20 Jun' },
  { sign: 'Cancer', act: 'They turn soft and tender, and remember every detail', dates: '21 Jun to 22 Jul' },
  { sign: 'Leo', act: 'They shower you with compliments and public affection', dates: '23 Jul to 22 Aug' },
  { sign: 'Virgo', act: 'They analyse their feelings like a puzzle before acting', dates: '23 Aug to 22 Sep' },
  { sign: 'Libra', act: 'They turn on the charm, with flirty compliments and banter', dates: '23 Sep to 22 Oct' },
  { sign: 'Scorpio', act: 'Intense stares, cryptic messages, and quiet jealousy', dates: '23 Oct to 21 Nov' },
  { sign: 'Sagittarius', act: 'Honest and adventurous, they invite you somewhere new', dates: '22 Nov to 21 Dec' },
  { sign: 'Capricorn', act: 'Classic and steady, they show it by being reliable', dates: '22 Dec to 19 Jan' },
  { sign: 'Aquarius', act: 'They ask you on a second date, and that is the tell', dates: '20 Jan to 18 Feb' },
  { sign: 'Pisces', act: 'Soft glances, shy smiles, and lots of romantic pining', dates: '19 Feb to 20 Mar' },
];

// A crush is one-sided by definition, so the crush's name counts twice.
// The shared engine is untouched: we pass the crush's name twice as the
// second input, then clean the doubled name back out of the display copy
// (the engine's summary embeds the second name). The score range and the
// result display stay exactly the same.
function calculateCrushScore(yourName: string, crushName: string) {
  const you = yourName.trim();
  const crush = crushName.trim();
  const doubledCrush = `${crush} ${crush}`;
  const res = calculateLoveScore(you, doubledCrush, 'general', { bondType: 'Crush' });
  return {
    ...res,
    summary: res.summary.split(doubledCrush).join(crush),
    names: { person1: you, person2: crush },
  };
}

export const CrushCalculatorPage: React.FC<Props> = ({ onNavigate }) => {
  const [yourName, setYourName] = useState('');
  const [crushName, setCrushName] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateCrushScore> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  // Signs quiz: which of the six signs the user has seen repeatedly.
  const [checkedSigns, setCheckedSigns] = useState<boolean[]>([false, false, false, false, false, false]);
  const signCount = checkedSigns.filter(Boolean).length;
  const quizBand =
    signCount <= 2
      ? {
          title: 'Probably friendliness',
          text: '0 to 2 signs usually means friendliness, not romance. One sign is an anecdote. Keep watching for a pattern over a few weeks, and remember these behaviours show up just as strongly with friendly attraction, so no single one proves romantic interest.',
        }
      : signCount <= 5
        ? {
            title: 'Possible interest worth watching',
            text: '3 to 5 signs is possible interest worth watching. Look for the signs repeating over a few weeks, not just once, and check them against the three checks: baseline, cluster and repeat.',
          }
        : {
            title: 'Likely interest',
            text: 'All 6 signs, seen more than once, is likely interest. That is a reason to talk to the person, not proof that they feel the same.',
          };

  const toggleSign = (idx: number) => {
    setCheckedSigns((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const clearSigns = () => {
    setCheckedSigns([false, false, false, false, false, false]);
  };

  const handleDownloadCard = async () => {
    if (!result) return;
    setDownloading(true);
    setNotice(null);
    try {
      const blob = await generateCardImageBlob({
        type: 'crush',
        names: { person1: yourName, person2: crushName },
        score: result.score,
        tagline: result.hinglishTagline || 'Secret Crush Connection',
        suggestion: result.hinglishSuggestion || result.summary,
        tip: result.hinglishTip || 'Watch for subtle smiles and shared glances.',
        details: `Crush Test · Chemistry: ${result.breakdown.passion}% · Communication: ${result.breakdown.communication}%`,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Crush-Certificate-${yourName}-${crushName}.png`;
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
        type: 'crush',
        names: { person1: yourName, person2: crushName },
        score: result.score,
        tagline: result.hinglishTagline || 'Secret Crush Connection',
        suggestion: result.hinglishSuggestion || result.summary,
        tip: result.hinglishTip || 'Watch for subtle smiles and shared glances.',
        details: `Crush Test · Chemistry: ${result.breakdown.passion}%`,
      });
      const file = new File([blob], `${yourName}-${crushName}-crush-card.png`, { type: 'image/png' });
      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Crush Compatibility Certificate',
          text: `Check out our crush compatibility score on CalculateLove! https://calculatelove.online/crush-calculator/`,
        });
      } else {
        const text = encodeURIComponent(`We got a ${result.score}% Crush Compatibility Score on CalculateLove! Check yours: https://calculatelove.online/crush-calculator/`);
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
    if (!yourName.trim() || !crushName.trim()) {
      setError('Please enter both your name and your crush’s name.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setYourName('');
    setCrushName('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const faqs = [
    {
      question: 'What is a crush calculator?',
      answer:
        'A crush calculator is a tool that takes two names and turns them into a percentage score, using a fixed letter-counting recipe. The same two names always give the same score, because the recipe only ever sees the letters you type. It is a game, not a measurement, and it cannot tell you how anyone actually feels. It is not a test for crush compatibility, and it was never designed to be one.',
    },
    {
      question: 'Does my crush like me quiz: what does it actually test?',
      answer:
        'A does my crush like me quiz looks at the pattern in your answers about how your crush behaves: who starts conversations, how they reply, whether they remember details, and how they act near you. Nobody’s feelings can be proven from a quiz, because the quiz only knows what you entered. A clear pattern is a reason to talk to the person, and a mixed pattern means you need more time together before deciding anything.',
    },
    {
      question: 'Do I love him quiz: can a quiz tell me if I am in love?',
      answer:
        'A do i love him quiz can point you at the question, but it cannot answer it. Love needs two threads at once, spark and roots, and a quiz can only measure the spark. Only knowing the person, over weeks and in ordinary moments, tells you whether the roots are there too.',
    },
    {
      question: 'Am I in love quiz: what is the difference between love and a crush?',
      answer:
        'An am i in love quiz separates the two by asking how well you know the person and how steady the feeling is. A crush is exciting, nervous and built on the spark. Love is warm, steady and built on knowing the real person, flaws included. Most love starts with some infatuation, so the line is blurry at first and clears up over time.',
    },
    {
      question: 'Does he love me quiz: does it work for a crush on a guy?',
      answer:
        'A does he love me quiz works the same way as any crush quiz: it asks about observable behaviour, such as initiation, memory, eye contact and follow-up questions. It works for a crush of any gender, because the signs are the same. The result is a pattern to notice, not proof of how he feels.',
    },
    {
      question: 'How many people have a crush on me quiz: can it count my admirers?',
      answer:
        'No quiz can count your admirers. Crushes are private feelings, and nobody publishes a list of them. Any number a quiz prints is invented, not counted, so treat it as entertainment and look at real behaviour instead.',
    },
    {
      question: 'Who is your crush: does the calculator need their real name?',
      answer:
        'Who is your crush is your answer to give, and the calculator works with whatever name you type, first name, full name or nickname. Different spellings give different scores, because the score comes from the letters, so use the name you actually call them by for the most meaningful result.',
    },
    {
      question: 'Is the crush calculator free?',
      answer:
        'Yes. The crush calculator on this page is free, with no sign-up and no email needed. Type two names, press calculate, and read your score and reading on the page.',
    },
    {
      question: 'Can I use the crush calculator for a celebrity crush?',
      answer:
        'Yes, and many people do. Enter your name and the celebrity’s name to see the score, and share the result with friends. The score is a game either way, and a celebrity result is no more or less meaningful than a classmate result.',
    },
    {
      question: 'What should I do if my crush does not like me back?',
      answer:
        'Accept the answer, give yourself time, and take a little space if you need it. Do not argue with a no, and do not keep testing for a different answer. Spend time with friends, fill your days with things you enjoy, and let the feeling fade on its own schedule. If it does not fade, or it starts to affect your daily life, talk to someone you trust.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Crush Calculator: Does My Crush Like Me Quiz, Signs and Test',
    url: 'https://calculatelove.online/crush-calculator/',
    description:
      'Crush calculator: test your crush with a quiz, count the signs, and find out if your crush likes you back.',
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Crush Calculator: Does My Crush Like Me Quiz, Signs and Test"
        description="Crush calculator: test your crush with a quiz, count the signs, and find out if your crush likes you back."
        canonicalPath="/crush-calculator/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Crush Calculator' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-50 text-pink-700 text-xs font-bold mb-3 border border-pink-200">
          <Sparkles className="w-3.5 h-3.5 text-pink-600" />
          <span>Free Crush Score</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Crush Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          A crush calculator takes two names and turns them into a crush score, a number that says how well you and your crush match on paper. You type your name and your crush’s name, press calculate, and the tool gives you a percentage plus a short reading. It is a game, not a measurement, and this guide explains exactly how it works, what the number means, and how to read the real signs that matter far more than any score.
        </p>
      </div>

      {/* Calculator Form / Loader / Result */}
      <div className="w-full mb-12">
        {isCalculating ? (
          <CalculationLoader
            name1={yourName}
            name2={crushName}
            type="love"
            onComplete={() => {
              const res = calculateCrushScore(yourName, crushName);
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-pink-200/90 shadow-lg p-5 sm:p-7 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400" />

            <form onSubmit={handleCalculate} className="space-y-5">
              <div className="border-b border-slate-100 pb-3 mb-2">
                <h2 className="text-base font-extrabold text-slate-900 font-display">
                  Enter Your Crush Details
                </h2>
                <p className="text-xs text-slate-500">
                  A name-based game. Type two names and get a crush score. Your crush’s name counts twice, because a crush is one-sided.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="yourNameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="yourNameInput"
                    type="text"
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                    placeholder="e.g. Maya"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 min-h-[42px]"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="crushNameInput" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Your Crush’s Name
                  </label>
                  <input
                    id="crushNameInput"
                    type="text"
                    value={crushName}
                    onChange={(e) => setCrushName(e.target.value)}
                    placeholder="e.g. Rohan"
                    maxLength={40}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-pink-500 focus:ring-2 focus:ring-pink-100 min-h-[42px]"
                    required
                  />
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed">
                Your crush’s name counts twice in the score, because a crush is one-sided by design. Swapping the two names gives a different score, because a different name gets the double weight. The tool only ever sees the letters you type.
              </p>

              {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-pink-600/20 transition-all flex items-center justify-center gap-2 min-h-[46px]"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Calculate Crush Score</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-pink-200/90 shadow-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-pink-600 uppercase tracking-wider block mb-1">
                  Crush Compatibility Result
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 font-display">
                  {yourName} &amp; {crushName}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Test Another Crush</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-50 to-rose-50 border border-pink-200 text-center space-y-2">
                <span className="text-xs font-bold text-pink-600 uppercase tracking-wider">
                  Crush Score
                </span>
                <div className="text-5xl font-extrabold text-pink-600 font-display">
                  {result.score}%
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  {result.grade}
                </p>
              </div>

              <div className="md:col-span-2 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Relationship Vibe &amp; Insight
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {result.summary}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Chemistry Spark</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.passion}%</strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-500 block text-[11px]">Emotional Ease</span>
                    <strong className="text-slate-900 font-semibold">{result.breakdown.communication}%</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold mb-0.5">Crush Tip for {yourName}:</strong>
                <span>
                  {result.hinglishTip || 'Notice subtle cues in conversation. Shared smiles and genuine curiosity are the strongest initial signs of reciprocal affection.'}
                </span>
              </div>
            </div>

            {/* Certificate Download & Social Share Actions */}
            <div className="p-4 sm:p-5 rounded-2xl bg-pink-50/60 border border-pink-200 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    Download Official Crush Certificate Card
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    High-resolution 1080×1350 card designed for WhatsApp Status, Snapchat &amp; Instagram Stories
                  </p>
                </div>
              </div>

              {notice && (
                <p className="text-xs text-pink-700 font-semibold bg-pink-100/60 p-2 rounded-xl">
                  {notice}
                </p>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  disabled={downloading}
                  className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-sm transition-all"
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

      {/* Intent block: the article's quick answer, between the tool and the guide */}
      <blockquote className="border-l-4 border-pink-500 bg-pink-50/60 rounded-r-2xl px-5 py-4 text-sm text-slate-700 leading-relaxed mb-12">
        <a href="#how-the-crush-calculator-works" className="text-pink-600 hover:underline font-semibold">
          Try the crush calculator above
        </a>
        {' '}to see your score, then use the rest of this guide to check it against what your crush actually does.
      </blockquote>

      {/* Signs Quiz: count the signs from the article's signs table */}
      <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-8 md:p-10 mb-12">
        <div className="max-w-3xl">
          <span className="text-xs font-bold text-pink-600 uppercase tracking-wider block mb-2">
            Signs Quiz
          </span>
          <h2 id="signs-quiz" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight mb-3">
            Does My Crush Like Me? The Signs Quiz
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Tick every sign you have seen repeatedly over the past few weeks, not just once. One sign is an anecdote. The pattern is the data.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            These behaviours show up just as strongly with friendly, non-romantic attraction, so no single one proves romantic interest. What matters is repeated, ongoing reciprocation of those core behaviours.
          </p>

          <div className="mt-6 space-y-2.5">
            {SIGNS.map((sign, idx) => (
              <label
                key={sign.label}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:border-pink-300 cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checkedSigns[idx]}
                  onChange={() => toggleSign(idx)}
                  className="mt-0.5 accent-pink-600 w-4 h-4 shrink-0"
                />
                <span>
                  <span className="block text-sm font-bold text-slate-900">{sign.label}</span>
                  <span className="block text-xs text-slate-600 leading-relaxed">{sign.detail}</span>
                </span>
              </label>
            ))}
          </div>

          <p className="text-sm font-semibold text-slate-900 mt-5">
            You ticked {signCount} of 6 signs.
          </p>

          {signCount > 0 && (
            <div className="mt-3 p-4 rounded-2xl bg-pink-50/60 border border-pink-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-sm font-bold text-slate-900 mb-1">{quizBand.title}</strong>
                <p className="text-sm text-slate-600 leading-relaxed">{quizBand.text}</p>
              </div>
            </div>
          )}

          {signCount === 0 && (
            <p className="text-sm text-slate-500 leading-relaxed mt-3">
              Tick the signs above to see your reading. A quiz cannot establish another person’s feelings, because it only knows what you type in. Its result describes the pattern in your answers.
            </p>
          )}

          {signCount > 0 && (
            <button
              type="button"
              onClick={clearSigns}
              className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear my ticks</span>
            </button>
          )}
        </div>
      </section>

      {/* Guide */}
      <div className="mt-12 space-y-12">
        {/* How the crush calculator works */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="how-the-crush-calculator-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How the crush calculator works
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Crush calculator tools all run on the same idea: turn two names into numbers, combine them with a fixed recipe, and print the result as a percentage. The recipe is deterministic, which means the same two names always give the same score, on any device, on any day. Nothing about the people behind the names changes the number, because the tool only ever sees the letters you type.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How to run it
            </h3>
            <ol className="list-decimal ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Type your name in the first box.</li>
              <li>Type your crush’s name in the second box.</li>
              <li>Press Calculate and read your crush score and its short reading.</li>
              <li>Keep your crush’s name in the crush box. The tool counts your crush’s name twice, because a crush is one-sided, so swapping the two names gives a different score.</li>
              <li>Share the result with a friend, or run a different pair of names to compare.</li>
            </ol>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How the score is calculated
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Most name calculators use one of two methods. Letter counting and reduction is the older method: count how often each letter appears across both names, add neighbouring numbers, and reduce the row until two digits are left. Character sum with modulo is the common method in modern web tools: turn each letter into a number, add them up, and take the remainder after dividing, which maps the total onto a 0 to 100 range.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The paper TRUE LOVE game counts the letters of TRUE and of LOVE in both names, adds each word’s counts, and sets the two totals side by side. The LOVES game counts L, O, V, E and S, then keeps adding neighbouring numbers until two are left. Every version shares two properties: it is deterministic, and it sees nothing except the spelling of two strings.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              What your crush score means
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Crush score bands and what each one reads as</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Score band</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Reading</th>
                  </tr>
                </thead>
                <tbody>
                  {SCORE_BANDS.map((row) => (
                    <tr key={row.band} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900 whitespace-nowrap">{row.band}</td>
                      <td className="px-4 py-2 text-slate-700">{row.reading}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The bands are labels for the number, not verdicts on two people. A 91% is not a promise and a 12% is not a warning. The score is a property of the spelling, not of the relationship, and the honest pages say so on the tool itself.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              One-sided by design
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              This site’s crush tool counts your crush’s name twice on purpose, because a crush is one-sided by definition. Counting the crush’s name twice gives their name double weight in the score, which matches how a crush actually feels: it is about them, not about a mutual match. One rival calculator builds its crush tool one-sided for the same reason.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              FLAMES, the other name game
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              FLAMES is the schoolyard cousin of the crush calculator, and it works on the same principle with a different ending. You cancel the letters the two names share, one for one, count what is left, and count around the word FLAMES until one letter remains. The result is one of six words: Friends, Love, Affection, Marriage, Enemies or Siblings. Try the{' '}
              <a
                href="/flames-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/flames-calculator/');
                }}
                className="text-pink-600 hover:underline font-semibold"
              >
                FLAMES calculator
              </a>
              {' '}if you want a result that can land on Enemies as easily as on Love, with every step of its working shown.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Why people try it
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              People try a crush calculator for three reasons, and none of them is science. It is a low-stakes way to say a crush’s name out loud, it gives you a screenshot to send to the group chat, and it turns a nervous feeling into a small joke you can share. That is the whole appeal, and it is enough. The number does not need to be true to be fun, as long as nobody mistakes it for proof.
            </p>
          </div>
        </section>

        {/* Is the crush calculator accurate? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="is-the-crush-calculator-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is the crush calculator accurate?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Crush calculator results are not accurate as predictions, because there is no science linking the letters in two names to how two people get on. No peer-reviewed study has found a correlation between a name-based score and relationship outcomes. What the tool does promise is repeatability: the same two names give the same number every time, and it keeps that promise, because a fixed formula on letters always returns the same answer.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Why the number still feels true
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Barnum effect is the reason a generic reading can feel personal. It is the tendency to accept vague, general descriptions as uniquely true about yourself, and it powers love calculators, horoscopes and fortune cookies alike. A reading that says you share easy conversation and hidden chemistry fits almost anyone who already likes someone, so it feels like the tool knows something.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              It does not. The calculator created the conditions for the feeling, and your own hopes did the rest.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Do not take it too seriously
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A high score can make you feel amazing, and a low score can sting, but neither number should decide what you do next. A crush calculator result is a game, not a verdict.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Real relationships are built on actual conversations, shared interests and mutual respect, not on names and numbers. Use the score as a fun icebreaker or a conversation starter with your friends, then go and actually talk to your crush. That conversation tells you more in sixty seconds than any calculator can.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Three checks for a real calculator
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Three checks separate a tool you can read from one you cannot. First, the formula is published. If a site will not say what it counts, the number means nothing you can check.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Second, the same two names give the same number twice. Type them again. A tool that changes its mind is drawing, not calculating.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Third, it says what kind of thing the result is. A letter game, a tradition and a questionnaire are three different claims, and an honest page states its own plainly.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              More than a score
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A score is a starting point, not an answer. If you want the same kind of game for a couple, the{' '}
              <a
                href="/love-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator/');
                }}
                className="text-pink-600 hover:underline font-semibold"
              >
                love calculator
              </a>
              {' '}on this site runs the same name-based method, and it is just as much a game. The rest of this guide covers what actually tells you whether a crush likes you back: the signs to count, the difference between a crush and love, how long the feeling usually lasts, and what to do next. Read the number, enjoy it, then put it aside and look at the person.
            </p>
          </div>
        </section>

        {/* Does my crush like me? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="does-my-crush-like-me" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Does my crush like me? The signs to count
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Does my crush like me is the question behind almost every crush search, and a does my crush like me quiz is one way people try to answer it. A quiz like that asks about things you can actually observe: who starts conversations, how they reply, whether they remember small details, and how they act when you are near. Your answers add up to a pattern, and the pattern is worth far more than any single moment.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              The signs that count
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A does my crush like me back quiz works the same way, and so does a does my crush have feelings for me quiz. Both ask whether the same few behaviours keep showing up. The behaviours most strongly linked to attraction, in a 2018 meta-analysis by Montoya, Kershaw and Prosser, are words exchanged, time spent talking, laughter, decreased physical distance, eye contact, nodding and smiling.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The catch is that these behaviours show up just as strongly with friendly, non-romantic attraction, so no single one proves a romantic interest. What matters is repeated, ongoing reciprocation of those core behaviours.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The six signs that count, what each one looks like, and what else it can mean</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it looks like</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What else it can mean</th>
                  </tr>
                </thead>
                <tbody>
                  {SIGNS.map((sign) => (
                    <tr key={sign.label} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">{sign.label}</td>
                      <td className="px-4 py-2 text-slate-700">{sign.detail}</td>
                      <td className="px-4 py-2 text-slate-700">{sign.alt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Count how many of these you have seen repeatedly over a few weeks, not once. One sign is an anecdote. The pattern is the data. A practical way to read the count is to treat 0 to 2 signs as probably friendliness, 3 to 5 as possible interest worth watching, and 6 or more, seen more than once, as likely interest.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              The liking gap
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Here is a fact that should raise your confidence a little. In five studies published in Psychological Science in 2018, people talked with a stranger and then guessed how much the other person liked them. Again and again they guessed too low.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Researchers call this the liking gap. If you have noticed warm signals from your crush, the chance that they are real is bigger than your doubt suggests. You are probably underestimating how much they like you, not overestimating it.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Does your crush like you quiz
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A does your crush like you quiz asks the same questions in quiz form, and the best ones are honest about their limits. A quiz cannot establish another person’s feelings, because it only knows what you type in. A crush calculator cannot answer this question either, because it only sees letters, not behaviour.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Its result describes the pattern in your answers, and a mixed pattern deserves uncertainty, not a forced yes or no. If the quiz says the signs point to mutual interest, that is a reason to talk to the person, not proof that they feel the same. If it says the signs are unclear, that is also useful, because it tells you to spend more time together before deciding anything.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How the quiz questions work
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Good crush quizzes ask about experiences you can remember, not about feelings you have to guess. They ask who starts messages, what happens after you suggest meeting up, whether they remember what you told them, and how they act when you mention someone else. They score the pattern across four kinds of outcome: possible mutual interest, friendly connection, unclear signals, and not enough interaction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of those is a percentage of attraction, and none of them replaces a conversation. The quiz is a mirror for what you have already seen, and it works best when you answer with what happened, even if it differs from what you hoped would happen.
            </p>
          </div>
        </section>

        <figure className="my-8">
          <img
            src={crushCalculatorDoesMyCrushLikeMeImage}
            alt="Watercolor classroom scene with the title 'Does My Crush Like Me?': a young woman glancing across the room at a smiling young man"
            width="1200"
            height="675"
            loading="lazy"
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            The question behind the test: a glance across the room is usually where a crush starts.
          </figcaption>
        </figure>

        {/* Am I in love or is it just a crush? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="am-i-in-love-or-is-it-a-crush" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Am I in love or is it just a crush?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              An am i in love quiz asks whether what you feel is love, a crush, or something in between, and the honest answer is that the line is blurry at first. The crush calculator cannot settle this question either, because it measures letters, not feelings. Most love starts with some infatuation. The differences show up over time, in what you know about the person, how steady the feeling is, and whether it survives seeing their flaws.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">How a crush, love and limerence compare</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Feature</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Crush</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Love</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Limerence</th>
                  </tr>
                </thead>
                <tbody>
                  {CRUSH_LOVE_LIMERENCE.map((row) => (
                    <tr key={row.feature} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">{row.feature}</td>
                      <td className="px-4 py-2 text-slate-700">{row.crush}</td>
                      <td className="px-4 py-2 text-slate-700">{row.love}</td>
                      <td className="px-4 py-2 text-slate-700">{row.limerence}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Limerence, the heavy version
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Psychologist Dorothy Tennov coined the term limerence in 1979 for an intense, involuntary infatuation with one person. Limerence is a cognitive experience, marked by persistent intrusive thoughts about the person and a longing for reciprocation.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Its five signs are: thoughts about the person that intrude and make it hard to focus, detailed fantasies about them, reading deeply into their smallest actions, a mood that depends heavily on how they respond, and putting them on a pedestal while ignoring red flags. Limerence can last 18 months to three years. It thrives on uncertainty, so a crush on someone inconsistent can outlast a crush on someone warm and steady, because the unanswered question keeps the feeling alive.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Definitions of love
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Robert Sternberg’s triangular theory of love, published in Psychological Review in 1986, describes love as three ingredients in different amounts: intimacy, passion and commitment. Intimacy is closeness, connection and warmth. Passion is the drive behind romance and physical attraction. Commitment is the decision to keep the love going.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Different mixes produce different kinds of love. Passion on its own is what Sternberg called infatuation. Intimacy and commitment without much passion look like companionate love, the kind found in many long marriages and close friendships.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Why a crush feels so intense
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A crush can take over your thoughts in a way that feels out of proportion to how well you actually know the person. That is partly because you do not know them well.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Early-stage intense romantic love activates the brain’s reward and motivation systems and releases dopamine, according to Aron and colleagues in 2005. The same chemistry makes a new crush feel like a high, and it explains why you can feel giddy, lose your appetite, and struggle to sleep. It also explains why uncertainty makes the feeling stronger: in a 2011 study by Whitchurch, Wilson and Gilbert, women were more attracted to men when they were unsure how much the men liked them, because the uncertainty kept the men in their thoughts.
            </p>
          </div>
        </section>

        {/* Do I love him? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="do-i-love-him" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Do I love him? How to tell
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A do i love him quiz asks whether your feeling has grown past a crush, and the clearest way to tell is to check two threads at once: the spark and the roots. The spark is how strong the pull is. The roots are how well you know the person and how much you care about their life apart from yours.
            </p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Love needs both. A strong spark with shallow roots is infatuation, not love, and it fades when the novelty wears off.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Questions to ask yourself
            </h3>
            <ul className="list-disc ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Do I miss them, but still feel calm and like myself around them?</li>
              <li>Do I know their flaws and odd habits, and like them just as much?</li>
              <li>Do I want good things for them, even when those things have nothing to do with me?</li>
              <li>Can I picture them in my ordinary life, on boring days and not just exciting ones?</li>
              <li>When they are going through a hard time, do I want to be there, even if it is not fun?</li>
              <li>Do I feel safe and happy when I am with them, or only excited and nervous?</li>
              <li>Am I comfortable being my true self around them, bad moods included?</li>
              <li>Do I value their happiness as much as my own?</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              If most of your answers are yes, the feeling has roots. If most are no, the spark is doing all the work, and time will tell whether roots grow. A do i have a crush quiz gives you a score for the spark alone, which is why it cannot settle the question. Only knowing the person, over weeks and in ordinary moments, can do that.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Am I in love with him, or in love with the idea?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ask what you would miss if they changed. If you would miss the excitement, the attention and the daydreams, you may be in love with the feeling. If you would miss their jokes, their kindness, the way they listen and the small things only you notice about them, you are closer to loving the person. An am i in love with him quiz can point you at the question, but it cannot answer it for you, because the answer lives in what you know about them, not in how strongly you feel.
            </p>
          </div>
        </section>

        {/* How long does a crush last? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="how-long-does-a-crush-last" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How long does a crush last?
            </h2>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Typical duration by crush type</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Crush type</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Typical duration</th>
                  </tr>
                </thead>
                <tbody>
                  {CRUSH_DURATIONS.map((row) => (
                    <tr key={row.type} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">{row.type}</td>
                      <td className="px-4 py-2 text-slate-700">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The only peer-reviewed numbers on crush duration come from a 2001 study in the Journal of Biosocial Science, which followed 283 students for two years. The students averaged 1.45 romantic episodes a year, 93 percent reported at least one, and attraction lasted around 9 weeks if never reciprocated and around 12 weeks if reciprocated. No crush calculator can predict how long a crush will last, because duration depends on contact, uncertainty and real life, not on letters. Most other figures you see online, including the common claim of four months, come from surveys and self-reports rather than controlled studies, so treat them as rough guides, not facts.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              What makes a crush last longer
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Three things stretch a crush out: uncertainty, distance and idealisation. Uncertainty keeps you guessing, which keeps the person in your thoughts.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Distance means you never see their ordinary, unimpressive moments, so the idealised picture survives. Idealisation means you fill in the gaps with your best guesses, and those guesses are always flattering. A crush fades fastest when you spend real time together, because reality replaces the fantasy with a person, and that person is either someone you genuinely like or someone you stop dreaming about.
            </p>
          </div>
        </section>

        {/* Who has a crush on me? */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="who-has-a-crush-on-me" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Who has a crush on me?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Who has a crush on me is a question with no shortcut answer, but the signs are the same ones you would look for in your own crush, seen from the other side. Who is your crush is easy to answer, because you know your own feelings. Who is crushing on you takes more care, because you have to read someone else’s behaviour without assuming what it means.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Signs someone has a crush on you
            </h3>
            <ul className="list-disc ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>They find reasons to talk to you, even when there is no practical need.</li>
              <li>They hold eye contact a beat longer than normal, then look away and come back.</li>
              <li>They remember small details about you, weeks after you mentioned them.</li>
              <li>They sit or stand near you, and their body points toward you in a group.</li>
              <li>They laugh at your jokes, even the weak ones, and make jokes back.</li>
              <li>They ask follow-up questions instead of letting the conversation end.</li>
              <li>They go out of their way to help you, with small favours and gifts.</li>
              <li>Their friends act strangely around you, or seem to know who you are already.</li>
            </ul>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How do you know if your crush likes you back, or if someone likes you?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              How do you know if your crush likes you back is the same question as how do you know if someone has a crush on you, and the answer is the same in both cases: look for a pattern, not a moment. Use three checks before you believe a sign.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              First, baseline: is this person like this with everyone? Compare how they act with you and with others. Second, cluster: do several signs happen together, such as eye contact, a smile and leaning in?
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Third, repeat: does it happen again on different days, or was it one good moment? A sign that passes all three checks is worth noticing. A sign that fails the baseline check is probably just friendliness.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How many people have a crush on me?
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              How many people have a crush on me is a question no tool can answer, because nobody counts crushes except the people who have them. A how many people have a crush on me quiz can only guess from your answers, and its result says more about how you see yourself than about who likes you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The useful version of the question is smaller: is there one person whose behaviour keeps passing the three checks? If yes, that person is worth a conversation. If no, the question is a fun one to ask your friends, not a number to chase.
            </p>
          </div>
        </section>

        {/* Secret crush detector */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="secret-crush-detector" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Secret crush detector: real or fake?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A secret crush detector promises to reveal who secretly likes you, and the honest answer is that no app can do that. What the other person feels is not stored anywhere an app can look. Only three kinds of secret crush tool exist, and only one of them can tell you anything real.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The three kinds of secret crush tool and whether each can tell you anything real</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Kind</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Where the answer comes from</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Can it tell you anything real?</th>
                  </tr>
                </thead>
                <tbody>
                  {DETECTOR_KINDS.map((row) => (
                    <tr key={row.kind} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">{row.kind}</td>
                      <td className="px-4 py-2 text-slate-700">{row.source}</td>
                      <td className="px-4 py-2 text-slate-700">{row.real}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              The secret crush detector app
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Secret Crush Detector App by Hopeitz Software has over 10,000 downloads on Google Play and a 4.34 star rating from 2,191 reviews. It works by letting you draw Oracle Angel Cards from a virtual deck, and each card reveals a trait of your supposed admirer, such as a zodiac sign, hair colour or personality. Its own disclaimer says the readings are for entertainment only and should not be used for any purpose beyond amusement.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The results are random, and the randomness becomes obvious with repeated use. It is a party game, not a detector, and the app itself says so.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              The password warning
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Some apps promise to show who secretly likes you, or who keeps looking at your profile, if you first log in with your social media account. Be careful. An app that gets your password gets access to your account: your messages, your followers, and sometimes the right to post as you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              It does not get access to anyone’s feelings. Never give an app the password of another account to find out who likes you. The only honest way an app can tell you someone likes you is when that person says so themselves, in the app, which is the whole idea behind two-way matching: you choose someone, and it only becomes a match when they choose you too.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Secret crush horoscope
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A secret crush horoscope works the same way as the detector app: it gives you a reading about your admirer based on your zodiac sign, and the reading feels personal because it is vague enough to fit anyone. There is no mechanism by which a star sign could reveal who likes you. Treat it as entertainment, enjoy the reading, and do not make decisions from it.
            </p>
          </div>
        </section>

        <figure className="my-8 mx-auto max-w-md">
          <img
            src={crushCalculatorSecretCrushDetectorImage}
            alt="Watercolor scene with the title 'Secret Crush Detector': a glowing phone with pink hearts rising from its screen beside a handwritten secret note"
            width="1120"
            height="2240"
            loading="lazy"
            className="w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-center text-xs text-slate-500">
            No app, no account. The detector runs right here in your browser.
          </figcaption>
        </figure>

        {/* Code names for crushes */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="code-names-for-crushes" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Code names for crushes
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Code names for crushes let you talk about your crush with friends without anyone else catching on. The best code name comes from a detail only you and your friends know, not from a list. Pick something from a real moment you shared, a place you see them, or a small thing they always do, and the name will be impossible for outsiders to decode.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Secret code names that work
            </h3>
            <ul className="list-disc ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>The Blue Hoodie, named after what they wore when you first noticed them.</li>
              <li>Locker 214, a number only you know the meaning of.</li>
              <li>Coffee Order, for the crush you see at the cafe.</li>
              <li>Bus Buddy, for the person you sit near on the ride.</li>
              <li>Lab Partner, the classic school-crush code name.</li>
              <li>Mr. Tuesday, for the class or club you share once a week.</li>
              <li>Number Seven, their jersey or seat number.</li>
              <li>Library Friend, for the quiet study-time crush.</li>
              <li>Headphones, for the one always listening to music.</li>
              <li>Sunflower, a code name you can say in front of anyone.</li>
            </ul>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Code names for your crush, by how much they give away
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Code names for your crush fall into three levels, and the right level depends on how much you want to admit. Safe names have full deniability: Trouble, Smiley, Sunshine, Champ, Ace. Playful names show a little hand: Partner in Crime, Captain, Sunbeam, Honey Bunny, Marshmallow.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Bold names admit the crush: Heartbreaker, Butterflies, Sweet Distraction, Favourite Human, Daily Dopamine. A codename for crush talk should match the room you are in. Use a safe name when their friends might overhear, and save the bold ones for your closest circle.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Nicknames to call your crush directly
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A nickname is different from a code name, because you say it to their face. The best nicknames for a crush are warm enough to flirt but light enough to laugh off if you are not ready to show your hand. Compliment something they chose, such as their taste in music or how they handled a tricky situation, rather than only their looks, which can feel like pressure early on. If you are not sure a nickname is kind, it is not, so keep it gentle and let them react before you use it again.
            </p>
          </div>
        </section>

        {/* Crush horoscope */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="crush-horoscope" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Crush horoscope: what your sign says
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A crush horoscope says how each zodiac sign acts when it has a crush, and the descriptions are fun because they are specific enough to recognise. Astrology has no scientific basis, so treat every horoscope reading as entertainment, not evidence. Still, the patterns people report are worth a smile, and they give you a playful way to think about how your crush behaves.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">How each zodiac sign acts when it has a crush, with dates</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">How they act when crushing</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                  </tr>
                </thead>
                <tbody>
                  {HOROSCOPE_SIGNS.map((row) => (
                    <tr key={row.sign} className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                      <td className="px-4 py-2 font-bold text-slate-900">{row.sign}</td>
                      <td className="px-4 py-2 text-slate-700">{row.act}</td>
                      <td className="px-4 py-2 text-slate-700 whitespace-nowrap">{row.dates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fire signs, like Aries and Sagittarius, will not be shy about it, and a gutsy Aries will tell you directly. Cancer, Virgo and Scorpio keep it close to the cuff, but let out telltale signs that they are very much into you.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If your crush’s sign does not match how they act, trust what they do, not what the stars say. Behaviour is evidence. A horoscope is a story.
            </p>
          </div>
        </section>

        {/* What to do if your crush likes you back */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="what-to-do-if-your-crush-likes-you-back" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What to do if your crush likes you back
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              If your crush likes you back, the next step is a conversation, not a celebration. The signs said they might feel the same, and now you get to find out for real. Keep it simple, keep it private, and give them room to answer honestly.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How to confess
            </h3>
            <ol className="list-decimal ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Spend real time together first, and look for warmth over a few weeks, not a single moment.</li>
              <li>Choose a calm, private moment, in person if you can, and never in front of a crowd.</li>
              <li>Say what you feel in one or two plain sentences, and say what you would like, such as coffee or a walk together.</li>
              <li>Ask an open question that leaves them free to answer, and give them an easy out.</li>
              <li>Thank them for answering, whatever they say, and accept it without arguing.</li>
              <li>If they say yes, suggest one specific, low-pressure plan, and let the rest grow from there.</li>
            </ol>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Approaching love
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A good confession has three parts: what you feel, a little about why, and an open question. Keep it short. You do not need a speech.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              To a friend, you can say you have started to like them as more than a friend, that the friendship matters more than anything, and that there is no pressure to answer now. Over text, keep it just as short, and give them time. Do not send ten follow-ups if they do not reply in an hour. A confession goes best when it confirms something you both already feel, not when it surprises someone who barely knows you.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              If your crush is a friend
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Friendships rarely end because someone confessed. They end because of the awkward weeks after, when both people avoid each other and let the silence do the damage. That part is in your control.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Lead with the friendship, say your feelings once and clearly, hand them an easy out, and then act completely normal afterwards. If they say no, take a little space, then come back to the friendship on its old terms. If you cannot handle a no and still be their friend, give yourself a few weeks before you decide anything, and be honest with yourself about that too. Learning how they like to be loved helps after the confession, so a{' '}
              <a
                href="/love-language-test/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-language-test/');
                }}
                className="text-pink-600 hover:underline font-semibold"
              >
                love language test
              </a>
              {' '}is a good next step once you are talking openly.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Tips to improve relationship harmony
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A yes is only the start, and the way you treat each other afterwards decides whether it lasts. Listen properly when they talk, say what you need plainly instead of expecting them to guess, and give each other space to keep your own friendships and hobbies. Small kindnesses count more than grand gestures, and a quick apology after a clumsy moment repairs more than pretending it never happened.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              A score is not an answer
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A crush calculator tells you how two names line up on paper. A conversation tells you how two people line up in real life. The score is the fun part. The conversation is the real part, and it is the only one that can change anything.
            </p>
          </div>
        </section>

        {/* How to get over a crush */}
        <section className="bg-white rounded-3xl border border-pink-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <h2 id="how-to-get-over-a-crush" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to get over a crush
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Getting over a crush starts with accepting that the feeling is real and that it will pass. A crush calculator cannot help you get over a crush, because it only scores names, and getting over someone is about what you do, not what you type.
            </p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Unrequited love is common and painful: Baumeister, Wotman and Stillwell documented heartbreak, anger, guilt, scriptlessness and humiliation in the Journal of Personality and Social Psychology in 1993. Eight out of ten people have experienced unrequited attraction at least once before turning 20, according to a survey cited by WebMD. You are not alone in this, and feeling it does not mean anything is wrong with you.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Steps to move on
            </h3>
            <ol className="list-decimal ml-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Accept how you feel, and let yourself grieve for a week or a few weeks if you need to.</li>
              <li>Humanize your crush: list what you like about them, and also the traits you do not like, to break the idealised picture.</li>
              <li>Limit contact for a while, including their social media, so the feeling gets no fresh fuel.</li>
              <li>Fill the space with your own life: hobbies, friends, family, exercise and sleep.</li>
              <li>Meet new people, through groups, classes or community meetups, without pressuring yourself to date.</li>
              <li>If the feelings cause real distress, or you cannot function at school or work, talk to a counsellor or therapist.</li>
            </ol>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Humanize them
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Humanizing a crush is the step most people skip, and it is the one that works fastest. Acknowledge the things you like about your crush, because those are real, and also acknowledge the traits you might not like. Sit with both lists and let the crush come back into a more balanced view.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The person you have been dreaming about is a real person with ordinary habits, bad days and flaws, and seeing that clearly is what lets the feeling loosen its grip. It does not make the good parts false. It makes the whole picture honest.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              When to get help
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you are finding it hard to function, such as not being able to go to school or work, or you are isolating yourself, it may be time to find a therapist. That is not a failure. It is a sensible step when a feeling has grown bigger than you can carry on your own, and a professional can help you carry it.
            </p>
          </div>
        </section>
      </div>

      {/* Related Tools & Articles */}
      <RelatedTools currentToolId="crush-calculator" onNavigate={onNavigate} />
      <RelatedArticles
        onNavigate={onNavigate}
        preferredSlugs={['what-does-love-percentage-mean', 'how-love-calculator-works', 'what-is-a-soulmate']}
      />

      {/* FAQ Section */}
      <div id="frequently-asked-questions">
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
