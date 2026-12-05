import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { calculateFriendshipScore } from '../lib/calculatorEngine';
import { generateCardImageBlob } from '../lib/cardImageGenerator';
import { CalculateLoveLogo } from '../components/CalculateLoveLogo';
import { CalculationLoader } from '../components/CalculationLoader';
import {
  Users,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  Copy,
  Check,
  Download,
  Lightbulb,
  Smile,
  Coffee,
  Heart,
} from 'lucide-react';
import bestFriendsImage from '../assets/images/best_friends_chai_1792219741237.webp';
import friendshipPercentageImage from '../assets/images/friendship-calculator-road-trip.webp';
import bestieCompatibilityImage from '../assets/images/friendship-calculator-sunset-selfie.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const FriendshipPage: React.FC<Props> = ({ onNavigate }) => {
  const [friend1, setFriend1] = useState('');
  const [friend2, setFriend2] = useState('');
  const [age1, setAge1] = useState('');
  const [age2, setAge2] = useState('');
  const [howMet, setHowMet] = useState('School / College');
  const [friendVibe, setFriendVibe] = useState('Chai Tapri & Gossip');

  const [result, setResult] = useState<ReturnType<typeof calculateFriendshipScore> | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [copiedImage, setCopiedImage] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState('');

  const websiteUrl = 'https://calculatelove.online';

  const friendVibeOptions = [
    { id: 'Chai Tapri & Gossip', label: 'Chai Tapri & Gossip ☕', desc: 'Hours of endless conversation' },
    { id: 'Gaming & Late Night Memes', label: 'Memes & Late Gaming 🎮', desc: 'Tagging each other 24/7' },
    { id: 'Spontaneous Travel & Trips', label: 'Spontaneous Road Trips 🚗', desc: 'Last-minute adventure squad' },
    { id: 'Sukoon & 3 AM Venting', label: '3 AM Sukoon & Venting 🤫', desc: 'Deep emotional mutual vault' },
  ];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!friend1.trim() || !friend2.trim()) {
      setError('Please provide names for both friends.');
      return;
    }
    setError('');
    setIsCalculating(true);
  };

  const handleReset = () => {
    setFriend1('');
    setFriend2('');
    setAge1('');
    setAge2('');
    setResult(null);
    setIsCalculating(false);
    setError('');
  };

  const getFriendshipCardOptions = () => {
    if (!result) throw new Error('No result');
    return {
      type: 'friendship' as const,
      names: result.names,
      score: result.score,
      tagline: result.hinglishTagline,
      suggestion: result.hinglishSuggestion,
      tip: result.hinglishTip,
      details: `${result.title} · ${friendVibe}`,
    };
  };

  const triggerDownload = (blob: Blob) => {
    if (!result) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Bestie-${result.names.person1}-${result.names.person2}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const tryCopyImageBlob = async (blob: Blob) => {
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
      const blob = await generateCardImageBlob(getFriendshipCardOptions());
      const file = new File([blob], `${result.names.person1}-${result.names.person2}-friendship-card.png`, {
        type: 'image/png',
      });

      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${result.names.person1} & ${result.names.person2} Friendship Score`,
          text: `Check out our bestie card! Test yours free at: ${websiteUrl}`,
        });
      } else {
        triggerDownload(blob);
        tryCopyImageBlob(blob);
        setNotice('Friendship card downloaded & copied! Paste (Ctrl+V) directly in your WhatsApp chat.');
        setTimeout(() => {
          window.location.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(`Check out our friendship card! Test free at: ${websiteUrl}`)}`;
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
      const blob = await generateCardImageBlob(getFriendshipCardOptions());
      triggerDownload(blob);
      setNotice('Bestie card downloaded successfully!');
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
      const blob = await generateCardImageBlob(getFriendshipCardOptions());
      const ok = await tryCopyImageBlob(blob);
      if (ok) {
        setCopiedImage(true);
        setNotice('Card image copied to clipboard!');
        setTimeout(() => setCopiedImage(false), 3000);
      } else {
        triggerDownload(blob);
        setNotice('Image downloaded to your device!');
      }
    } catch {
      setNotice('Could not copy image.');
    } finally {
      setDownloading(false);
    }
  };

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Friendship & Bestie Compatibility Calculator',
        'url': 'https://calculatelove.online/friendship-calculator/',
        'description': 'Friendship calculator: enter two names, get a friendship percentage, and learn what the score means.',
        'applicationCategory': 'EntertainmentApplication',
        'operatingSystem': 'All',
      },
      {
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Is the friendship calculator accurate?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. It is deterministic entertainment, not a scientific test. The same inputs always give the same score, because the rule never changes, but the letters carry no information about trust, loyalty or time together. Letters carry no information about trust or loyalty. The same letters can belong to strangers and to best friends. The score floor is 65%, so every pair lands in a friendly band. Use the number as a bit of fun, and judge the friendship by how the two people treat each other.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can I check compatibility with multiple friends?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes, as many as you like. Run the tool once per pair, and each pair gets its own percentage and Bestie card. Try your oldest friend, your newest friend and your work friend, and compare the three.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Why do two different friends give different scores?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Names are the main input, and no two names hash the same way. A different friend means different letters, which means a different hash and a different score. Even one changed letter moves the result, which is why a nickname scores differently from a full name.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What makes a high friendship score?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'On this page, it is the hash of the two names, the vibe, the ages and the meeting place. On other methods, it is balanced letter roots, shared vowels, many shared letters or similar lengths. None of those is a fact about the friendship. They are facts about spelling, and a high score celebrates the letters, not the bond.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Is my data saved?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. Your names never leave your device, and nothing is stored on a server. Close the page and the names are gone.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Can this tool tell love from friendship?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'No. A letter-based method cannot tell affection from attraction, because spelling carries no information about either. What it gives you is a percentage and a band written for friends. If you want the romantic side, use the love calculator on this site instead, which reads the same two names as a love percentage. A love and friendship calculator and a love or friendship calculator are the same idea under two names: one tool, two readings, and the letters cannot tell which one you mean.',
            },
          },
          {
            '@type': 'Question',
            'name': 'Friendship percentage kaise nikale?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Do naam likho, vibe chuno, aur Calculate dabao. Percentage turant mil jayega, aur saath mein loyalty, banter aur support ke scores bhi. Wahi naam aur details dobara likhne par wahi percentage aayega, kyunki hisaab har baar ek jaisa hota hai.',
            },
          },
          {
            '@type': 'Question',
            'name': 'How to know the friendship date in Facebook?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Facebook shows it on the person\'s profile, under the friends section, as the date you became friends. Open their profile, look for the friendship information, and you will see the date. You can also search for the friendship anniversary post that Facebook creates each year.',
            },
          },
          {
            '@type': 'Question',
            'name': 'What is a friendship compatibility test by name?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'It is a test that compares the numbers in two names, usually the Life Path, Expression and Heart\'s Desire numbers, and reports how compatible they are. The closest real version is the McGill Friendship Questionnaires, which measure six functions of friendship instead of letters. A name test is entertainment; the questionnaire is research.',
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Friendship Calculator: Free Friendship Percentage by Names"
        description="Friendship calculator: enter two names, get a friendship percentage, and learn what the score means."
        canonicalPath="/friendship-calculator/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Friendship Calculator' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
          <Users className="w-3.5 h-3.5 text-amber-600" />
          <span>Dosti & Best Friend Meter</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Friendship Calculator: Free Friendship Percentage Test by Names
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          A friendship calculator turns two names into a friendship percentage. You type your name and a friend&apos;s name, pick a vibe that fits the two of you, add the two ages and where you met, and the tool gives you one number plus a short reading of the bond. It costs nothing, needs no sign-up, and the same two names with the same details always give the same score, so you can share the result or try it again with another friend.
        </p>
      </div>

      {/* Wide Calculator Dashboard (Width-Optimized Desktop, Clean Stacked Mobile) */}
      <div className="w-full mb-8 sm:mb-10">
        {isCalculating ? (
          <CalculationLoader
            name1={friend1}
            name2={friend2}
            type="friendship"
            onComplete={() => {
              // Ages and meeting place genuinely feed the score: they are folded
              // into the vibe salt, so the hash changes when any of them changes.
              const scoreSalt = [friendVibe, howMet, age1, age2].join(' | ');
              const res = calculateFriendshipScore(friend1, friend2, { age1, age2, friendVibe: scoreSalt });
              setResult(res);
              setIsCalculating(false);
            }}
          />
        ) : !result ? (
          <div className="bg-white rounded-3xl border border-amber-200 shadow-lg p-4 sm:p-6 md:p-7 pb-5 sm:pb-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-amber-500" />

            <form onSubmit={handleCalculate} className="space-y-4 sm:space-y-5">
              {/* Row 1: Friend Names & Ages spread across width on desktop */}
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-3.5">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-900 font-display">
                      Enter Friend Names
                    </h2>
                    <p className="text-xs text-slate-500">
                      Names, vibe, ages and meeting place all feed the score
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    <span>Bestie Chemistry</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="min-w-0">
                    <label htmlFor="frName1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Name / Nickname
                    </label>
                    <input
                      id="frName1"
                      type="text"
                      value={friend1}
                      onChange={(e) => setFriend1(e.target.value)}
                      placeholder="e.g. Tanvi"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 min-h-[42px] box-border"
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="frName2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Best Friend&apos;s Name / Nickname
                    </label>
                    <input
                      id="frName2"
                      type="text"
                      value={friend2}
                      onChange={(e) => setFriend2(e.target.value)}
                      placeholder="e.g. Riya"
                      maxLength={40}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-100 min-h-[42px] box-border"
                      required
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="frAge1" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Your Age (Optional)
                    </label>
                    <input
                      id="frAge1"
                      type="number"
                      min="10"
                      max="99"
                      value={age1}
                      onChange={(e) => setAge1(e.target.value)}
                      placeholder="e.g. 21"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-amber-500 min-h-[42px] box-border"
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="frAge2" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Friend Age (Optional)
                    </label>
                    <input
                      id="frAge2"
                      type="number"
                      min="10"
                      max="99"
                      value={age2}
                      onChange={(e) => setAge2(e.target.value)}
                      placeholder="e.g. 22"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:border-amber-500 min-h-[42px] box-border"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Dynamics (Where Met & Bestie Vibe in 2 columns across width) */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-50/50 border border-amber-200/80">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Where Did You Meet? */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="frWhereMetSelect" className="block text-[11px] font-bold text-amber-950 uppercase tracking-wider">
                        Where Did You Meet?
                      </label>
                      <span className="text-[10px] text-amber-800 hidden sm:inline">Select origin</span>
                    </div>

                    {/* Mobile Dropdown (space-saving) */}
                    <div className="block sm:hidden">
                      <select
                        id="frWhereMetSelect"
                        value={howMet}
                        onChange={(e) => setHowMet(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:border-amber-500 min-h-[42px]"
                      >
                        {['School / College', 'Workplace', 'Childhood Neighbors', 'Internet / Social'].map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    {/* Desktop Pills */}
                    <div className="hidden sm:flex flex-wrap gap-1.5">
                      {['School / College', 'Workplace', 'Childhood Neighbors', 'Internet / Social'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setHowMet(m)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all min-h-[34px] ${
                            howMet === m
                              ? 'bg-amber-600 text-white font-bold shadow-xs'
                              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bestie Vibe */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="frVibeSelect" className="block text-[11px] font-bold text-amber-950 uppercase tracking-wider">
                        Bestie Vibe
                      </label>
                      <span className="text-[10px] text-amber-800 hidden sm:inline">Select dynamic</span>
                    </div>

                    {/* Mobile Dropdown (space-saving) */}
                    <div className="block sm:hidden">
                      <select
                        id="frVibeSelect"
                        value={friendVibe}
                        onChange={(e) => setFriendVibe(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-800 focus:border-amber-500 min-h-[42px]"
                      >
                        {friendVibeOptions.map((v) => (
                          <option key={v.id} value={v.id}>{v.label} - {v.desc}</option>
                        ))}
                      </select>
                    </div>

                    {/* Desktop Segmented Buttons */}
                    <div className="hidden sm:grid grid-cols-2 gap-1.5">
                      {friendVibeOptions.map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setFriendVibe(v.id)}
                          className={`p-2 rounded-xl text-left border transition-all text-xs ${
                            friendVibe === v.id
                              ? 'border-amber-500 bg-white text-amber-950 shadow-xs ring-1 ring-amber-300 font-semibold'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="font-semibold block truncate text-[11px]">{v.label}</span>
                          <span className="text-[10px] text-slate-400 block truncate">{v.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {error && <p className="text-xs text-rose-600 font-medium text-center">{error}</p>}

              {/* Row 3: Action Button AT THE END of all inputs on both mobile and desktop */}
              <div className="pt-2 flex flex-col items-center">
                <button
                  type="submit"
                  className="w-full max-w-md py-3.5 px-8 rounded-2xl bg-amber-600 hover:bg-amber-700 active:scale-[0.99] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-600/20 min-h-[48px]"
                >
                  <span>Check Friendship Compatibility</span>
                  <Users className="w-4 h-4" />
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
          <div className="relative bg-gradient-to-b from-white via-amber-50/20 to-white rounded-3xl border-2 border-amber-300 shadow-xl overflow-hidden p-5 sm:p-7 md:p-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-rose-400 to-amber-500" />

            <div className="flex items-center justify-between border-b border-amber-100 pb-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800 uppercase tracking-widest font-mono">
                <CalculateLoveLogo size={22} />
                <span>calculatelove.online</span>
              </div>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-bold px-2.5 py-0.5 rounded-full">
                Official Dosti Certificate
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column: Names, Score, Actions */}
              <div className="lg:col-span-5 space-y-5">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold mb-2 shadow-xs">
                    <span>{result.names.person1}</span>
                    <Smile className="w-3.5 h-3.5 text-amber-600" />
                    <span>{result.names.person2}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-1">
                    {result.title}
                  </h3>
                  <p className="text-xs text-amber-700 font-medium mt-0.5">
                    {result.hinglishTagline}
                  </p>
                </div>

                <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-b from-amber-50/80 to-white rounded-3xl border border-amber-200 shadow-inner">
                  <div className="relative flex items-center justify-center">
                    <svg className="w-36 h-36 sm:w-40 sm:h-40 transform -rotate-90">
                      <circle cx="80" cy="80" r="66" stroke="#fef3c7" strokeWidth="12" fill="transparent" />
                      <circle
                        cx="80"
                        cy="80"
                        r="66"
                        stroke="#d97706"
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
                      <span className="text-[10px] text-amber-700 font-bold uppercase tracking-widest mt-0.5">
                        Dosti Score
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-center text-slate-600 max-w-sm mt-3 leading-relaxed font-medium">
                    {result.desc}
                  </p>
                  <p className="text-[11px] text-center text-amber-800 max-w-sm mt-2 leading-relaxed">
                    Scores on this tool run from 65% to 98%, so read this number against that range: a 70% sits near the bottom, not in the middle.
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
                    <span>Share Bestie Card on WhatsApp</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleDownloadImage}
                      disabled={downloading}
                      className="py-2.5 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-all border border-amber-200 min-h-[40px]"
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
                    <span>Test Another Friendship</span>
                  </button>
                </div>

                {notice && (
                  <div className="p-2.5 rounded-xl bg-slate-900 text-white text-[11px] text-center animate-in fade-in leading-relaxed">
                    {notice}
                  </div>
                )}
              </div>

              {/* Right Column: Pillars, Reflections, Tip */}
              <div className="lg:col-span-7 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-white border border-amber-200/90 shadow-xs space-y-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-600 fill-amber-500 shrink-0" />
                    <span>Dosti Ka Secret & Bond Insights</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                    {result.hinglishSuggestion}
                  </p>
                  <div className="pt-2 border-t border-amber-200/60 flex items-start gap-1.5 text-[11px] text-amber-950 font-medium">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{result.hinglishTip}</span>
                  </div>
                </div>

                {/* 3 Friendship Pillars */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-amber-200/80 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Friendship Dimensions
                    </h4>
                    <span className="text-[10px] text-amber-700 font-semibold">Bond: {friendVibe}</span>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">🛡️ Unconditional Loyalty</span>
                      <span className="font-bold text-slate-900 tabular-nums">{result.breakdown.loyalty}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${result.breakdown.loyalty}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">😂 Shared Banter & Meme Frequency</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {result.breakdown.banter}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: `${result.breakdown.banter}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-600 font-medium">🤐 Secret-Keeping Reliability</span>
                      <span className="font-bold text-slate-900 tabular-nums">
                        {result.breakdown.support}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${result.breakdown.support}%` }} />
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200 text-xs text-amber-950 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                    <span>The Unwritten Bestie Pact</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    True friendship doesn&apos;t require daily phone calls. When life gets busy, genuine best friends can pick up right where they left off without awkwardness or guilt.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-amber-500 bg-amber-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Type two names into the tool above and you get a friendship percentage from 65% to 98%, with loyalty, banter and support scores beside it.{' '}
          <a href="#how-the-friendship-calculator-works" className="text-amber-700 hover:underline font-semibold">
            See how the score is worked out
          </a>
          {' '}if you want the method explained first.
        </p>
      </blockquote>

      {/* Guide Section */}
      <div className="mt-12 space-y-12 [&_p]:text-justify">
        {/* Section 1: How the Friendship Calculator Works */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>How the Score Works</span>
            </div>
            <h2 id="how-the-friendship-calculator-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How the Friendship Calculator Works
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              The tool on this page takes two names, a vibe, the two ages and the meeting place. It lowercases the names, sorts them so the order you type them in does not matter, joins them with the vibe, the ages and the meeting place, and runs a fixed hash over the whole string. That hash becomes a percentage from 65% to 98%. The same inputs always give the same score, because nothing random is involved.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Two things surprise most people: the score never drops below 65%, and the ages and the meeting place change it too. The names, the vibe, the ages and the meeting place are all hashed, so changing any one of them can change the score.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Friendship calculator methods differ from site to site. Some use only names, some add birth dates, and some use numerology, but every one of them is a fixed rule applied to letters and dates, not a reading of the real friendship. The number is repeatable, which is what makes it fun to share, and it says nothing about trust or time spent together.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Here is exactly what happens on this page when you press Calculate:
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>You type the two names, first names or nicknames, exactly as you want them scored.</li>
            <li>You pick the vibe that fits the two of you best, such as chai, travel, movies or deep talks.</li>
            <li>The tool lowercases both names and sorts them, so swapping the two names changes nothing.</li>
            <li>It hashes the sorted names together with the vibe, the ages and the meeting place into one fixed number.</li>
            <li>The result appears as a percentage from 65% to 98%, with loyalty, banter and support scores beside it.</li>
          </ol>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Other sites use different rules. The table below shows the main ones, so you can see why two sites give the same pair different scores.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Friendship calculator methods and their score ranges</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Method</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it uses</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score range</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">This page</td>
                  <td className="px-4 py-2 text-slate-700">Names plus a vibe, hashed</td>
                  <td className="px-4 py-2 text-slate-700">65% to 98%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">MiniToolLab formula</td>
                  <td className="px-4 py-2 text-slate-700">Letter values, one formula</td>
                  <td className="px-4 py-2 text-slate-700">50% to 100%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Shared-letters method</td>
                  <td className="px-4 py-2 text-slate-700">Shared letters, length balance, name signature</td>
                  <td className="px-4 py-2 text-slate-700">0% to 100%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Character-code method</td>
                  <td className="px-4 py-2 text-slate-700">Character codes of sorted letters</td>
                  <td className="px-4 py-2 text-slate-700">35% to 98%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Numerology matrix</td>
                  <td className="px-4 py-2 text-slate-700">Name core numbers, sometimes life path numbers</td>
                  <td className="px-4 py-2 text-slate-700">4% to 99%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Some sites call the same tool a friendship meter, which is the same idea under a shorter name.
          </p>

          <div className="max-w-3xl space-y-4">
            <h3 id="calculation-methodology" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Calculation Methodology
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The methodology is the same on every name tool: turn the input into numbers, combine them with a fixed rule, and map the result into a percentage range. The rule never changes, so the output is repeatable, and the range is set by the formula, not by the friendship. That is why a 65% floor on this page and a 50% floor on the MiniToolLab formula give the same pair different numbers.
            </p>
            <h3 id="what-the-score-is-made-of" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              What the score is made of
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The result is not one number alone. It breaks into three parts: loyalty, banter and support. Each part is its own hash-derived score, and each one reads as a small comment on the pair.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Loyalty covers keeping secrets and showing up. Banter covers shared jokes and easy conversation. Support covers being there when things go wrong.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrogyani, the top-ranked result in India, describes its method differently. It uses vowel-consonant balance and letter-number harmony, plus elemental balance across fire, earth, air and water. Its sample pair, Kabir and Aditya, scores 88%, described as strong loyalty and shared humour. The method is different, the idea is the same: letters in, one number out.
            </p>
          </div>
        </section>

        {/* Section 2: How to Use the Friendship Calculator */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Under a Minute</span>
            </div>
            <h2 id="how-to-use-the-friendship-calculator" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to Use the Friendship Calculator
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Using this free online tool takes under a minute. The steps below are all there is to it.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Type your name in the first field and your friend&apos;s name in the second.</li>
            <li>Pick the vibe that fits the two of you best.</li>
            <li>Add the two ages if you want to, and pick where you met. Both go into the score, so either one can move the result.</li>
            <li>Press Calculate and read the percentage, the band name, and the loyalty, banter and support scores.</li>
            <li>Share the Bestie card on WhatsApp, or run it again with another friend.</li>
          </ol>

          <div className="rounded-2xl overflow-hidden border border-amber-200">
            <img
              src={friendshipPercentageImage}
              alt="Two best friends laughing on a golden-hour road trip, with the title Friendship Percentage"
              width={1200}
              height={675}
              className="w-full h-auto object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A warning about other tools: the third-ranked result in the India search, Calculatorwall, is now a parked domain with no content at all. If an old article links to it, the link leads nowhere.
          </p>

          <div className="max-w-3xl space-y-4">
            <h3 id="inputs-explained" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Inputs Explained
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The page asks for two names, a vibe, two ages and a meeting place. The hash uses all of them: the names, the vibe, the two ages and the meeting place. Change any one of them and the score can move, and the lowest result the tool can give is 65%.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Here is how to find friendship percentage on this page in the most useful way: use the names you actually call each other by. Nicknames work just as well as full names, since that is how close friends address each other, but a nickname and a full name give different scores, so pick one form and stick to it for both people.
            </p>
            <h3 id="when-the-calculator-is-useful" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              When the calculator is useful
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The calculator is useful when you want a quick, shareable bit of fun: on Friendship Day, in a group chat, while planning a trip, or when you are pairing people for a team game. It is not useful as a verdict on a real friendship. No letter rule can tell you whether someone keeps your secrets or picks up the phone at 2 a.m., and this tool does not pretend to.
            </p>
          </div>
        </section>

        {/* Section 3: Friendship Calculator by Names */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Work It Out on Paper</span>
            </div>
            <h2 id="friendship-calculator-by-names" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Calculator by Names
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A friendship calculator by names reads only the letters in two names. That is the whole input, and it is why the same two names always give the same answer. Here is how to calculate friendship percentage from two names, using the most transparent method published, so you can work it out on paper and check it.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              MiniToolLab publishes its formula in full. Each letter becomes its alphabet position, A is 1 and Z is 26, and the two names are added into one total.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Then the score is 50 plus the remainder of the total times 37 divided by 51. The remainder can only run from 0 to 50, so the score always lands between 50% and 100%. The tool calls 85% and above best-friend level and 70% and above a strong friendship.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Work through it with Aman and Riya:
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Aman is A (1) plus m (13) plus a (1) plus n (14), which is 29.</li>
            <li>Riya is R (18) plus i (9) plus y (25) plus a (1), which is 53.</li>
            <li>The total is 29 plus 53, which is 82.</li>
            <li>Multiply 82 by 37 to get 3034, then divide by 51 and keep the remainder, which is 25.</li>
            <li>Add 50 to 25. Aman and Riya score 75%.</li>
          </ol>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A second published method scores friendship as 40% shared letters, plus 20% length balance, plus 40% of a name signature number. Bilal and Hassan work out at 63% on it. Their only shared letter is a, so shared letters come to 18%.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Their lengths are 5 and 6, so length balance is 83%. The name signature is 98. Put together, 0.4 times 18 plus 0.2 times 83 plus 0.4 times 98 equals 63.0, labelled Good friends.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A third method adds up character codes instead of alphabet positions. Anna and Riya work out at 54% on it. The sorted letters add to 851, the remainder after dividing by 64 is 19, and 19 plus 35 gives 54. The floor of 35 means no pair ever scores below 35% on that method, just as no pair ever scores below 50% on the MiniToolLab formula or below 65% on this page.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Three published friendship formulas with worked examples</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Method</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Formula</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Example pair</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">MiniToolLab</td>
                  <td className="px-4 py-2 text-slate-700">50 + ((total × 37) mod 51)</td>
                  <td className="px-4 py-2 text-slate-700">Aman and Riya</td>
                  <td className="px-4 py-2 text-slate-700">75%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Shared letters</td>
                  <td className="px-4 py-2 text-slate-700">40% shared + 20% length + 40% signature</td>
                  <td className="px-4 py-2 text-slate-700">Bilal and Hassan</td>
                  <td className="px-4 py-2 text-slate-700">63%</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Character code</td>
                  <td className="px-4 py-2 text-slate-700">35 + (total mod 64)</td>
                  <td className="px-4 py-2 text-slate-700">Anna and Riya</td>
                  <td className="px-4 py-2 text-slate-700">54%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Here is how to take out friendship percentage on paper: pick one of these formulas and follow it exactly. The common mistakes are easy to make: mixing a nickname for one person with a full name for the other, skipping a repeated letter, or forgetting that capitals and small letters count the same. Any of those changes the total and therefore the score.
          </p>

          <div className="max-w-3xl space-y-4">
            <h3 id="friendship-percentage-by-names" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Friendship percentage by names
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              A friendship percentage by names is a number about spelling, not about people. Names that share letters score higher, because shared letters are the whole mechanism. Similar lengths help, since a three-letter name against a nine-letter name has fewer chances to match. A shared surname lifts a pair by a lot, so two friends from the same family will score higher for that reason alone, not because their bond is stronger.
            </p>
          </div>
        </section>

        {/* Section 4: Friendship Calculator by Date of Birth */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Zodiac & Numerology</span>
            </div>
            <h2 id="friendship-calculator-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Calculator by Date of Birth
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A friendship calculator by date of birth reads birth dates instead of names. There are two common versions of it: zodiac synastry, which compares sun signs, and numerology, which compares life path numbers. Both start from the same two dates, and both are older ideas than the name calculators.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Synastry is the practice of comparing one person&apos;s birth chart with another person&apos;s chart to read the dynamics between them. The simplest version uses only the sun signs. Signs of the same element sit four signs apart, which astrologers call a trine, and those are the most compatible pairs. Fire pairs well with air, and earth pairs well with water, while fire and water clash.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">How zodiac element pairs read in friendship</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Element pair</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">How it reads</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Example</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with fire</td>
                  <td className="px-4 py-2 text-slate-700">High energy, shared appetite for adventure</td>
                  <td className="px-4 py-2 text-slate-700">Aries with Leo</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with air</td>
                  <td className="px-4 py-2 text-slate-700">Air feeds fire with ideas and direction</td>
                  <td className="px-4 py-2 text-slate-700">Aries with Gemini</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with earth</td>
                  <td className="px-4 py-2 text-slate-700">Earth slows fire down, friction is common</td>
                  <td className="px-4 py-2 text-slate-700">Aries with Taurus</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Fire with water</td>
                  <td className="px-4 py-2 text-slate-700">Water damps fire down, the hardest pairing</td>
                  <td className="px-4 py-2 text-slate-700">Aries with Cancer</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Earth with earth</td>
                  <td className="px-4 py-2 text-slate-700">Steady, loyal, practical together</td>
                  <td className="px-4 py-2 text-slate-700">Taurus with Virgo</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Earth with water</td>
                  <td className="px-4 py-2 text-slate-700">Water softens earth, loyal and caring</td>
                  <td className="px-4 py-2 text-slate-700">Taurus with Cancer</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Air with air</td>
                  <td className="px-4 py-2 text-slate-700">Talk, ideas and variety, rarely boring</td>
                  <td className="px-4 py-2 text-slate-700">Gemini with Libra</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Water with water</td>
                  <td className="px-4 py-2 text-slate-700">Deep feeling, emotional support</td>
                  <td className="px-4 py-2 text-slate-700">Cancer with Scorpio</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            One published zodiac scoring table puts the water signs together highest, with Cancer and Scorpio and Cancer and Pisces at 91 out of 100. The same table puts Cancer with Sagittarius and Leo with Pisces lowest, at 39. Every trine in that table scores 89 or more, which is the same pattern the element table above shows.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A friendship compatibility birthday check needs only the two birth dates. The month and day give each person&apos;s sun sign, and the signs give the pairing. A full synastry reading needs birth times and places too, because the Moon and the rising sign change the picture, and a free friendship synastry report usually asks for those. The natal chart is the full birth chart, and without it the reading stays at the sun-sign level.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            If you want the love side of two birth dates rather than the friendship side, try the{' '}
            <a
              href="/love-calculator-by-date-of-birth/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/love-calculator-by-date-of-birth/');
              }}
              className="text-amber-700 hover:underline font-semibold"
            >
              date of birth calculator
            </a>
            {' '}on this site. It reads the same two dates and gives a love percentage instead.
          </p>
        </section>

        {/* Section 5: Friendship Percentage: What the Number Means */}
        <section className="bg-gradient-to-br from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-amber-300 font-semibold block mb-2">
              Read It Against the Range
            </span>
            <h2 id="friendship-percentage" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              Friendship Percentage: What the Number Means
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              A friendship percentage is a number a fixed rule produces from names or dates. It is not a measurement of the friendship itself. Two people with a long, trusted friendship can score 68%, and two people who met last week can score 94%, because the letters do not know the history. Read the number as a game result, then judge the friendship by how the two people actually treat each other.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
              On this page the bands are fixed. The table below shows what each band is called and what it means.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-white/15 rounded-2xl overflow-hidden">
              <caption className="sr-only">Score bands on this friendship calculator</caption>
              <thead>
                <tr className="bg-white/10 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Band</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it means</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10 bg-white/5">
                  <td className="px-4 py-2 font-semibold text-white">88% to 98%</td>
                  <td className="px-4 py-2 font-semibold text-amber-300">Unbreakable Besties (Jai-Veeru Jodi)</td>
                  <td className="px-4 py-2 text-slate-200">Effortless banter, fierce loyalty, the top band on this tool</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-semibold text-white">75% to 87%</td>
                  <td className="px-4 py-2 font-semibold text-amber-300">Dynamic Duo and Crime Partners</td>
                  <td className="px-4 py-2 text-slate-200">Spontaneous plans, deep late-night chats, steady support</td>
                </tr>
                <tr className="border-t border-white/10 bg-white/5">
                  <td className="px-4 py-2 font-semibold text-white">65% to 74%</td>
                  <td className="px-4 py-2 font-semibold text-amber-300">Steadfast Companions</td>
                  <td className="px-4 py-2 text-slate-200">Different energies, grounded and supportive, low maintenance</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15">
            <img
              src={bestieCompatibilityImage}
              alt="Two best friends taking a laughing selfie together at sunset in a park, with the title Bestie Compatibility"
              width={800}
              height={1000}
              className="w-full h-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="result-interpretation-scope" className="text-lg sm:text-xl font-extrabold text-white font-display">
              Result Interpretation &amp; Scope
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The floor matters more than the label. Because this tool never goes below 65%, a 70% is near the bottom of its range. On a method that runs from 0% to 100%, a 70% would be a strong result. On this page it is a modest one.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Always read a percentage against the range of the tool that produced it. The scope is entertainment, so treat the band as a label for the number, not as a verdict on the friendship.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Why do two different friends give different scores? Each name has a unique letter signature, so each pair hashes to a different number. Change one letter and the score moves. That is also why a nickname and a full name give different results for the same person: the letters are different, so the hash is different.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              What makes a high friendship score? On this page, it is the hash of the two names, the vibe, the ages and the meeting place, and nothing else. On Astrogyani&apos;s method, it is balanced letter roots and shared vowel-consonant resonance. On the shared-letters method, it is many shared letters and similar lengths.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              None of those is a fact about the friendship. They are facts about spelling.
            </p>
          </div>
        </section>

        {/* Section 6: Friendship Compatibility: Names, Numerology and Zodiac */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Users className="w-3.5 h-3.5 text-amber-600" />
              <span>Numbers Behind the Names</span>
            </div>
            <h2 id="friendship-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Compatibility: Names, Numerology and Zodiac
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Friendship compatibility by name compares the numbers hidden in two names. Numerology gives every letter a value from 1 to 9 in the Pythagorean chart, then reduces each name to one or more core numbers. Two people are called compatible when those numbers match or sit in friendly groups.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              The friendship number in numerology that matters most is the Life Path Number, which comes from the birth date. Add all the digits of the birth date until one digit is left, keeping master numbers 11, 22 and 33 as they are.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              For 12 April 1990, the month is 4, the day is 1 plus 2, which is 3, and the year is 1 plus 9 plus 9 plus 0, which is 19, then 1 plus 9, which is 10, then 1 plus 0, which is 1. Add 4 plus 3 plus 1 to get 8. The Life Path Number is 8.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              The Expression Number, also called the Destiny Number, comes from the full birth name instead. Each letter takes its Pythagorean value, A is 1 and Z is 26 in the full alphabet, and the values are added and reduced the same way.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              For SARAH MILLER, SARAH adds to 20, which reduces to 2, and MILLER adds to 33, which is a master number. Add 2 and 33 to get 35, which reduces to 8. The Expression Number is 8.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Friendship compatibility in numerology compares three name core numbers: the Heart&apos;s Desire, the Destiny and the Personality. Identical or highly compatible numbers at two or all three positions point to a high friendship compatibility. The birth-date core numbers matter less than the name numbers, because names are treated as the enduring part of a person.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Friendly-number tables differ by school, so two numerology sites can call the same pair friendly and neutral. The table below is one widely used scheme, not the only one. Use it as a guide, not a rule.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Friendly numbers in one widely used numerology scheme</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Your number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Friendly with</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">1</td>
                  <td className="px-4 py-2 text-slate-700">1, 2, 3, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">2</td>
                  <td className="px-4 py-2 text-slate-700">1, 2, 3, 4, 6, 8, 9</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">3</td>
                  <td className="px-4 py-2 text-slate-700">1, 2, 3, 5, 6, 9</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">4</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 6, 7, 8</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">5</td>
                  <td className="px-4 py-2 text-slate-700">1, 3, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">6</td>
                  <td className="px-4 py-2 text-slate-700">2, 3, 4, 6, 8, 9</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">7</td>
                  <td className="px-4 py-2 text-slate-700">1, 4, 5, 7</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">8</td>
                  <td className="px-4 py-2 text-slate-700">2, 4, 6, 8</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">9</td>
                  <td className="px-4 py-2 text-slate-700">2, 3, 6, 9</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Harmony has three levels in this scheme. The same number is Perfect, at 1.0. Numbers in each other&apos;s friendly group are Friendly, at 0.8. Anything else is Neutral, at 0.5.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            One weighted approach scores Life Path at 40%, Expression at 30% and Soul Urge at 30%, so the total runs from 0.5 to 1.0.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Complementary personalities can work well in friendship. In numerology traditions, contrasting numbers like analytical 7 and expressive 3 create dynamic friendships where each friend covers the other&apos;s blind spots. The classical references behind this are the Pythagorean and Chaldean letter-number systems, which assign each letter a number and read character from the total.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            In numerology, number 6 is the caring number. A Life Path 6 gives well and is poor at receiving, so long-term imbalance can build quiet resentment. One Life Path ranking calls 2 with 6 the warmest friendship combination and 7 with 9 the deepest, because 7 brings analysis and 9 brings a sense of meaning. A friendship name compatibility check that only looks at one number misses this, which is why the three core numbers are compared together.
          </p>
        </section>

        {/* Section 7: Friendship Prediction and Kundali Matching for Friendship */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Graha Maitri</span>
            </div>
            <h2 id="friendship-prediction" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Prediction and Kundali Matching for Friendship
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A friendship prediction claims to say how well two people will get along in future, usually from their birth charts. No chart can do that reliably, but the Indian tradition has a formal version of the question, and it is worth understanding because many readers in India search for it.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Kundali matching for friendship is the Graha Maitri koota, one of the eight kootas in the Ashta Koota or guna milan system. It is worth 5 of the 36 points and asks whether the ruling planets of the two Moon signs are friends. The Moon stands for the mind in this system, for moods, reactions and what soothes a person, so Graha Maitri is a question about whether two minds can sit at the same table.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Graha Maitri points by planetary friendship</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Planetary friendship</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points out of 5</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Reading</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Both are friends</td>
                  <td className="px-4 py-2 text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Excellent emotional and intellectual bond</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">One is a friend, the other is neutral</td>
                  <td className="px-4 py-2 text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Fair understanding with small adjustments</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Both are neutral</td>
                  <td className="px-4 py-2 text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Average compatibility</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">One is a friend, the other is an enemy</td>
                  <td className="px-4 py-2 text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Challenges in creating a mental bond</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">One is neutral, the other is an enemy</td>
                  <td className="px-4 py-2 text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Lack of empathy or mental disconnect</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Both are enemies</td>
                  <td className="px-4 py-2 text-slate-700">0</td>
                  <td className="px-4 py-2 text-slate-700">High probability of mental conflict and ego clashes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The full guna milan total runs to 36 points. Below 18 is low, 18 to 24 is average, 25 to 32 is a good match, and above 32 is a very good match. Graha Maitri is only 5 of those points, so a low score there does not decide the whole match, and a high score there does not guarantee it either.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Planetary friendship is not always mutual, and that detail carries a real insight. The Moon calls Mercury a friend, while Mercury calls the Moon an enemy.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The Sun gets on with the Moon, Mars and Jupiter, and clashes with Venus and Saturn. Saturn favours Mercury and Venus, and opposes the Sun, Moon and Mars. A one-sided friendship in the chart reads like a one-sided friendship in life: one person feels fully open and assumes the other is too, while the other holds back.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A friendship matching calculator that uses kundali matching should show the planet table it uses, because exact tables vary slightly between traditions and software, and two apps can show different totals for the same pair.{' '}
            <a
              href="/kundali-matching/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/kundali-matching/');
              }}
              className="text-amber-700 hover:underline font-semibold"
            >
              Kundali matching
            </a>
            {' '}on this site compares all eight kootas and gives the full 36-point score, so you can see where the Graha Maitri points sit inside the total.
          </p>

          <div className="max-w-3xl space-y-4">
            <h3 id="explore-related-astrology-tools" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Explore Related Astrology Tools
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              If the planet table interests you, the same ideas appear in the other tools on this site. The birth chart calculator reads a full natal chart, the numerology calculator reads name and birth-date numbers, and the love calculator reads the same two names as a romantic score. Each tool uses a different tradition, and none of them is a scientific test.
            </p>
          </div>
        </section>

        {/* Section 8: Friendship Calculator App, Game and Quiz */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>App, Game or Quiz</span>
            </div>
            <h2 id="friendship-calculator-app-game-quiz" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Calculator App, Game and Quiz
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A friendship calculator app, a friendship calculator game and a friendship calculator quiz are three different things, and people search for all three. An app is a tool you install on your phone.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              A game is a friendship percentage game you play with friends, often with cards or questions. A quiz is a set of questions about a friend that tests how well you know them. This page is the tool version: two names in, one percentage out, no install needed.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Before you install any friendship calculator app, check a few things on its store page:
            </p>
          </div>

          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Read the publisher description and the program details, so you know what the app actually does.</li>
            <li>Check the version history to see whether it is still maintained.</li>
            <li>Look at the pricing, since many of these apps are free with ads and some charge.</li>
            <li>Check the system requirements and the store category, so it fits your phone.</li>
          </ul>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The Soft112 listing for Friendship Test Calculator version 1.0.1 was posted on 2015-01-05, which makes that listing more than a decade old. An app that old may still work, but it is unlikely to be updated, and its score method is not published on that page. Oflox also publishes a friendship calculator script for Blogger blogs, for people who want the tool on their own site rather than as an app.
          </p>

          <div className="max-w-3xl space-y-4">
            <h3 id="download-information" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Download information
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The download page lists version 1.0.1, posted on 2015-01-05, as a free download. The page does not publish the scoring method, and the listing is more than a decade old, so treat it as a snapshot of an old tool rather than a maintained app.
            </p>
            <h3 id="soa-technology-apps" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              SOA Technology Apps
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Friendship Test Calculator on Soft112 is listed under the publisher SOA Technology. The download page groups the publisher&apos;s other apps in the same place, which is how the site organises its catalogue.
            </p>
            <h3 id="related-apps" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Related apps
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Soft112 page also shows related apps from the same publisher, so you can compare a few small friendship and calculator tools before you download one. The related-apps list is a quick way to find a similar tool if the one you wanted does not run on your device.
            </p>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Pokemon uses friendship as a game mechanic, and that is a separate meaning of the words. In Pokemon GO there are six friendship levels, earned by interacting with one friend over time, and each level unlocks trading perks.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Pokemon GO friendship levels and what they unlock</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Level</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points needed</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it unlocks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Friend</td>
                  <td className="px-4 py-2 text-slate-700">0</td>
                  <td className="px-4 py-2 text-slate-700">Trade Pokemon already in your Pokedex</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Good Friend</td>
                  <td className="px-4 py-2 text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Special Trades</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Great Friend</td>
                  <td className="px-4 py-2 text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Small Stardust reduction, 1 extra Premier Ball in raids, small attack boost</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Ultra Friend</td>
                  <td className="px-4 py-2 text-slate-700">30</td>
                  <td className="px-4 py-2 text-slate-700">Medium Stardust reduction, 2 extra Premier Balls, medium attack boost, sharing EX Raid Invites</td>
                </tr>
                <tr className="border-t border-slate-100 bg-white">
                  <td className="px-4 py-2 font-semibold text-slate-900">Best Friend</td>
                  <td className="px-4 py-2 text-slate-700">90</td>
                  <td className="px-4 py-2 text-slate-700">Large Stardust reduction, 4 extra Premier Balls, large attack boost, a chance of Lucky Friends</td>
                </tr>
                <tr className="border-t border-slate-100 bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Forever Friend</td>
                  <td className="px-4 py-2 text-slate-700">180</td>
                  <td className="px-4 py-2 text-slate-700">Keeps the Best Friend perks, adds a further attack boost and Remote Trades</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            Each friend can earn at most one point per day, so a day with five different interactions still counts once for that friend. In the core Pokemon games, friendship runs from 0 to 255 instead. A caught Pokemon normally starts at 70, a hatched one at 120, and a Pokemon that evolves through friendship needs 220 or more. In Diamond, Pearl and Platinum, the Pokech has a Friendship Checker app that shows the level as hearts.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            A friendship percentage app and a friendship percentage game are easy to confuse with the tool on this page, because they use the same words, and some apps are sold as a real love friendship app that mixes love and friendship scores in one tool. The difference is what you get: an app gives you a number from names, a game gives you an activity to do together, and a quiz gives you questions to answer. If you want the number, use the tool above. If you want the activity, pick the game.
          </p>
        </section>

        {/* Section 9: Is the Friendship Score Accurate? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>The Honest Answer</span>
            </div>
            <h2 id="is-the-friendship-score-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is the Friendship Score Accurate?
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A friendship calculator is not a scientific test. It turns letters into a number, and letters carry no information about trust, time together, or how someone shows up when things get hard. The score is deterministic, which means the same inputs always give the same output, but deterministic is not the same as accurate. A broken clock is deterministic too.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              The honest answer to the accuracy question is no, and every serious competitor says the same. Astrogyani calls its result deterministic entertainment based on name numerology, not scientific psychology. The tool on this page is entertainment as well. It is a prompt for a joke, a compliment or a conversation, not a verdict on a real friendship.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="how-researchers-actually-measure-friendship" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How researchers actually measure friendship
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              The real way researchers measure friendship quality is a questionnaire, not a calculator. The McGill Friendship Questionnaires, by Mendelson and Aboud in 1999, measure it with two tools. The Respondent&apos;s Affection questionnaire taps feelings for a friend and satisfaction with the friendship. The Friend&apos;s Functions questionnaire has 30 items and rates how far a friend fulfils six functions, each on a 9-point scale from never (0) to always (8).
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The six functions are:
            </p>
          </div>

          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Stimulating companionship: shared activities, fun and engaging time together.</li>
            <li>Help: practical aid and support when it is needed.</li>
            <li>Intimacy: sharing thoughts and feelings openly.</li>
            <li>Reliable alliance: loyalty that holds even when the friendship is tested.</li>
            <li>Self-validation: reassurance, encouragement and support for how you see yourself.</li>
            <li>Emotional security: comfort and confidence in new or threatening situations.</li>
          </ul>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The questionnaires were validated on 227 junior-college students aged 16 to 21 and published in the Canadian Journal of Behavioural Science, volume 31, issue 2, pages 130 to 132. Women reported higher positive feelings for their friend than men did. The subscales distinguished best friends from casual friends and did not vary with social desirability, which is why researchers still use them.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            To measure friendship properly, ask how the friend scores on those six functions, not what a name hash says. That is how to measure friendship in a way that means something: rate each function honestly, look at the lowest one, and talk about it. A low score on reliable alliance, for example, tells you more than any percentage.
          </p>
        </section>

        {/* Section 10: What Makes a Friendship Strong */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Coffee className="w-3.5 h-3.5 text-amber-600" />
              <span>What Research Shows</span>
            </div>
            <h2 id="what-makes-a-friendship-strong" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What Makes a Friendship Strong
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              A true friendship calculator does not exist, because no formula can weigh trust, time and care. What research does show is which qualities the strongest friendships share, and those are worth more than any percentage.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Psychologists who study friendship point to the same short list.
            </p>
          </div>

          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>A true friend is trustworthy and keeps confidences.</li>
            <li>A true friend is consistent, showing up in hard times as well as easy ones.</li>
            <li>A true friend is honest without judgement, tells you the truth kindly, and celebrates your wins without envy.</li>
            <li>A true friend respects your boundaries, stays curious about your life, and works through conflict instead of letting resentment end the bond.</li>
          </ul>

          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The balance of give and take matters most: both people feel equally valued, rather than one doing all the emotional work.
          </p>

          <div className="rounded-2xl overflow-hidden border border-amber-200">
            <img
              src={bestFriendsImage}
              alt="Two best friends laughing joyfully over tea at an outdoor cafe showcasing authentic friendship chemistry"
              className="w-full h-full object-cover opacity-90 transition-transform duration-500 hover:scale-105"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="beyond-the-score" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              Beyond the Score
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Time is the other ingredient, and researchers have put numbers on it. Jeffrey Hall at the University of Kansas found that people needed roughly 50 hours together to move from acquaintance to friend, 90 hours to become a real friend, and about 200 hours to become a close or best friend. Shared everyday time counted: eating, drinking, playing and hanging out because you want to be there. Forced time together at work or study did not build friendship at all.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Robin Dunbar at Oxford identified seven pillars of friendship: the same language or dialect, growing up in the same location, the same educational and career experiences, the same hobbies and interests, the same world view, the same sense of humour, and the same music taste. People share one or two pillars with their roughly 150 loose friends and six or seven with their five or so closest allies.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The health research is the strongest reason to take friendship seriously. Holt-Lunstad and colleagues pooled 148 studies covering 308,849 people over an average of 7.5 years and found that stronger social relationships went with about 50% higher odds of survival, an effect comparable to quitting smoking and larger than obesity or physical inactivity. A later pooling of 70 studies covering more than 3.4 million people linked social isolation to a 29% higher likelihood of dying, loneliness to 26% higher, and living alone to 32% higher. The Australian Longitudinal Study of Aging, which followed 1,477 people over 70 for a decade, found that friendships increased life expectancy to a far greater extent than frequent contact with children and other relatives.
            </p>
          </div>
        </section>

        {/* Section 11: Friendship Day */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Heart className="w-3.5 h-3.5 text-amber-600" />
              <span>30 July &amp; the First Sunday of August</span>
            </div>
            <h2 id="friendship-day" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Friendship Day
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              The International Day of Friendship is 30 July. The idea was proposed on 20 July 1958 by Dr. Ramon Artemio Bracho at a dinner with friends in Puerto Pinasco, Paraguay, where he founded the World Friendship Crusade. The group lobbied the United Nations for years, and on 27 April 2011 the General Assembly proclaimed 30 July the International Day of Friendship in resolution 65/275. In 1998 the United Nations had already named Winnie the Pooh the world&apos;s Ambassador of Friendship.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              India celebrates Friendship Day on the first Sunday of August, not on the UN date of 30 July. The United States Congress designated the first Sunday of August as National Friendship Day in 1935, and the idea of a friendship day itself goes back further, to Joyce Hall, the founder of Hallmark Cards, who first proposed it in 1930.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              The Calculus of Friendship is a book, not a calculator. Steven Strogatz published it with Princeton University Press in 2009, and it tells the story of a 30-year correspondence between the author and his high school calculus teacher, Don Joffray, conducted almost entirely through letters about maths. The title shares words with this page&apos;s keyword, but the book measures nothing. It is a memoir about a friendship built on shared curiosity.
            </p>
            <p className="text-sm text-slate-600 mt-3 leading-relaxed">
              Friendship Day is the best day to use this tool, because the point of the day is the bond, not the number. Run the score, share the Bestie card, and then do the thing the score cannot measure: call the friend, meet them, and spend time together.
            </p>
          </div>
        </section>

        {/* Section 12: Frequently Asked Questions */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Questions, Answered</span>
            </div>
            <h2 id="frequently-asked-questions" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl space-y-6">
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Is the friendship calculator accurate?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No. It is deterministic entertainment, not a scientific test. The same inputs always give the same score, because the rule never changes, but the letters carry no information about trust, loyalty or time together.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Three facts show why it cannot be accurate:
              </p>
              <ul className="list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
                <li>Letters carry no information about trust or loyalty.</li>
                <li>The same letters can belong to strangers and to best friends.</li>
                <li>The score floor is 65%, so every pair lands in a friendly band.</li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                Use the number as a bit of fun, and judge the friendship by how the two people treat each other.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Can I check compatibility with multiple friends?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yes, as many as you like. Run the tool once per pair, and each pair gets its own percentage and Bestie card. Try your oldest friend, your newest friend and your work friend, and compare the three.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Why do two different friends give different scores?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Names are the main input, and no two names hash the same way. A different friend means different letters, which means a different hash and a different score. Even one changed letter moves the result, which is why a nickname scores differently from a full name.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                What makes a high friendship score?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                On this page, it is the hash of the two names, the vibe, the ages and the meeting place. On other methods, it is balanced letter roots, shared vowels, many shared letters or similar lengths. None of those is a fact about the friendship. They are facts about spelling, and a high score celebrates the letters, not the bond.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Is my data saved?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No. Your names never leave your device, and nothing is stored on a server. Close the page and the names are gone.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Can this tool tell love from friendship?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No. A letter-based method cannot tell affection from attraction, because spelling carries no information about either.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                What it gives you is a percentage and a band written for friends. If you want the romantic side, use the{' '}
                <a
                  href="/love-calculator/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator/');
                  }}
                  className="text-amber-700 hover:underline font-semibold"
                >
                  love calculator
                </a>
                {' '}instead, which reads the same two names as a love percentage. A love and friendship calculator and a love or friendship calculator are the same idea under two names: one tool, two readings, and the letters cannot tell which one you mean.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                Friendship percentage kaise nikale?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Do naam likho, vibe chuno, aur Calculate dabao. Percentage turant mil jayega, aur saath mein loyalty, banter aur support ke scores bhi. Wahi naam aur details dobara likhne par wahi percentage aayega, kyunki hisaab har baar ek jaisa hota hai.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                How to know the friendship date in Facebook?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Facebook shows it on the person&apos;s profile, under the friends section, as the date you became friends. Open their profile, look for the friendship information, and you will see the date. You can also search for the friendship anniversary post that Facebook creates each year.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
                What is a friendship compatibility test by name?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                It is a test that compares the numbers in two names, usually the Life Path, Expression and Heart&apos;s Desire numbers, and reports how compatible they are. The closest real version is the McGill Friendship Questionnaires, which measure six functions of friendship instead of letters. A name test is entertainment; the questionnaire is research.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="friendship-calculator" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['friendship-compatibility-guide', 'how-love-calculator-works', 'what-does-love-percentage-mean']} />
      </div>
    </div>
  );
};
