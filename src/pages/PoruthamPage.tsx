import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { PoruthamTool } from '../components/PoruthamTool';
import poruthamWeddingImage from '../assets/images/porutham-matching-wedding.webp';
import poruthamChartsImage from '../assets/images/porutham-matching-charts.webp';
import {
  Sparkles,
  Calendar,
  Layers,
  BookOpen,
  ShieldCheck,
  Moon,
  Heart,
  Lightbulb,
} from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const PoruthamPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'What is thirumana porutham?',
      answer:
        'Thirumana porutham is the Tamil method for matching a bride and groom before the wedding, built on the two birth stars and the two Moon signs. Ten checks are scored one by one, and the total tells the family how the pair fits together.',
    },
    {
      question: 'How many poruthams should match for marriage?',
      answer:
        'Six out of ten is the usual minimum, and both Rajju and Vedha need to agree. Seven or more counts as strong, and eight or more as excellent. Even then, the number is only a starting point, and the astrologer reads the whole chart before deciding.',
    },
    {
      question: 'Can I marry without Rajju porutham?',
      answer:
        'Most families will not proceed when Rajju fails, because Rajju is read for the longevity of the marriage. An experienced astrologer may find mitigating factors in the charts, and some same-rajju pairs count as partly present, but this is not a decision to make from a calculator alone.',
    },
    {
      question: 'What is the difference between thirumana porutham and kundali matching?',
      answer:
        'Thirumana porutham is the South Indian system of ten equal checks, while kundali matching is the North Indian Ashtakoota system of eight kootas scored out of 36 points. They share several checks, including Gana, Yoni and Nadi, but they count them differently.',
    },
    {
      question: 'Can I check porutham without the birth time?',
      answer:
        'Yes, but only partly. The birth date alone gives the birth star on most days, so a star-only natchathira porutham is possible. The full jathagam porutham needs the birth time and place, because the lagna and the planet positions depend on them.',
    },
    {
      question: 'Is name porutham enough for marriage?',
      answer:
        'No. Peyar porutham uses the name only, and a name can be changed. It is a first look, not a marriage check. A marriage decision needs the birth-based porutham and the dosham and dasa review.',
    },
    {
      question: 'What is Chevvai dosham?',
      answer:
        'It is the Mars dosha, present when Mars sits in the 2nd, 4th, 7th, 8th or 12th house. When both charts carry it, the dosham cancels out. When only one chart carries it, the astrologer judges how strong it is alongside the other poruthams.',
    },
    {
      question: 'Does a low porutham score mean we should not marry?',
      answer:
        'Not on its own. A low count with Rajju and Vedha agreeing is often workable, and a high count with Rajju dosha still needs care. The score is a starting point, and the astrologer reads the seventh house, dosham and dasa before giving a final word.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Thirumana Porutham',
        'url': 'https://calculatelove.online/porutham/',
        'description': 'Thirumana porutham is the Tamil marriage matching of 10 poruthams by date of birth, rasi and nakshatra.',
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Thirumana Porutham in Tamil: 10 Porutham for Marriage Online"
        description="Thirumana porutham is the Tamil marriage matching of 10 poruthams by date of birth, rasi and nakshatra."
        canonicalPath="/porutham/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Astrology', href: '/astrology/' },
          { label: 'Porutham', href: '/porutham/' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold mb-3 border border-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Tamil Marriage Astrology</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Thirumana Porutham: The 10 Tamil Marriage Matches Explained
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Before a Tamil wedding is fixed, most families check one thing first: whether the two horoscopes agree. That check is thirumana porutham, and it has guided Tamil marriages for centuries. It compares the bride and groom birth stars and Moon signs across ten separate points, and it gives a clear count out of ten. This guide explains each of the ten poruthams, the rules behind them, how many should match, and what to do when they do not.
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance mt-3">
          Thirumana porutham is the Tamil marriage matching system that compares the birth star and Moon sign of the bride and the groom across ten checks called poruthams. Each check either agrees or does not, and the total out of ten tells the family how well the two horoscopes fit.
        </p>
      </div>

      {/* Calculator Tool */}
      <div className="w-full mb-16">
        <PoruthamTool />
      </div>

      {/* Quick answer: below the calculator so the tool sits above the fold */}
      <blockquote className="mb-12 rounded-r-2xl border-l-4 border-amber-500 bg-amber-50/70 px-5 py-4 text-left">
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
          Use the free porutham calculator above: enter the two birth details and it returns all ten poruthams at once, with the count out of ten and the Rajju and Vedha verdicts. Read{' '}
          <a href="#how-porutham-is-calculated" className="text-amber-700 hover:underline font-semibold">
            how porutham is calculated
          </a>{' '}
          to see the six steps behind the count, and what the tool can and cannot tell you.
        </p>
      </blockquote>

      {/* Article Sections */}
      <div className="mt-12 space-y-12">
        {/* Section 1: The 10 poruthams at a glance */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Layers className="w-3.5 h-3.5 text-amber-600" />
              <span>The Heart of the System</span>
            </div>
            <h2 id="ten-poruthams" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The 10 poruthams at a glance
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The ten poruthams are the heart of the system. Seven of them use only the two birth stars. Three of them also need the two Moon signs.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Counts always run from the bride star to the groom star, so the two sides are not interchangeable. Swap the two stars and the count changes, so porutham is not symmetric. Here is what each one checks.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The ten poruthams, what each one checks, and whether it is read from the birth stars or the Moon signs</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Porutham</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Read from</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Dina</td>
                  <td className="px-4 py-2 text-slate-700">Day-to-day health and harmony</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gana</td>
                  <td className="px-4 py-2 text-slate-700">Temperament</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Mahendra</td>
                  <td className="px-4 py-2 text-slate-700">Children and family growth</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Stree Deergha</td>
                  <td className="px-4 py-2 text-slate-700">The bride long life and standing</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Yoni</td>
                  <td className="px-4 py-2 text-slate-700">Physical compatibility</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rasi</td>
                  <td className="px-4 py-2 text-slate-700">Family harmony</td>
                  <td className="px-4 py-2 text-slate-700">Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rasi Adhipathi</td>
                  <td className="px-4 py-2 text-slate-700">Friendship of the sign lords</td>
                  <td className="px-4 py-2 text-slate-700">Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vasya</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction</td>
                  <td className="px-4 py-2 text-slate-700">Moon signs</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rajju</td>
                  <td className="px-4 py-2 text-slate-700">Longevity of the marriage</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Vedha</td>
                  <td className="px-4 py-2 text-slate-700">Freedom from mutual affliction</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The order above is the order a Tamil panchangam prints them. You will also see the same ten called jathagam porutham, and in Kerala they go by the name jathaka porutham. The names change by region, but the ten checks stay the same.
            </p>
          </div>
        </section>

        {/* Section 2: How porutham is calculated */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="how-porutham-is-calculated" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How porutham is calculated
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
              A porutham check follows six steps. The birth time matters as much as the birth date, because the Moon moves into a new star roughly every day and the lagna changes about every two hours.
            </p>
          </div>

          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
            <li>Collect the birth date, time and place for the bride and the groom.</li>
            <li>Build the jathagam, the full horoscope, for each person.</li>
            <li>Find the birth star (nakshatra) and the Moon sign (rasi) for each person.</li>
            <li>Read the planet positions in each chart.</li>
            <li>Score the ten poruthams one by one from the two stars and the two signs.</li>
            <li>Review the full horoscope, including the seventh house, dosham and dasa, before deciding.</li>
          </ol>

          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The first five steps give the count out of ten. The sixth step is what turns a count into a decision, because the ten poruthams alone do not cover dosham or dasa. An accurate porutham needs the correct birth time, so a wrong time can put the Moon in the wrong star and change the whole result. The full chart comes from a{' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-rose-300 hover:underline font-semibold"
              >
                birth chart calculator
              </a>
              , which works out the star, sign and lagna from the birth details.
            </p>
          </div>
        </section>

        {/* Section 3: The 10 poruthams, one by one */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>One by One</span>
            </div>
            <h2 id="ten-poruthams-explained" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The 10 poruthams, one by one
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Each porutham looks at one part of married life. The sections below give the rule for each one, what it is read for, and where the sources disagree.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="dina-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Dina porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dina porutham, also called Dinam, is the first of the ten. It counts from the bride star to the groom star, counting the bride star as 1, and it is read for day-to-day health and harmony. Divide the count by 9 and look at the remainder. A remainder of 2, 4, 6, 8 or 0 agrees, while a remainder of 1, 3, 5 or 7 does not.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The remainders come from the nine tara cycle. Counting from any star, the next stars are named Janma, Sampath, Vipath, Kshema, Prathyak, Sadhana, Naidhana, Mitra and Parama Mitra, then the cycle starts again. The good remainders are the tara names Sampat, Kshema, Sadhana, Mitra and Parama Mitra.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same star, a count of 1, is not counted as a match. Families look at same-star matches separately, because some same-star pairs are accepted and others are not.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="gana-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Gana porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Gana porutham is the temperament match. The gana porutham meaning in Tamil is the temperament match: each of the 27 nakshatras belongs to one of three ganas, Deva (gentle), Manushya (human, balanced) or Rakshasa (fierce, intense), with nine stars in each gana.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The three ganas and the nine nakshatras in each one</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Gana</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Nakshatras</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Deva</td>
                  <td className="px-4 py-2 text-slate-700">Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Manushya</td>
                  <td className="px-4 py-2 text-slate-700">Bharani, Rohini, Ardra, Purva Phalguni, Uttara Phalguni, Purva Ashadha, Uttara Ashadha, Purva Bhadrapada, Uttara Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Rakshasa</td>
                  <td className="px-4 py-2 text-slate-700">Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishta, Shatabhisha</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The same gana is the best pairing. Deva with Manushya is generally accepted. A pairing that includes Rakshasa with another gana is treated with caution, and Deva with Rakshasa is the hardest pairing of all.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rakshasa does not mean a bad person; it describes an independent, intense temperament. Two people of the same gana tend to want the same things from daily life, which is why this check sits near the top of the list.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="mahendra-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Mahendra porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mahendra porutham, also called Mahendram, is read for children and the growth of the family. It is met when the groom star is 4th, 7th, 10th, 13th, 16th, 19th, 22nd or 25th counted from the bride star. The positions fall every three stars, which is why they form a regular pattern.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tradition links this porutham to progeny and to the long-term prosperity of the household. When Mahendra agrees, the family reads it as a good sign for children and for the family line continuing. When it does not agree, it is one of the poruthams families weigh against the others, not a single reason to stop. The count uses the same bride-to-groom number as Dina, so the two checks are linked.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="stree-deergha-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Stree Deergha porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Stree Deergha porutham, also called Stree Deergham, is read for the bride long life, her well-being and her standing in the husband house. It uses the same bride-to-groom star count as Dina and Mahendra. The groom star more than 13 stars away from the bride star is the full match.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sources disagree on the exact threshold, and that disagreement is worth knowing. Most Tamil sources use more than 13. Some calculators grade counts from 8 to 13 as half a match, and count 17 and above as the best.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Kerala text Prasna Marga, in chapter 21 verse 26, uses more than 15. If your family astrologer uses the Prasna Marga figure, a count of 14 would not pass for them even though it passes on most online calculators. Ask which threshold the astrologer uses before you read the result.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="yoni-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Yoni porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Yoni porutham is the physical compatibility check. Each nakshatra carries an animal, called its yoni. Ashwini is the horse, Bharani is the elephant and Krittika is the goat.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When the two animals are friendly, Yoni agrees. When they are natural enemies, it does not.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The enemy pairs are well known: horse and buffalo, elephant and lion, goat and monkey, serpent and mongoose. A horse star with a buffalo star is the classic example of a Yoni mismatch. The same animal on both sides is also accepted. This porutham is read for physical ease and closeness between the couple, and it is one of the more private checks in the list.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="rasi-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Rasi porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rasi porutham compares the two Moon signs. It is read for family harmony and for how the two families get on. Signs of the same element tend to agree: fire signs with fire signs, earth with earth, air with air and water with water. Mesha and Simha are both fire signs, so they sit well together.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The distance between the signs also matters. A count beyond the sixth sign, or both partners in the same sign, is generally favourable. The sixth and eighth sign relationship, called shashtashtaka, is traditionally avoided, and many astrologers are also cautious about the second and twelfth sign relationship. Rasi porutham is the first of the three checks that need the Moon signs rather than the stars alone.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="rasi-adhipathi-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Rasi Adhipathi porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rasi Adhipathi porutham, also called Rasyadhipathi, compares the ruling planets of the two Moon signs. Each rasi has a lord: Mesha is ruled by Mars, known in Tamil as Sevvai, and Rishaba is ruled by Venus, known as Sukran. When the two lords are friendly planets, this porutham agrees.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This check is read for the natural affection and give-and-take between the couple. A friendly pair of lords suggests the two people will meet each other halfway without being forced. An unfriendly pair does not end the match, but it is one more factor the astrologer weighs. The sign lords come from the standard planetary rulerships, so they are the same in every almanac.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="vasya-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Vasya porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vasya porutham, also called Vasyam, is the attraction check. Vasya means attraction and influence: does one Moon sign naturally draw the other, and does each partner feel pulled toward the other. It is read for mutual attraction and for the feeling that the two people belong together.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Unlike Rasi, which looks at the distance between the signs, Vasya looks at a fixed table of which signs attract which. Some signs attract each other strongly, some weakly, and some not at all. A good Vasya is often the porutham families point to when a couple simply feels right together even before the charts are compared. It is a small check, but it carries weight because attraction is hard to build later.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="rajju-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Rajju porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rajju porutham is the most important of the ten, and the one families treat as a gate. The 27 nakshatras are divided into five groups named after parts of the body. If the bride and groom stars fall in the same group, Rajju does not agree, and many families will not proceed.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The five rajju groups, the body part each one is named for, and the stars in each group</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Rajju</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Body part</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Stars</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Pada</td>
                  <td className="px-4 py-2 text-slate-700">Feet</td>
                  <td className="px-4 py-2 text-slate-700">Ashwini, Ashlesha, Magha, Jyeshtha, Moola, Revati</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Kati</td>
                  <td className="px-4 py-2 text-slate-700">Waist</td>
                  <td className="px-4 py-2 text-slate-700">Bharani, Pushya, Purva Phalguni, Anuradha, Purva Ashadha, Uttara Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Nabhi</td>
                  <td className="px-4 py-2 text-slate-700">Navel</td>
                  <td className="px-4 py-2 text-slate-700">Krittika, Punarvasu, Uttara Phalguni, Vishakha, Uttara Ashadha, Purva Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Kantha</td>
                  <td className="px-4 py-2 text-slate-700">Neck</td>
                  <td className="px-4 py-2 text-slate-700">Rohini, Ardra, Hasta, Swati, Shravana, Shatabhisha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Siro</td>
                  <td className="px-4 py-2 text-slate-700">Head</td>
                  <td className="px-4 py-2 text-slate-700">Mrigashira, Chitra, Dhanishta</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Four groups hold six stars each. Siro, the head group, holds only three: Mrigashira, Chitra and Dhanishta. The groups follow a pattern: read the stars in order from Ashwini and the rajju climbs from the feet to the head and comes back down, like a rope. That pattern is how astrologers remember which star belongs where.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              There is one nuance most short guides skip. Within each rajju, the stars split into ascending (aroha) and descending (avaroha). A same-rajju pair with one ascending and one descending star counts as partly present, called mathimam, rather than a full failure.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A same-rajju pair with the same direction, or both stars in Siro, counts as absent. So a Rajju result is not always a simple yes or no, and an astrologer will look at the direction before giving a verdict.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 id="vedha-porutham" className="text-lg sm:text-xl font-bold text-slate-900 font-display mt-8 mb-3">
              Vedha porutham
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vedha porutham, also called Vedhai, is the other gate. Vedha means obstruction. Thirteen pairs of birth stars are traditionally said to obstruct each other, and if the bride and groom stars form one of them, Vedha does not agree. The pairs are mutual, so it makes no difference which partner holds which star.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The thirteen Vedha pairs of birth stars that obstruct each other</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pair</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Stars</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Ashwini and Jyeshtha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Bharani and Anuradha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Krittika and Vishakha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Rohini and Swati</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Ardra and Shravana</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Punarvasu and Uttara Ashadha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Pushya and Purva Ashadha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Ashlesha and Mula</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">Magha and Revati</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">10</td>
                  <td className="px-4 py-2 text-slate-700">Purva Phalguni and Uttara Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">11</td>
                  <td className="px-4 py-2 text-slate-700">Uttara Phalguni and Purva Bhadrapada</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">12</td>
                  <td className="px-4 py-2 text-slate-700">Hasta and Shatabhisha</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">13</td>
                  <td className="px-4 py-2 text-slate-700">Mrigashira and Dhanishta</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The list above is the one B. V. Raman prints in Muhurtha or Electional Astrology (1948), pages 89 and 90. In his list, Chitra has no partner, so Chitra obstructs none. The older Kalaprakasika (1917), page 76, gives a different table: twelve pairs and one set of three, with Mrigashira, Chitra and Dhanishta as a triad.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              So the two standard tables disagree on Chitra. If one partner is born under Chitra, ask which table your astrologer follows before you accept a Vedha verdict. Vedha is read for freedom from mutual affliction, and a Vedha pair is treated as a reason not to proceed unless an experienced astrologer finds a clear exception.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={poruthamChartsImage}
              alt="Two circular horoscope charts side by side, framed by marigold flowers, showing how two birth charts are compared in porutham matching"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full h-auto"
            />
            <p className="mt-2 text-center text-xs text-slate-500 px-4 pb-3">
              Two birth charts, read porutham by porutham. The stars decide five of the ten, the moon signs decide the rest.
            </p>
          </div>
        </section>

        {/* Section 4: How many poruthams should match */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>The Count out of Ten</span>
            </div>
            <h2 id="how-many-poruthams" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How many poruthams should match
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Thirumana porutham gives a count out of ten, and the count is read in bands. Most families look for at least 6 of 10, with Rajju and Vedha both agreeing. A score of 7 or more is a strong match. The bands below are the ones Tamil sources use most often.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Score bands out of ten and how each one is read</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Score out of 10</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Reading</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Medium, can marry with preparation</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Good, marry without doubt</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Very good, a happy married life</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">Excellent, the best in every way</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">10</td>
                  <td className="px-4 py-2 text-slate-700">Perfect, called Sami nilai</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Some calculators give half marks for acceptable poruthams, so you may see scores like 6.5. On that scale, 7 or more with Rajju and Vedha clear is uthamam (good), 5 to 6.5 is madhyamam (average), and below 5 is low.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The number alone is not the whole story. A score of 10 with Rajju dosha still needs care, while a score of 6 with a very strong seventh house can turn out well. The full horoscope review is what turns the count into a decision.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Only about 4 percent of all star-pada pairs reach 8 or more, when you count over all 11,664 ordered nakshatra-pada combinations. About 59 percent reach 6 or more, and about 22 percent reach 7 or more. A high score is genuinely rare, which is why families treat 8 and above as a strong result rather than an everyday one.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={poruthamWeddingImage}
              alt="Bride and groom seated under jasmine garlands with brass lamps at a traditional South Indian wedding"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full h-auto"
            />
            <p className="mt-2 text-center text-xs text-slate-500 px-4 pb-3">
              Porutham matching is read before a Tamil wedding is fixed, so families can see whether the two charts agree.
            </p>
          </div>
        </section>

        {/* Section 5: Ten poruthams or twelve */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Ten or Twelve</span>
            </div>
            <h2 id="ten-or-twelve-poruthams" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Ten poruthams or twelve
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Some lists give twelve poruthams instead of ten. The extra two are Nadi and one more. Nadi divides the 27 nakshatras into three groups of nine: Adi, Madhya and Antya.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nadi is read for health and for the health of the children, and the same nadi on both sides is avoided. The twelfth porutham is Varna in most published lists and Virutcham in Tamil tradition. Virutcham is the tree of the nakshatra, read for family growth and prosperity.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The twelve-count version uses the same minimum: at least 6 of 12, with 8 or more counted as excellent. Rajju, Nadi and Dina are the three that astrologers weigh separately in the twelve-count version, along with whether Chevvai dosham is equal on both sides. The ten-count version is the older and more common one in Tamil Nadu, and the twelve-count version is more common in Kerala. Either way, the ten core checks are the same.
            </p>
          </div>
        </section>

        {/* Section 6: Dosham and dasa beyond the ten */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <ShieldCheck className="w-3.5 h-3.5 text-rose-600" />
              <span>Beyond the Ten</span>
            </div>
            <h2 id="dosham-and-dasa" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Dosham and dasa beyond the ten
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The ten poruthams do not cover everything. Four things sit outside them, and an astrologer checks all four before giving a final opinion. Chevvai dosham, also called Mangal dosha, is the first.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mars in houses 2, 4, 7, 8 or 12 of the chart counts as Chevvai dosham. If both partners have it, it cancels, a rule called dosha nivrithi. If only one has it, the astrologer weighs its strength against the other poruthams.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rahu-Ketu dosham is the second. Papasamyam is the third: it asks whether the malefic planet positions match between the two charts, so that neither chart is much heavier than the other. Dasa sandhi is the fourth: both partners mahadasha changing around the same time after the marriage.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That period is avoided because it brings change to both people at once. These four are why a porutham calculator result is a starting point, not a final verdict.
            </p>
          </div>
        </section>

        {/* Section 7: Porutham vs North Indian guna milan */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Moon className="w-3.5 h-3.5 text-indigo-600" />
              <span>South vs North</span>
            </div>
            <h2 id="porutham-vs-guna-milan" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Thirumana porutham vs North Indian guna milan
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Thirumana porutham is the South Indian system, and North India uses a different one called guna milan or Ashtakoota. Both compare the two Moons, but they count differently. The table below sets out the main differences.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">How porutham and North Indian guna milan differ</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Feature</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Thirumana porutham</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">North Indian guna milan</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Number of checks</td>
                  <td className="px-4 py-2 text-slate-700">10 equal checks</td>
                  <td className="px-4 py-2 text-slate-700">8 kootas, 36 points</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Read from</td>
                  <td className="px-4 py-2 text-slate-700">Birth stars and Moon signs</td>
                  <td className="px-4 py-2 text-slate-700">Moon sign and nakshatra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Scoring</td>
                  <td className="px-4 py-2 text-slate-700">Each check passes or fails</td>
                  <td className="px-4 py-2 text-slate-700">Weighted points per koota</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Usual minimum</td>
                  <td className="px-4 py-2 text-slate-700">6 of 10, Rajju and Vedha must agree</td>
                  <td className="px-4 py-2 text-slate-700">18 of 36</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Source text</td>
                  <td className="px-4 py-2 text-slate-700">Prasna Marga, chapter 21</td>
                  <td className="px-4 py-2 text-slate-700">Brihat Parashara Hora Shastra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Region</td>
                  <td className="px-4 py-2 text-slate-700">Tamil Nadu, Kerala, Karnataka, Andhra</td>
                  <td className="px-4 py-2 text-slate-700">North India</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The overlap is real: Dina matches the Tara koota, Gana matches the Gana koota, Yoni matches the Yoni koota and Nadi matches the Nadi koota. The difference is the counting. Porutham gives each check one equal vote, while guna milan weights the kootas, so Gana alone is worth 6 of the 36 points and Nadi is worth 8.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Kerala text Prasna Marga names only five main poruthams, Rasi, Rasi Adhipathi, Vasya, Mahendra and Yoni, not all ten. For the North Indian side, see{' '}
              <a
                href="/kundali-matching/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali-matching/');
                }}
                className="text-amber-700 hover:underline font-semibold"
              >
                kundali matching
              </a>
              , which explains the eight kootas and the 36-point scale.
            </p>
          </div>
        </section>

        {/* Section 8: Porutham by date of birth, by name, and online */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              <span>Three Ways to Check</span>
            </div>
            <h2 id="porutham-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Porutham by date of birth, by name, and online
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              There are three ways people check porutham, and they are not equal. The first is natchathira porutham, which uses only the two birth stars. It is a quick first screen: most of the ten poruthams use the stars, so a star-only check gives a good early answer. But it is not enough on its own, because Rasi, Rasi Adhipathi and Vasya need the Moon signs, and dosham and dasa need the full chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The second way is the full jathagam porutham, which uses the birth date, time and place for both people. This is the porutham for marriage Tamil families have checked for generations. It gives the star, the sign, the lagna and the planet positions, and it is the only way to check dosham and dasa properly. Many people search for thirumana porutham in tamil by date of birth, and that search is really asking for this full version, done in Tamil.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The third way is peyar porutham, also called name porutham. It uses the first letter of the name, or the numerology of the name, to suggest a general fit. It is for fun and a first look only, and it is never enough for a marriage decision.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A name can be changed, but the birth time and the birth star cannot. So a good name porutham means little on its own, and a poor one means even less. Jodi porutham is another name for the same star check, jodi meaning the pair, and it is the same ten poruthams under a shorter name.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The online route is the fastest of the three. A thirumana porutham calculator online takes the two birth details and returns all ten poruthams at once, usually free and without a login. Tamil jathagam porutham sites and online jathagam porutham tools both work the same way.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In Kerala the same ten checks are called jathaka porutham, and Malayalam free calculators list them under that name. You will also see the word spelled jathaga porutham and jadhaga porutham in search results, and all three spellings point to the same check. Use the online result as a first screen, then take the full charts to an astrologer for the dosham and dasa review.
            </p>
          </div>
        </section>

        {/* Section 9: Benefits and limits of porutham */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              <span>Benefits and Limits</span>
            </div>
            <h2 id="benefits-and-limits" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Benefits and limits of porutham
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Porutham gives a family a shared language for a big decision. The ten checks turn a vague feeling about a match into ten clear answers, and the count out of ten is easy to compare across proposals. It also surfaces problems early: a Rajju or Vedha failure is caught before the wedding, not after it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The limits are just as real. Porutham reads only the Moon star and sign, so it says nothing about character, values or how the two people treat each other. A good count does not guarantee a good marriage, and a low count does not doom one. The check is a starting point for a conversation, not a verdict on two people.
            </p>
          </div>
        </section>

        {/* Section 10: Common mistakes */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Common Mistakes</span>
            </div>
            <h2 id="common-mistakes" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Common mistakes
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Families make the same few mistakes when they read a porutham result. Avoiding them matters more than getting a high score.
            </p>
          </div>
          <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Trusting only the ten poruthams and skipping dosham, dasa and the seventh house.</li>
            <li>Trusting only the online score and never showing the full charts to an astrologer.</li>
            <li>Rejecting a match on a low count without checking whether Rajju and Vedha agree.</li>
            <li>Changing the birth time or the birth details to make the porutham pass.</li>
            <li>Relying on one astrologer opinion alone, without a second reading for a big decision.</li>
            <li>Treating name porutham as a marriage check, when it is only a first look.</li>
          </ul>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              If the match is for a love marriage, the families still check porutham in most Tamil households, but the conversation is different: the couple is already chosen, so the check becomes a way to spot problems early rather than a way to pick a partner. The{' '}
              <a
                href="/love-or-arranged-marriage-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-or-arranged-marriage-calculator/');
                }}
                className="text-amber-700 hover:underline font-semibold"
              >
                love or arranged marriage
              </a>{' '}
              calculator can help you think through that choice, and the porutham result sits alongside it rather than above it.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="porutham" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} preferredSlugs={['love-compatibility-by-date-of-birth', 'how-love-calculator-works']} />
        <FAQSection faqs={faqs} />
      </div>
    </div>
  );
};
