import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { MarriagePredictionTool } from '../components/MarriagePredictionTool';
import weddingImage from '../assets/images/when-will-i-get-married-wedding.webp';
import ringsImage from '../assets/images/when-will-i-get-married-rings.webp';
import {
  Heart,
  Calendar,
  Sparkles,
  Moon,
  Sun,
  Star,
  Clock,
  BookOpen,
  Compass,
  Layers,
} from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const WhenWillIGetMarriedPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'When will I get married according to my date of birth?',
      answer:
        'Your date of birth sets your Vimshottari Dasha sequence. Marriage is most likely in a Venus, Jupiter, Moon or 7th-lord period between roughly ages 21 and 33, when Jupiter also transits your 7th house. The calculator above reads your sequence and shows your most likely window, usually a 2 to 3 year span, and that is what a marriage age prediction by date of birth free online should give you.',
    },
    {
      question: 'Can astrology predict the exact date of my marriage?',
      answer:
        'Not from the date alone. The date gives a Dasha sequence, and that sequence points to a window of roughly two to four years. Only a full kundali, with time and place, can narrow the window to a single year. Astrology shows probable timing, not a guaranteed date.',
    },
    {
      question: 'How accurate is a free marriage prediction by date of birth?',
      answer:
        'Treat it as a starting point. The calculator reads your Dasha sequence and shows a window. It does not check your Ascendant, 7th house lord or Navamsa, so a full kundali reading is the most reliable. A free marriage prediction by date of birth is honest when it says what it cannot check.',
    },
    {
      question: 'What if my predicted marriage year has already passed?',
      answer:
        'The next window matters, not the missed one. A passed window usually means the dasha was wrong or a delay factor was active. When will I get married is still an open question after a missed window; read the dasha running now and the window ahead of you.',
    },
    {
      question: 'I am 30 and not married. Is it too late?',
      answer:
        'No. Every chart has a marriage window, and some open later. Saturn on the 7th house, Mangal Dosha or Rahu-Ketu on the partnership axis pushes the window past 28, and the marriage that comes tends to be stable. The question is what is blocking the current window and whether remedies can support the timing.',
    },
    {
      question: 'What if my 7th house is empty? Does that mean no marriage?',
      answer:
        'No. The sign on the 7th house and its ruling planet carry the reading when the house itself is empty. That planet\'s placement, strength and dasha timing will indicate when marriage comes. Plenty of people with an empty 7th house marry at ideal ages.',
    },
    {
      question: 'Is the date of birth enough, or do I need my birth time?',
      answer:
        'The date of birth is enough for a Dasha-based window of 2 to 4 years. Birth time refines the reading, but it does not narrow the window to a single year, and the calculator does not read the Lagna, the 7th house or the Navamsa. Without birth time, the calculator is honest about what it cannot check.',
    },
    {
      question: 'Does the Navamsa chart change the timing?',
      answer:
        'Yes. A strong year in the birth chart can still move by a full Jupiter cycle when the D9 disagrees. That is why a full reading checks both charts; this calculator does not read the Navamsa.',
    },
    {
      question: 'When will I get married, and to whom?',
      answer:
        'The timing comes from the dasha and transits, and the partner comes from the 7th house and the Darakaraka. The partner\'s nature comes from the sign on the 7th house and the planets placed there, and the D9 refines that picture. The window is the calculator\'s answer, and the partner\'s nature needs the full chart.',
    },
    {
      question: 'Do I need to sign up or share personal details?',
      answer:
        'No. A free marriage prediction calculator asks for your date of birth, with an optional name field. It does not ask for your email or phone number, and it gives the window at once.',
    },
    {
      question: 'Will I get married at all?',
      answer:
        'When will I get married is a question the chart answers with a window, not a verdict. A chart with a strong 7th house and a clear dasha shows an early window; a chart with heavy delay factors shows a later one. No placement in the classical texts is read as a permanent denial of marriage.',
    },
    {
      question: 'What if no window appears in the next five years?',
      answer:
        'The dasha is probably running a non-marriage period, such as Saturn or Ketu without a 7th-house link. The tool will say so plainly and show when the next marriage-friendly period opens, instead of inventing a window.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Marriage Prediction by Date of Birth',
    'url': 'https://calculatelove.online/when-will-i-get-married/',
    'description': 'When will I get married? Free marriage prediction by date of birth: Dasha, 7th house, Venus and Jupiter.',
    'applicationCategory': 'LifestyleApplication',
    'operatingSystem': 'Web browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
    },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="When Will I Get Married? Marriage Prediction | Calculate Love"
        description="When will I get married? Free marriage prediction by date of birth: Dasha, 7th house, Venus and Jupiter."
        canonicalPath="/when-will-i-get-married/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Astrology', href: '/astrology/' },
          { label: 'Marriage Prediction', href: '/when-will-i-get-married/' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
          <Heart className="w-3.5 h-3.5 text-indigo-600" />
          <span>Free Marriage Prediction · By Date of Birth</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          When Will I Get Married? Free Marriage Prediction by Date of Birth
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          When will I get married is the question most readers bring to this page, and this calculator answers it the way Vedic astrology does: with a window, not a date. You enter your date of birth, the calculator reads your Vimshottari Dasha, and it shows your most likely marriage age and the year window around it. The reading is free, it takes less than a minute, and it shows every step it takes, so you can check the method instead of trusting a black box.
        </p>
      </div>

      {/* Wide Calculator Dashboard */}
      <div className="w-full mb-16">
        <MarriagePredictionTool onNavigate={onNavigate} />
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-indigo-500 bg-indigo-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Use the{' '}
          <a href="#marriage-prediction-calculator" className="text-indigo-600 hover:underline font-semibold">
            marriage prediction calculator
          </a>{' '}
          above. It takes only your birth date and returns the Dasha window for your marriage.
        </p>
      </blockquote>

      {/* Unique In-Depth Editorial Showcase & Guide Section */}
      <div className="mt-12 space-y-12">
        {/* Section 1: How the calculator works */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="marriage-prediction-calculator" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              When will I get married: how the calculator works
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              A Vedic marriage reading looks at four layers of your chart and looks for the window where they agree. The 7th house shows whether marriage is promised and what kind of partner it points to. Venus and Jupiter show whether the marriage significators are strong.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The Vimshottari Dasha shows when the marriage periods open. In a full reading, the Navamsa confirms whether the promise holds, and when two or more layers point to the same years, the reading calls that window strong. This calculator reads the Dasha sequence and shows the window; it does not read the Navamsa.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Marriage prediction by date of birth follows a 4-step Vedic method:
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>Find your Janma Nakshatra from your date of birth. The Moon&apos;s position at birth places it in one of 27 Nakshatras, and the ruling planet of that Nakshatra sets your Vimshottari Dasha sequence.</li>
            <li>Find the Mahadasha running in your marriage years, ages 22 to 38. Venus Mahadasha (20 years) and Jupiter Mahadasha (16 years) are the strongest marriage periods, and the 7th lord&apos;s period matters as much as either.</li>
            <li>Check Jupiter&apos;s transit over your 7th house. Even with the right Mahadasha active, marriage needs Jupiter&apos;s transit blessing, and Jupiter changes signs about once a year, which makes the window specific.</li>
            <li>In a full reading, confirm with the Navamsa (D9) chart. A year may look strong in the birth chart, but if the D9 does not confirm it, marriage may shift by one Jupiter cycle.</li>
          </ol>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Unlike an AI marriage prediction that hides its method, this calculator shows every step it takes from your date of birth. For the compatibility score between two birth dates, use our{' '}
              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="text-indigo-300 hover:underline font-semibold"
              >
                date of birth calculator
              </a>
              .
            </p>
          </div>

          <h3 id="what-this-tool-analyzes" className="text-lg sm:text-xl font-extrabold text-white font-display">
            What this tool analyzes
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-white/20 rounded-2xl overflow-hidden">
              <caption className="sr-only">The six signals this tool analyzes and what each one checks</caption>
              <thead>
                <tr className="bg-white/10 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">#</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signal</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">1</td>
                  <td className="px-4 py-2 text-slate-300">7th house strength</td>
                  <td className="px-4 py-2 text-slate-300">The sign, planets and aspects on your 7th house, the primary house of marriage.</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">2</td>
                  <td className="px-4 py-2 text-slate-300">Venus and Jupiter</td>
                  <td className="px-4 py-2 text-slate-300">Position, dignity and aspects of Venus (marriage karaka for men) and Jupiter (for women).</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">3</td>
                  <td className="px-4 py-2 text-slate-300">Vimshottari Dasha</td>
                  <td className="px-4 py-2 text-slate-300">Which Mahadasha and Antardasha you are running, and when marriage-friendly periods open.</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">4</td>
                  <td className="px-4 py-2 text-slate-300">Navamsa (D9) chart</td>
                  <td className="px-4 py-2 text-slate-300">The divisional chart that confirms marriage indications and reads spouse characteristics.</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">5</td>
                  <td className="px-4 py-2 text-slate-300">Manglik Dosha</td>
                  <td className="px-4 py-2 text-slate-300">Mars in the 1st, 4th, 7th, 8th or 12th house, and whether it is cancelled.</td>
                </tr>
                <tr className="border-t border-white/10">
                  <td className="px-4 py-2 font-mono text-slate-300">6</td>
                  <td className="px-4 py-2 text-slate-300">Transits</td>
                  <td className="px-4 py-2 text-slate-300">Current Jupiter and Saturn transits over the 7th house, Venus and the 7th lord.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 id="why-four-layers" className="text-lg sm:text-xl font-extrabold text-white font-display">
            Why four layers, and not just one
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Most free predictors check one thing, usually your Sun sign or Moon sign, and return a pre-written paragraph. Marriage timing needs four independent signals to converge.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              In a full reading, if only two layers point to a year, that year is a weaker signal. When all four point to the same window, the reading is strong. That is the difference between a prediction and a guess.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A full reading stands on three pillars: the dasha that sets the timing, the transit that confirms it, and the Navamsa that tests whether the marriage promise holds. A dasha without a transit is a period with no trigger. A transit without a dasha is a passing mood. A promise without Navamsa confirmation is a start that may not hold.
            </p>
          </div>

          <h3 id="marriage-astrology-in-30-seconds" className="text-lg sm:text-xl font-extrabold text-white font-display">
            Marriage astrology in 30 seconds
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Marriage astrology in 30 seconds: your dasha sets the window, Jupiter confirms the year, and the Navamsa tests whether the promise holds. If the dasha is wrong, no transit can fix it. If the Navamsa disagrees, the window moves by a year or more. That is the whole method, and the rest of this page explains each part of it.
            </p>
          </div>
        </section>

        {/* Section 2: What your result shows: a window, not a date */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Window</span>
            </div>
            <h2 id="marriage-window" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What your result shows: a window, not a date
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married is a question the dasha answers with a window, not a date, and the width of that window depends on how much birth data you give. A date of birth alone gives a window of about 2 to 4 years, because the Dasha sequence is broad. Adding your birth time refines the reading, but it does not narrow the window to a single year, and this calculator does not read the Lagna, the 7th house or the Navamsa. No honest calculator promises an exact date from a date alone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your result shows an age range and the dasha periods inside it. The calculator shows the Mahadasha and Antardasha running in each year of the window, and it names the Jupiter transit that opens the window. Your full reading at a glance is the window, the dasha running inside it, and the delay factors, if any. What to check next is your 7th house, your dasha and the Navamsa, in that order.
            </p>
          </div>

          <h3 id="the-short-answer" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            The short answer
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The short answer is that astrology gives windows for marriage, not a date. The window comes from your dasha and transits, and it is usually 2 to 4 years wide from a date of birth alone. A full kundali reading with birth time narrows it to the most likely year. That is the honest limit of the method, and any tool that promises more is guessing.
            </p>
          </div>

          <h3 id="how-to-read-a-marriage-prediction-sensibly" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            How to read a marriage prediction sensibly
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Read the window as a traditional reading, not a promise. If a year in the window has already passed, the next window matters, not the missed one. If no window appears in the next five years, the dasha is probably running a non-marriage period. Treat the window as a guide for timing, not a guarantee of an event, and use the years inside it to plan, not to wait.
            </p>
          </div>
        </section>

        {/* Section 3: The 7th house: where marriage lives in your chart */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              <span>The 7th House</span>
            </div>
            <h2 id="seventh-house" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The 7th house: where marriage lives in your chart
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The 7th house is the heart of the marriage reading. It governs the spouse, committed partnership and marriage itself. Three things matter most: the sign on the 7th house, the planets placed in it, and the 7th lord&apos;s placement. A strong 7th house has its lord well placed, ideally in a kendra (1st, 4th, 7th, 10th) or trikona (1st, 5th, 9th), and not afflicted.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A strong 7th lord in a kendra or trikona points to a smooth, well-timed marriage. A 7th lord in the 6th, 8th or 12th house carries conflict, sudden turns or distance, and the timing then depends more on dasha and transit triggers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              One house never decides a marriage on its own. The 7th house, its lord and Venus are read together, and the Navamsa confirms what they promise. To see your own 7th house, generate your chart with a{' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-indigo-600 hover:underline font-semibold"
              >
                birth chart calculator
              </a>
              .
            </p>
          </div>

          <h3 id="what-if-the-7th-house-is-empty" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            What if the 7th house is empty
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              An empty 7th house does not mean no marriage. It means marriage is read entirely through the 7th lord&apos;s placement and condition. Many happily married people have an empty 7th house.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              What matters is where that 7th lord sits and whether its dasha opens at the right time. A 7th lord in its own sign or exalted, even with an empty 7th house, is read as full happiness from the spouse in the classical texts.
            </p>
          </div>

          <h3 id="navamsa-chart" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            The Navamsa (D9) chart: the confirmation
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The Navamsa is the most important divisional chart after the birth chart, and it is the one most free tools ignore. Each sign is divided into nine parts of 3 degrees 20 minutes, giving 108 divisions across the zodiac. The D9 Lagna changes roughly every 10 to 17 minutes, so a reliable birth time is needed to read it. That is why a date of birth alone cannot give a Navamsa reading.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In the D9, the 7th house shows the quality of married life and the partner&apos;s nature. Venus is the karaka of marriage in every chart, and Jupiter is the karaka of the husband in a woman&apos;s chart. The birth chart shows the promise of marriage, and the D9 shows whether that promise holds. A strong 7th house in the birth chart with a weak D9 often gives a good start that needs care later, while a challenged 7th house in the birth chart with a strong D9 often gives a better marriage than the birth chart alone suggests.
            </p>
          </div>

          <h3 id="who-will-i-marry" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Who will I marry: the future spouse in your chart
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The 7th house also describes the partner. The sign on the 7th house sets the temperament of the partnership, and the planets in it colour the spouse. A partner is often met through the houses the 7th lord touches: through family when the 2nd house is involved, through work when the 10th is, and through friends or social circles when the 11th is. The D9 refines the picture, because the sign on the D9 7th house and the planets there describe the partner&apos;s deeper nature.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married and who will I marry are two halves of the same reading. The Darakaraka, the planet with the lowest degree in your chart, describes the partner at a soul level, and its dasha times the meeting. A soulmate prediction by date of birth works the same way as a marriage prediction, because the same planet that describes the partner also times the meeting. The calculator gives the window, and the partner&apos;s description comes from the full chart reading.
            </p>
          </div>
        </section>

        {/* Section 4: Venus and Jupiter: the two planets that shape your marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Star className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Karakas</span>
            </div>
            <h2 id="venus-and-jupiter" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Venus and Jupiter: the two planets that shape your marriage
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Venus (Shukra) is the karaka of marriage for men. Venus governs love, attraction, beauty and the wife. Jupiter (Guru) is the karaka of marriage for women.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Jupiter governs wisdom, the husband, family expansion and auspiciousness. A strong Venus brings a harmonious, well-timed marriage, and a strong Jupiter brings a responsible, supportive partner.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When these planets are debilitated, combust or afflicted by Saturn, Rahu or Ketu, marriage can be delayed, troubled or unconventional. Venus is debilitated in Virgo and exalted in Pisces. Jupiter is debilitated in Capricorn and exalted in Cancer. A debilitated karaka delays marriage even when the 7th house looks clean, which is why a full reading checks both the house and the karaka before calling a window strong.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The two planets are read differently by gender in the classical practice. For a man, Venus carries more weight; for a woman, Jupiter does. This calculator does not ask for gender and does not weight them separately. A marriage prediction astrology reading that ignores this split is reading only half the chart.
            </p>
          </div>
        </section>

        {/* Section 5: Vimshottari Dasha: which period brings marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Timing</span>
            </div>
            <h2 id="vimshottari-dasha" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Vimshottari Dasha: which period brings marriage
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The 7th house tells you what will happen. The Vimshottari Dasha tells you when. It is a 120-year cycle divided into nine planetary periods called Mahadashas, each sub-divided into Antardashas. The sequence starts from the Nakshatra the Moon occupied at birth, so two people born on the same day can run different dashas if the Moon crossed a Nakshatra boundary between their births.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Most readers who ask when will I get married want a year, and the dasha gives them a window. Marriage typically arrives during the Mahadasha or Antardasha of the 7th lord, Venus, Jupiter, a planet placed in the 7th house, or the Darakaraka. Most marriages activate in one of these periods, typically between ages 22 and 32.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The nine Vimshottari Mahadashas, their lengths, and their marriage reading</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Mahadasha</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Years</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Marriage reading</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Ketu</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Detachment; rarely a marriage period unless the 7th lord is involved.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 font-mono text-slate-700">20</td>
                  <td className="px-4 py-2 text-slate-700">The strongest marriage period; love, comfort and partnership.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Authority and status; marriage through career or public life.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                  <td className="px-4 py-2 font-mono text-slate-700">10</td>
                  <td className="px-4 py-2 text-slate-700">Mind and home; emotional, family-linked marriage.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Energy and urgency; fast, intense beginnings.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Rahu</td>
                  <td className="px-4 py-2 font-mono text-slate-700">18</td>
                  <td className="px-4 py-2 text-slate-700">Ambition and the unusual; unconventional or foreign matches.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 font-mono text-slate-700">16</td>
                  <td className="px-4 py-2 text-slate-700">Wisdom and blessing; one of the best marriage periods.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 font-mono text-slate-700">19</td>
                  <td className="px-4 py-2 text-slate-700">Duty and delay; late but stable marriage.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 font-mono text-slate-700">17</td>
                  <td className="px-4 py-2 text-slate-700">Study and trade; marriage through communication or friendship.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The Antardasha length follows a simple formula: Mahadasha years times Antardasha years divided by 120. Saturn inside Venus, for example, lasts 20 times 19 divided by 120, which is 3 years 2 months. That formula lets any reader work out the length of their own sub-periods without a calculator, and it is the same arithmetic the tool uses to place your window.
            </p>
          </div>

          <h3 id="worked-example" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Worked example: from a birth date to a marriage window
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Take a chart that starts in Venus Mahadasha at birth. Venus runs 20 years, so the marriage window inside Venus opens in the late teens and twenties. Inside Venus, the Jupiter Antardasha lasts 20 times 16 divided by 120, which is 2 years 8 months.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Jupiter is the husband&apos;s karaka and the planet of blessing, so that sub-period is the window the calculator marks first. If Jupiter also transits the 7th house during those 2 years 8 months, that year becomes the most likely one. If the Navamsa disagrees, the window moves to the next Jupiter Antardasha, and the calculator says so.
            </p>
          </div>

          <h3 id="darakaraka-timing" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            The Jaimini method: Darakaraka timing
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The Jaimini system offers a second, independent timing method. The Darakaraka is the planet with the lowest degree of longitude among the seven classical planets, excluding Rahu and Ketu. Dara means spouse and karaka means indicator, so the Darakaraka is the indicator of the spouse.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Marriage tends to occur during the Chara Dasha periods of the sign holding the Darakaraka, or the sign 7th from it, and in the Vimshottari Mahadasha or Antardasha of the Darakaraka planet itself. When the 7th lord&apos;s dasha and the Darakaraka&apos;s dasha point to the same years, the window is the strongest the chart can give. That agreement between two systems is worth more than either system alone.
            </p>
          </div>
        </section>

        {/* Section 6: Jupiter transit and marriage: the most reliable indicator */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Sun className="w-3.5 h-3.5 text-indigo-600" />
              <span>Transits</span>
            </div>
            <h2 id="jupiter-transit" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Jupiter transit and marriage: the most reliable indicator
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Jupiter is the slowest planet that still moves fast enough to mark a year. Its orbit takes about 11.86 years, so it spends roughly one year in each sign and returns to its natal position near ages 12, 24, 36, 48, 60 and 72. The returns at 24 and 36 fall inside the usual marriage window, which is one reason astrologers watch Jupiter more than any other transit. Jupiter also retrogrades for about four months each year, so a window can open, close and reopen within a single year.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Jupiter aspects the 5th, 7th and 9th houses from where it stands, so one placement lights up four houses at once. From the Moon, Jupiter is traditionally favourable in the 2nd, 5th, 7th, 9th and 11th houses. When Jupiter transits the 7th house, the 7th lord or the natal Moon, and a marriage dasha is already running, the year is marked as favourable.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married is the question Jupiter&apos;s transit answers most precisely, because it moves fast enough to mark a year and slow enough to matter. When Jupiter transits the 7th house without a supporting dasha, it is read as a passing mood, not an event. That is the rule most free predictors skip, and it is why their years are often wrong.
            </p>
          </div>

          <h3 id="jupiter-saturn-double-transit" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            What is the Jupiter-Saturn double transit
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The double transit is a modern timing rule, popularised by K. N. Rao in 1984. It says a major event is more likely when Jupiter and Saturn both touch the relevant house or its lord at the same time, by occupying it or by aspect. Jupiter aspects the 5th, 7th and 9th signs from itself; Saturn aspects the 3rd, 7th and 10th.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              For marriage, both planets must touch the 7th house or its lord. Because Jupiter takes about a year per sign and Saturn about two and a half years, their combined influence on one house is infrequent, and that is what narrows a long dasha window to about a year.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The rule is read only inside a supporting dasha, never alone, and it is not stated in this form in Brihat Parashara Hora Shastra. A transit without a supporting dasha is read as a passing mood, not an event. The double transit is a filter, not a cause: it narrows a window that is already open, and it does nothing on its own.
            </p>
          </div>

          <h3 id="where-jupiter-and-saturn-are-right-now" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Where Jupiter and Saturn are right now
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              As of 5 December 2026, Saturn is in sidereal Pisces, where it arrived on 29 March 2025, and it moves into Aries on 3 June 2027. Jupiter is in sidereal Leo, where it arrived on 31 October 2026, and it moves back into Cancer on 25 January 2027. Rahu and Ketu moved into Capricorn and Cancer on 5 December 2026.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              With Saturn in Pisces, Aquarius Moons are in the setting phase of Sade Sati, Pisces Moons in the peak phase, and Aries Moons in the rising phase. These positions are computed in the sidereal zodiac with the Lahiri ayanamsa; other ayanamsa settings shift the dates slightly.
            </p>
          </div>
        </section>

        {/* Section 7: Marriage age windows: by age and by Ascendant */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>Age Windows</span>
            </div>
            <h2 id="marriage-age-windows" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Marriage age windows: by age and by Ascendant
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married depends on the Ascendant as much as on the dasha, because the Ascendant decides who the 7th lord is. The table below gives the typical ranges from practitioner guides. They are tendencies, not fixed rules, and an individual chart can shift them by 5 to 10 years. A second practitioner guide gives slightly different ranges for some signs, which is normal: these are tendencies from practice, not measurements.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Typical marriage age ranges by Ascendant, with the 7th lord for each sign</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Ascendant</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">7th lord</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Typical marriage age</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Aries (Mesha)</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 font-mono text-slate-700">25-30</td>
                  <td className="px-4 py-2 text-slate-700">Mars in 7th can delay; Venus in own sign helps.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Taurus (Vrishabh)</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 font-mono text-slate-700">22-28</td>
                  <td className="px-4 py-2 text-slate-700">Strong Venus tendency; early to on-time marriage.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Gemini (Mithun)</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 font-mono text-slate-700">26-32</td>
                  <td className="px-4 py-2 text-slate-700">Mercury complicates clarity; late but happy.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Cancer (Kark)</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 font-mono text-slate-700">24-30</td>
                  <td className="px-4 py-2 text-slate-700">Saturn in 7th common; methodical, often arranged.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Leo (Singh)</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 font-mono text-slate-700">25-30</td>
                  <td className="px-4 py-2 text-slate-700">Saturn rules the 7th; methodical, mature partner.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Virgo (Kanya)</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 font-mono text-slate-700">27-32</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter in 7th; meaningful but delayed.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Libra (Tula)</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 font-mono text-slate-700">22-27</td>
                  <td className="px-4 py-2 text-slate-700">Venus is the Lagna lord; natural marriage chart.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Scorpio (Vrishchik)</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 font-mono text-slate-700">26-32</td>
                  <td className="px-4 py-2 text-slate-700">Venus rules the 7th; passionate but turbulent.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Sagittarius (Dhanu)</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 font-mono text-slate-700">24-30</td>
                  <td className="px-4 py-2 text-slate-700">Mercury in 7th; intellectually matched partner.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Capricorn (Makar)</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                  <td className="px-4 py-2 font-mono text-slate-700">27-33</td>
                  <td className="px-4 py-2 text-slate-700">Cancer in 7th; delayed but emotionally rich.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Aquarius (Kumbh)</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                  <td className="px-4 py-2 font-mono text-slate-700">26-31</td>
                  <td className="px-4 py-2 text-slate-700">Sun in 7th; proud, dominant partner; late marriage.</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Pisces (Meen)</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 font-mono text-slate-700">24-29</td>
                  <td className="px-4 py-2 text-slate-700">Mercury in 7th; communicative partner; early-ish.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The age bands most astrologers use are simpler: 22 to 25 for early marriage, 25 to 28 for the most common band, 28 to 32 for late, 32 to 36 for delayed, and 36 and above for very late. Most marriages in the guides fall in the 25 to 32 span. That matches the dasha rule, since most charts run a marriage-friendly dasha in those years.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The real numbers tell a different story. NFHS-5 (2019-21) reports a median age at first marriage of 18.8 years for women aged 25 to 49 and 24.9 years for men of the same age. Urban women marry at a median of 20.1 years and rural women at 18.2.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The survey median counts marriages from decades ago, so it sits below the age of people marrying now, and 23.3 percent of women aged 20 to 24 had married before 18. The law sets the minimum at 18 for women and 21 for men under the Prohibition of Child Marriage Act 2006, and the 2021 Bill to raise the age for women to 21 did not become law.
            </p>
          </div>

          <h3 id="marriage-periods-behind-you-and-ahead" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Marriage periods behind you and ahead
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Marriage periods behind you matter as much as the ones ahead. If a strong window passed without a marriage, the chart usually shows why: the dasha was wrong, the Navamsa did not confirm it, or a delay factor was active. The next window is the one to watch, not the missed one.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Marriage periods ahead are read the same way, by age: the dasha running in each year, the Jupiter transit in that year, and the Navamsa confirmation. When all three agree on a year ahead, that is the year the calculator gives.
            </p>
          </div>

          <figure className="my-8">
            <img
              src={weddingImage}
              alt="A joyful wedding ceremony with marigold flowers and warm lights"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              The celebration at the end of the reading. A marriage prediction looks ahead to this moment.
            </figcaption>
          </figure>
        </section>

        {/* Section 8: Why is my marriage getting delayed */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Delays</span>
            </div>
            <h2 id="why-marriage-delayed" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Why is my marriage getting delayed
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married is the question behind every delay, and the chart usually names the cause. Delay almost always has a specific planetary cause, and naming it is the first step to reading past it. Saturn in or aspecting the 7th house is the most common cause.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Saturn demands readiness before marriage, so it delays but rarely denies, and Saturn marriages are often the most stable. Venus combust or debilitated weakens the marriage karaka. Rahu in the 7th house brings an unconventional path, a foreign or unexpected partner, or sudden disruption.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ketu in the 7th brings detachment from marriage itself. Manglik Dosha without cancellation delays marriage when the partner is not also Manglik. Sade Sati over the Moon slows everything for 7.5 years.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A weak or afflicted Jupiter delays marriage for women, since Jupiter is the husband&apos;s karaka. A 7th lord in the 6th, 8th or 12th house carries conflict, sudden turns or distance. Running a Saturn-Rahu or Rahu-Saturn period brings instability and repeated near-misses.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of these means no marriage. Delay is not denial, and most delays correct once a marriage-friendly dasha opens or Jupiter transits the right house. A kundli marriage prediction that names the delay factor is more useful than one that only gives a year.
            </p>
          </div>

          <h3 id="a-practitioners-note" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            A practitioner&apos;s note
          </h3>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A 30-year-old came with family pressure and no proposals that held. Her chart showed Rahu Mahadasha with Saturn Antardasha, a period of near-misses. The Navamsa showed Jupiter strong in the 7th, so the promise was there. The window given was the Jupiter Antardasha inside Rahu, when Jupiter would transit her 7th house.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              She met her partner in that window through a colleague. The dasha alone would have suggested more delay. The transit and the D9 together told the real story.
            </p>
          </div>
        </section>

        {/* Section 9: Manglik Dosha: what it actually means */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              <span>Manglik Dosha</span>
            </div>
            <h2 id="manglik-dosha" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Manglik Dosha: what it actually means
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Manglik Dosha, also called Mangal Dosha or Kuja Dosha, forms when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house from the Lagna. Mars is the planet of energy and aggression, and in these houses it is read as heat, impatience and friction in married life. The dosha is also checked from the Moon and from Venus, so a chart can be Manglik by one count and clean by another.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 7th and 8th house placements are treated as the most serious, since the 7th is the marriage house itself and the 8th governs longevity and sudden upheaval. The 12th is read as the mildest.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The panic around Manglik Dosha is usually overblown. The house list itself varies by region: most North Indian astrologers count the 2nd house, while South Indian practice often leaves out the 1st, so two astrologers can disagree on whether the same chart is Manglik. The dosha is considered cancelled when Mars is in its own sign, Aries or Scorpio, or exalted in Capricorn, and when both partners are Manglik the dosha is treated as mutually cancelled.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A Mars placement in one of the six houses is where the reading starts, not where it ends. Do not reject a good match on Manglik status alone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mars occupies each sign for roughly six to seven weeks, and six of the twelve houses are flagged, so a large share of charts are Manglik before any cancellation is considered. That is why the dosha is common and why the cancellation check matters more than the flag itself. When will I get married is the question Manglik Dosha delays, not denies, and the delay ends when the dasha changes.
            </p>
          </div>
        </section>

        {/* Section 10: Vivah Yoga: combinations that promise a good marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Star className="w-3.5 h-3.5 text-indigo-600" />
              <span>Vivah Yoga</span>
            </div>
            <h2 id="vivah-yoga" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Vivah Yoga: combinations that promise a good marriage
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Vivah Yoga is not a single combination that is present or absent. It is the overall assessment of whether the marriage parts of a chart are supported, obstructed or delayed, built from several pieces of evidence weighed together. The rule that governs everything is the triad: the 7th house, the 7th lord and Venus, with Jupiter added as the karaka of the husband in a female chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If all three legs of the triad are sound, the reading is strong. If two legs are sound and one is damaged, the reading is mixed and should be stated as mixed rather than rounded up or down, and template reports that round a mixed triad up to good are misreading the rule.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The combinations most often read as Vivah Yoga are a strong 7th lord in a kendra or trikona, a Venus-Jupiter conjunction or aspect on the 7th house or its lord, Venus in its own sign (Taurus or Libra) or exalted in Pisces, Jupiter in the 1st, 5th, 7th, 9th or 11th house, the 5th and 7th lords in mutual exchange, and the Lagna lord and 7th lord in mutual kendra. One or more of these means marriage will likely come on time and be meaningful. Their absence does not mean no marriage; it means the timing depends more heavily on dasha and transit triggers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Navamsa confirms the yoga. If the 7th lord and Venus are also strong in the D9, the indication is firmer. A yoga that appears in the birth chart but not in the D9 is read as a promise that needs the D9 to hold. Vivah Yoga does not answer when will I get married on its own; it shows whether the marriage will be strong when it comes.
            </p>
          </div>
        </section>

        {/* Section 11: Love marriage or arranged marriage: what your chart says */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Heart className="w-3.5 h-3.5 text-indigo-600" />
              <span>Love or Arranged</span>
            </div>
            <h2 id="love-or-arranged" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Love marriage or arranged marriage: what your chart says
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Most readers who ask when will I get married also want to know whether it will be love or arranged. The astrological signatures of love marriage and arranged marriage are genuinely different, and they are readable. Love marriage rests on four houses working together. The 5th house governs romance, attraction and love affairs.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The 7th house governs marriage itself. The 11th house governs the fulfilment of desire, so a strong link between the 5th, 7th and 11th houses is the classic love-marriage signature: the romance is fulfilled as marriage rather than remaining an affair. The 9th house governs father, family, elders and tradition, and a strong Jupiter influence on the 9th and 7th typically inclines the chart towards a marriage arranged with family blessing.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A love marriage yoga is a combination that joins the 5th and 7th houses or their lords: the 5th lord in the 7th house, the 7th lord in the 5th, the two lords exchanging signs, the two lords conjunct, or the two lords aspecting each other. A Venus-Rahu link is the combination most often present in love marriages outside the expected circle, including inter-caste and inter-community ones. When the 5th and 7th house link also carries signs of family support from the 2nd or 9th house, the result is a love-cum-arranged marriage: your own choice, with the family&apos;s approval. A love marriage prediction and a love or arrange marriage prediction use the same houses, and the difference is which pull is stronger.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              KP astrology reads the same question with different houses: love as 5 plus 7 plus 11, and arranged as 2 plus 7 plus 11. A second system can confirm or contradict the Parashari reading, and when they disagree, the dasha decides which one is active. A vedic astrology marriage prediction that checks only one system is reading with one eye closed. Before fixing a date, check the match with{' '}
              <a
                href="/kundali-matching/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali-matching/');
                }}
                className="text-indigo-600 hover:underline font-semibold"
              >
                kundali matching
              </a>
              .
            </p>
          </div>

          <figure className="my-8">
            <img
              src={ringsImage}
              alt="Two intertwined gold wedding rings on cream silk with soft rose petals"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Two rings, one timing. The tool reads when the chart favours the wedding, not just the year.
            </figcaption>
          </figure>
        </section>

        {/* Section 12: Signs your marriage is approaching */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              <span>Signs</span>
            </div>
            <h2 id="signs-marriage-approaching" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Signs your marriage is approaching
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              When will I get married is the question these five signals answer. Five astrological signals suggest marriage is likely within the next 12 to 24 months. When three or more activate together, the next year typically brings either a serious relationship or a marriage proposal.
            </p>
          </div>
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Jupiter is transiting the 7th house, the 7th lord or your natal Moon.</li>
            <li>Saturn is aspecting the 7th house from the 1st, 4th or 10th, a stabilising, settling influence.</li>
            <li>You are running the Mahadasha or Antardasha of the 7th lord, Venus or Jupiter.</li>
            <li>Rahu or Ketu are transiting your 7th house axis, which often triggers unexpected or sudden matches.</li>
            <li>Venus or Jupiter is transiting your Lagna or 5th house in good dignity.</li>
          </ul>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Your marriage timing is also about when to meet and when to commit. The meeting often comes first, in the dasha of the 5th lord or Venus, and the commitment follows when the 7th lord&apos;s period opens. That gap is normal, and the chart shows both. When will I get married is answered by the meeting and the commitment together, not by either one alone.
            </p>
          </div>
        </section>

        {/* Section 13: Shadi kab hogi: the same question in Hindi */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>In Hindi</span>
            </div>
            <h2 id="shadi-kab-hogi" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Shadi kab hogi: the same question in Hindi
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The English question when will I get married and the Hindi shadi kab hogi ask the same thing. Shadi kab hogi is the same question in Hindi, and the answer uses the same method. A shadi kab hogi calculator is a marriage prediction calculator by date of birth: it reads the Dasha sequence from the date you enter and gives the marriage age and year window. A hindu astrology marriage prediction reads the same four layers, the 7th house, Venus and Jupiter, the Vimshottari Dasha and the Navamsa, whether the question is asked in English or in Hindi.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              शादी कब होगी, यह सवाल वैदिक ज्योतिष में आपकी विंशोत्तरी दशा से जुड़ा है। शुक्र, गुरु, चंद्रमा या सप्तम भाव के स्वामी की महादशा-अंतर्दशा में, और जब गोचर में गुरु आपके सप्तम भाव से गुजरता है, तब विवाह की संभावना सबसे अधिक होती है। जन्मतिथि डालिए, और संभावित विवाह वर्ष की विंडो तुरंत मिल जाएगी।
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you are asking shadi kab hogi kaise jane, the steps are the same: enter the birth date, read the dasha running in the marriage years, and check Jupiter&apos;s transit over the 7th house. Searches for a meet my life partner astrology calculator land on the same method, because the Darakaraka that times the marriage also describes the partner. This page gives you an astrology prediction free of charge, in English and in Hindi, and it asks only for your date of birth.
            </p>
          </div>
        </section>

        {/* Section 14: Remedies to support your marriage timing */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Remedies</span>
            </div>
            <h2 id="remedies" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Remedies to support your marriage timing
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Remedies do not override chart timing, but they smooth the path during a dasha window. They are prescribed for the planet causing the delay, not for marriage in general, so the first step is naming the cause. A remedy for the wrong planet is worse than no remedy. When will I get married is the question remedies support, not answer, and a remedy that promises a date is selling certainty the method does not have.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              For a weak Jupiter, the most widely prescribed remedies are the Katyayani Mantra chanted 108 times daily for 40 days, traditionally started on a Thursday, a Thursday fast with yellow food, and yellow sapphire worn in gold on the index finger. For a weak Venus, the remedies are the Venus beej mantra on Fridays, a Friday fast, and diamond or white sapphire. For Manglik Dosha, the remedies are the Hanuman Chalisa daily, a Tuesday fast, and marrying a fellow Manglik. For Saturn delay, the remedies are Saturday fasting, the Shani mantra, and donating sesame and urad dal.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A gemstone must always be worn after a proper consultation. The wrong stone strengthens the wrong planet and can extend the delay rather than end it. The same caution applies to every remedy: it supports a window that is already open, and it cannot open one that the dasha has closed. A marriage prediction by kundali that names the delay factor first, and only then prescribes a remedy, is the one worth following.
            </p>
          </div>
        </section>

        {/* Section 15: Key terms */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>Key Terms</span>
            </div>
            <h2 id="key-terms" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Key terms
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A Dasha is a fixed sequence set once, at birth, from the Moon&apos;s nakshatra, while a transit (gochar) depends on where the planets are moving right now. That difference is the key to the whole glossary below.
            </p>
          </div>
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li><strong className="text-slate-800">Lagna (Ascendant):</strong> the sign rising on the eastern horizon at birth; the first house, from which all other houses are counted.</li>
            <li><strong className="text-slate-800">Dasha:</strong> a planetary period; Mahadasha is the major period (6 to 20 years) and Antardasha is the sub-period inside it.</li>
            <li><strong className="text-slate-800">Navamsa (D9):</strong> the ninth divisional chart, read for marriage and the spouse.</li>
            <li><strong className="text-slate-800">Karaka:</strong> a significator planet; Venus is the karaka of marriage, Jupiter of the husband in a female chart.</li>
            <li><strong className="text-slate-800">Gochar:</strong> transit, the current movement of planets through the signs.</li>
            <li><strong className="text-slate-800">Darakaraka:</strong> the planet with the lowest degree in the chart, the Jaimini significator of the spouse.</li>
            <li><strong className="text-slate-800">Kundali:</strong> the birth chart; a full kundali needs date, time and place of birth.</li>
          </ul>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="when-will-i-get-married" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} />
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
