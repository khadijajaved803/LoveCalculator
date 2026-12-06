import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { ZodiacCompatibilityTool } from '../components/ZodiacCompatibilityTool';
import {
  Heart,
  BookOpen,
  Compass,
  Layers,
  Scale,
  Sparkles,
  Users,
  Moon,
  ShieldCheck,
  AlertCircle,
  Calendar,
  Gem,
} from 'lucide-react';
import compatFireAirImage from '../assets/images/love-compatibility-by-zodiac-sign-fire-air.webp';
import compatWheelImage from '../assets/images/love-compatibility-by-zodiac-sign-wheel.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const LoveCompatibilityZodiacPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'Which zodiac signs are the most compatible?',
      answer:
        'The most compatible pairs in zodiac sign compatibility are the ones every list agrees on: Cancer and Scorpio, Taurus and Virgo, Aries and Leo, Gemini and Libra, and Leo and Sagittarius. These pairs share an element or complement each other\'s element, and they sit at a trine or sextile angle on the wheel. Cross-element matches like Taurus and Cancer and Capricorn and Scorpio also rank among the strongest, because earth and water balance each other.',
    },
    {
      question: 'Can two incompatible zodiac signs have a successful relationship?',
      answer:
        'Yes. A hard match in the chart means the pair needs more translation, not that it cannot work. Aries and Cancer, Taurus and Aquarius, Gemini and Virgo, and Leo and Scorpio are the most often named difficult pairs, and each one has a clear friction point: different speeds, different needs, or different ways of deciding. Couples in these pairs succeed when they name the friction early and respect the difference instead of trying to remove it.',
    },
    {
      question: 'What is the difference between zodiac compatibility and kundli matching?',
      answer:
        'Zodiac compatibility reads two Sun signs from the Western tropical zodiac. Kundli matching reads two Moon signs and birth nakshatras from the Vedic sidereal zodiac and scores the pair out of 36 gunas. The Western chart is a quick read from two birth dates. Kundli matching is a marriage check that needs the full birth details, and it is the system most Indian families use before a wedding.',
    },
    {
      question: 'Which zodiac signs make the best marriage partners?',
      answer:
        'The three names that come up most often are Taurus, Cancer and Libra. Taurus is valued for steadiness, Cancer for emotional care, and Libra for fairness in partnership. The best sign to marry is the one whose energy and values complement yours, so read the marriage section above against your own sign before deciding.',
    },
    {
      question: 'Does zodiac compatibility work for friendship?',
      answer:
        'Yes, and the same chart applies. Same-element pairs make the easiest friends, because they share a temperament and enjoy the same things. Aries and Gemini, Taurus and Virgo, Gemini and Libra, Cancer and Pisces, Leo and Sagittarius, and Virgo and Capricorn are the pairs that come up most often as strong friendships. A pair that struggles as lovers can thrive as friends, because friendship asks less of the same differences.',
    },
    {
      question: 'What is the least compatible zodiac sign?',
      answer:
        'No single sign is the least compatible, because compatibility is always between two signs, not a property of one. The hardest pairs in the chart are Aries and Cancer, Taurus and Aquarius, Gemini and Virgo, and Leo and Scorpio. Each one pairs signs with clashing elements and a shared modality, so the friction has a clear cause and a clear fix.',
    },
    {
      question: 'How do you find your zodiac sign from your birth date?',
      answer:
        'Match your birth month and day to the dates in the compatibility chart above. Aries runs 21 March to 19 April, Taurus 20 April to 20 May, and so on through Pisces, 19 February to 20 March. If you were born on a boundary day, check the exact sign from your birth date and time, because the Sun enters a sign about a day earlier or later depending on the year.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Love Compatibility by Zodiac Sign',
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
        title="Zodiac Sign Compatibility Chart: Best Matches | Calculate Love"
        description="Zodiac sign compatibility chart, best matches for all 12 signs, star sign love, friendship and calculator test."
        canonicalPath="/love-compatibility-by-zodiac-sign/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Astrology', href: '/astrology/' },
          { label: 'Love Compatibility by Zodiac Sign', href: '/love-compatibility-by-zodiac-sign/' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
          <Heart className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
          <span>Star Sign Compatibility Chart · Calculator &amp; Test</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Zodiac Sign Compatibility: Chart and Best Matches for All 12 Signs
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Zodiac sign compatibility compares two Sun signs and rates how well they get on in love, marriage and friendship. It reads each sign&apos;s element, its modality and the angle between the two signs on the zodiac wheel, then turns those three facts into a best match, a hard match, or something in between. The method is old, simple, and the same on every site that uses it, which is why the same pairs keep topping every list.
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance mt-3">
          The short answer in zodiac sign compatibility is that same-element pairs and complementary-element pairs rate highest: fire with air, earth with water, and any sign with its own element.{' '}
          <a href="#compatibility-chart" className="text-indigo-600 hover:underline font-semibold">
            See the full compatibility chart
          </a>{' '}
          for every pairing of the 12 signs, with the best and hardest match for each one.
        </p>
      </div>

      {/* Tool Component at the Top */}
      <div className="w-full mb-16">
        <ZodiacCompatibilityTool onNavigate={onNavigate} />
      </div>

      {/* Article Sections */}
      <div className="mt-12 space-y-12">
        {/* Section 1: What it is */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Basics</span>
            </div>
            <h2 id="what-is-zodiac-sign-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What is zodiac sign compatibility
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac sign compatibility is the traditional way of judging how two people fit together from their birth dates alone. Each person has a Sun sign, the sign the Sun was in on the day they were born, and the two signs are compared for shared temperament, communication style and emotional needs. A star sign compatibility reading is the same thing under a different name: star sign is the British term for Sun sign, and the method does not change.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac sign compatibility works from one placement per person. It does not read the Moon, the rising sign, or any planet, and it does not need a birth time. That is both its appeal and its limit. Two people can share a Sun sign and still argue about everything, because the Sun sign is only the core identity, while daily moods, needs and habits come from the rest of the chart.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The comparison rests on three facts about each sign. The first is its element: fire, earth, air or water. The second is its modality: cardinal, fixed or mutable. The third is the angle between the two signs on the wheel, measured in steps of 30 degrees.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Together these three facts place every pair on a scale from easy to hard, and they explain why the same pairs appear at the top of every compatibility list.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrologers have used this system for centuries, and it is the system behind every compatibility chart, calculator and test on the internet today. The names change, but the rules do not. A fire sign with an air sign is rated high on every list, and a fire sign with a water sign is rated low, because the rules behind those ratings are the same rules this article explains.
            </p>
          </div>
        </section>

        {/* Section 2: How zodiac compatibility works (dark) */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Step by Step
            </span>
            <h2 id="how-zodiac-compatibility-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              How zodiac compatibility works
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The core idea behind zodiac sign compatibility is the angle between two signs on the zodiac wheel. The wheel has 12 signs, each covering a 30 degree sector, so the distance between any two signs is a multiple of 30 degrees. Astrologers read that distance as an aspect, and each aspect has a traditional meaning.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A trine, 120 degrees apart, is the easiest angle. A sextile, 60 degrees apart, is cooperative. A square, 90 degrees apart, brings friction. An opposition, 180 degrees apart, pulls two people toward balance or toward a tug of war.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The five major aspects were defined by Ptolemy in Tetrabiblos in the 2nd century CE: conjunction at 0 degrees, sextile at 60, square at 90, trine at 120 and opposition at 180. The quincunx at 150 degrees is a minor aspect, read as an awkward fit that needs constant adjusting.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              These angles are not decorative. A trine always joins two signs of the same element, which is why trine pairs feel familiar. A square always joins two signs of the same modality, which is why square pairs share a drive but pull in different directions.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              There are 78 possible pairings of 12 signs, counting same-sign pairs. No two signs share both the same element and the same modality, so every pairing has a distinct combination of the two. That structure is what lets one simple rule rate all 78 pairs, and it is why a compatibility chart can be built from the wheel alone, without memorising a separate verdict for each pair.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The element and the modality do the same work from two directions. The element describes temperament: fire is bold, earth is steady, air is social, water is emotional. The modality describes how a sign acts: cardinal signs start things, fixed signs sustain them, mutable signs adapt.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              A pair that shares an element understands each other easily. A pair with complementary elements, fire with air or earth with water, balances each other. A pair with clashing elements, fire with water or earth with air, has to work harder.
            </p>
          </div>
        </section>

        {/* Section 3: The four elements */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Layers className="w-3.5 h-3.5 text-rose-600" />
              <span>Elements</span>
            </div>
            <h2 id="four-elements" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The four elements
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The four elements are the fastest way to read any pairing. Find the two elements in the table below and you have the first half of the verdict before you look at anything else.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The four elements, their signs, traits, and the elements they pair best with</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Signs</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Traits</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pairs best with</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Leo, Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Bold, energetic, spontaneous</td>
                  <td className="px-4 py-2 text-slate-700">Fire, Air</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Virgo, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Grounded, practical, loyal</td>
                  <td className="px-4 py-2 text-slate-700">Earth, Water</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Libra, Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Social, curious, communicative</td>
                  <td className="px-4 py-2 text-slate-700">Air, Fire</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Scorpio, Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Intuitive, emotional, protective</td>
                  <td className="px-4 py-2 text-slate-700">Water, Earth</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={compatFireAirImage}
              alt="A fire sign lion and an air sign figure facing each other under a starry sky, illustrating love compatibility by zodiac sign"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full h-auto"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500 pb-2">
              Fire and air are the liveliest pairing on the chart, air feeds fire, and the pair rarely gets bored.
            </figcaption>
          </figure>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Element pairing is the first rule of zodiac sign compatibility, and it follows a simple image: air feeds fire, and water nourishes earth. Fire with air is the classic high-energy match, because air gives fire room to burn. Earth with water is the classic steady match, because water softens earth&apos;s caution and earth gives water a container. Same-element pairs share a temperament, so they understand each other with little explaining.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The hard element pairs are fire with water and earth with air. Fire wants speed and drama, while water wants depth and safety, so the two can feel like they are speaking different languages. Earth wants routine and proof, while air wants talk and variety, so the two can frustrate each other over the same ordinary day. These pairs are not doomed, but they ask both people to translate more often, and that is the work the rest of this article describes.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fire with water and earth with air are the pairings that need the most work, because the temperaments pull in opposite directions rather than feeding each other.
            </p>
          </div>
        </section>

        {/* Section 4: Cardinal, fixed and mutable signs */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Scale className="w-3.5 h-3.5 text-amber-600" />
              <span>Modalities</span>
            </div>
            <h2 id="cardinal-fixed-mutable" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Cardinal, fixed and mutable signs
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The three modalities add a second layer to the element reading. Cardinal signs are Aries, Cancer, Libra and Capricorn, and they start things: they lead, initiate and decide. Fixed signs are Taurus, Leo, Scorpio and Aquarius, and they sustain things: they commit, persist and hold the line. Mutable signs are Gemini, Virgo, Sagittarius and Pisces, and they adapt: they adjust, improvise and move with change.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Two signs with the same modality and clashing elements sit 90 degrees apart and form a square, which astrologers read as friction. Aries and Cancer are both cardinal, but fire and water pull in opposite directions, so the pair shares a need to lead and disagrees about how. Two signs with the same modality and complementary elements sit directly opposite each other, 180 degrees apart, and form an opposition. Aries and Libra are both cardinal, fire and air, so the pair shares a drive to start things and balances action with diplomacy.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Two fixed signs in one relationship can be the most stubborn pairing in the zodiac, because neither likes to move first. Two cardinal signs can compete over who decides. Two mutable signs rarely fight over direction, but they can drift, because neither wants to pin the plan down. Knowing the modality of each sign tells you where a pair will stall, and that is often more useful than knowing whether the pair is rated high or low.
            </p>
          </div>
        </section>
        {/* Section 5: Zodiac compatibility chart */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Compass className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Chart</span>
            </div>
            <h2 id="compatibility-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac compatibility chart
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              This zodiac sign compatibility chart rates every sign against the rest of the wheel. Find your sign in the left column, read across for its best matches and its hardest matches, and use the element and modality columns to see why each pairing lands where it does. The chart below rates every pairing of the{' '}
              <a
                href="/zodiac-signs/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/zodiac-signs/');
                }}
                className="text-indigo-600 hover:underline font-semibold"
              >
                twelve zodiac signs
              </a>{' '}
              , so it works as a quick reference for love, marriage and friendship alike.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Compatibility chart for all 12 signs: dates, element, modality, best matches and hardest matches</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Modality</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Best matches</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Hardest matches</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aries</td>
                  <td className="px-4 py-2 text-slate-700">Mar 21 - Apr 19</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Leo, Sagittarius, Gemini</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Capricorn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Taurus</td>
                  <td className="px-4 py-2 text-slate-700">Apr 20 - May 20</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Virgo, Cancer, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Aquarius, Leo</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Gemini</td>
                  <td className="px-4 py-2 text-slate-700">May 21 - Jun 20</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Libra, Aquarius, Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Virgo, Pisces</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Cancer</td>
                  <td className="px-4 py-2 text-slate-700">Jun 21 - Jul 22</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Scorpio, Pisces, Taurus</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Libra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Leo</td>
                  <td className="px-4 py-2 text-slate-700">Jul 23 - Aug 22</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Sagittarius, Aries, Gemini</td>
                  <td className="px-4 py-2 text-slate-700">Scorpio, Taurus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Virgo</td>
                  <td className="px-4 py-2 text-slate-700">Aug 23 - Sep 22</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Capricorn, Cancer</td>
                  <td className="px-4 py-2 text-slate-700">Sagittarius, Gemini</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Libra</td>
                  <td className="px-4 py-2 text-slate-700">Sep 23 - Oct 22</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Aquarius, Leo</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Capricorn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">Oct 23 - Nov 21</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Pisces, Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Leo, Aquarius</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Sagittarius</td>
                  <td className="px-4 py-2 text-slate-700">Nov 22 - Dec 21</td>
                  <td className="px-4 py-2 text-slate-700">Fire</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Leo, Libra</td>
                  <td className="px-4 py-2 text-slate-700">Virgo, Pisces</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Capricorn</td>
                  <td className="px-4 py-2 text-slate-700">Dec 22 - Jan 19</td>
                  <td className="px-4 py-2 text-slate-700">Earth</td>
                  <td className="px-4 py-2 text-slate-700">Cardinal</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Virgo, Scorpio</td>
                  <td className="px-4 py-2 text-slate-700">Aries, Libra</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Aquarius</td>
                  <td className="px-4 py-2 text-slate-700">Jan 20 - Feb 18</td>
                  <td className="px-4 py-2 text-slate-700">Air</td>
                  <td className="px-4 py-2 text-slate-700">Fixed</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Sagittarius, Aries</td>
                  <td className="px-4 py-2 text-slate-700">Taurus, Cancer</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-semibold text-slate-900">Pisces</td>
                  <td className="px-4 py-2 text-slate-700">Feb 19 - Mar 20</td>
                  <td className="px-4 py-2 text-slate-700">Water</td>
                  <td className="px-4 py-2 text-slate-700">Mutable</td>
                  <td className="px-4 py-2 text-slate-700">Cancer, Scorpio, Taurus</td>
                  <td className="px-4 py-2 text-slate-700">Gemini, Sagittarius</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure className="rounded-2xl overflow-hidden border border-slate-200">
            <img
              src={compatWheelImage}
              alt="A zodiac compatibility wheel with the twelve signs arranged around a heart"
              width="1200"
              height="1200"
              loading="lazy"
              className="w-full h-auto"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500 pb-2">
              The wheel puts every sign against every other sign; the tool above reads any pair on it.
            </figcaption>
          </figure>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Read the chart by the angle rule, not by memory. A best match in the table is usually a trine or a sextile: the two signs sit 120 or 60 degrees apart, share an element, or complement each other&apos;s element. A hardest match is usually a square or a quincunx: the two signs sit 90 or 150 degrees apart and share nothing in element or modality. The same-sign pairing is a conjunction, two people with the same sign, and it reads as intense and familiar rather than easy, because neither partner brings the outside view the other lacks.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The dates in the chart are the standard tropical dates used by Western astrology. A birthday on the boundary day can belong to either side depending on the year, because the Sun enters a sign about a day earlier or later from year to year. If you were born on 20 March, 21 April, or any other cusp date, check your exact sign from your birth date and time rather than trusting the table alone.
            </p>
          </div>
        </section>

        {/* Section 6: Best matches for each zodiac sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              <span>Sign by Sign</span>
            </div>
            <h2 id="best-matches-each-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Best matches for each zodiac sign
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The strongest pairings in zodiac sign compatibility are the ones every list agrees on, and the chart above shows them at a glance. The sections below give each sign its best three matches and its hardest two, with the reason each pairing works or strains. Read your own sign first, then your partner&apos;s, because the two readings together describe the pair better than either one alone. One surprise in the list is Capricorn with Cancer: the two sit 180 degrees apart, yet astrologers rate them highly, and the celebrity example is Deepika Padukone with Ranveer Singh.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Aries (March 21 - April 19)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aries pairs best with Leo, Sagittarius and Gemini. Leo matches Aries fire for fire, and the two push each other toward bigger plans without either one feeling held back. Sagittarius shares the love of adventure and gives Aries room to roam, so the pair rarely feels fenced in. Gemini brings talk and play, and the conversation keeps Aries engaged long after the first spark.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aries struggles most with Cancer and Capricorn. Cancer&apos;s need for reassurance can feel slow to Aries, who moves fast and speaks plainly. Capricorn&apos;s caution can feel like a brake, and both signs are cardinal, so they compete over who decides.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Taurus (April 20 - May 20)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Taurus pairs best with Virgo, Cancer and Capricorn. Virgo shares the earth sign love of doing things well, and the two build a steady home life on small kept promises. Cancer brings warmth that softens Taurus without threatening its need for security, and the pair agrees on what a good evening looks like. Capricorn shares the long view, and the two understand ambition as something you build, not something you announce.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Taurus struggles most with Aquarius and Leo. Aquarius wants change and experiment, which unsettles a sign that trusts routine. Leo wants attention and drama, which can feel loud to Taurus, and both are fixed signs, so neither gives ground easily in a disagreement.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Gemini (May 21 - June 20)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Gemini pairs best with Libra, Aquarius and Sagittarius. Libra shares the air sign love of talk, culture and company, and the two rarely run out of things to say. Aquarius meets Gemini on the level of ideas, and the pair respects each other&apos;s independence without keeping score. Sagittarius sits opposite Gemini on the wheel, and the opposition works here: Sagittarius adds depth and direction to Gemini&apos;s curiosity.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Gemini struggles most with Virgo and Pisces. Virgo wants precision and order, which can feel like a cage to a sign that wants variety. Pisces wants emotional depth, and Gemini&apos;s quick, light touch can read as distance to a sign that feels everything deeply.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Cancer (June 21 - July 22)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cancer pairs best with Scorpio, Pisces and Taurus. Scorpio matches Cancer&apos;s emotional depth and adds a loyalty that Cancer trusts, and the two understand privacy without having to explain it. Pisces shares the water sign sensitivity and adds imagination, so the pair builds an emotional world together. Taurus gives Cancer the steadiness it craves, and Cancer gives Taurus the affection it rarely asks for.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cancer struggles most with Aries and Libra. Aries moves fast and speaks bluntly, which can bruise a sign that needs gentleness. Libra wants harmony through talk and social ease, while Cancer wants closeness through quiet and home, and the two can miss each other&apos;s signals.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Leo (July 23 - August 22)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sagittarius, Aries and Gemini are Leo&apos;s closest matches. Sagittarius shares the fire sign love of the grand gesture, and the pair keeps each other entertained for years. Aries matches Leo&apos;s boldness and admires it rather than competing with it, which is the one thing Leo needs from a partner. Gemini keeps Leo laughing and thinking, and the air sign&apos;s lightness stops Leo&apos;s drama from turning heavy.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A Leo star sign compatibility chart puts Leo with Aries and Sagittarius at the top, and with Scorpio and Taurus at the bottom. Scorpio&apos;s intensity can turn into a contest over control, because both are fixed signs. Taurus wants quiet and routine, which can feel dull to a sign that lives for the spotlight.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Virgo (August 23 - September 22)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Taurus, Capricorn and Cancer are Virgo&apos;s closest matches. Taurus shares the earth sign respect for craft and patience, and the two agree that a job worth doing is worth doing properly. Capricorn shares the long view and the work ethic, so the pair builds without drama. Cancer brings warmth that softens Virgo&apos;s criticism, and Virgo brings order that steadies Cancer&apos;s moods.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Virgo struggles most with Sagittarius and Gemini. Sagittarius wants freedom and big ideas, which can feel careless to a sign that notices every detail. Gemini wants variety and speed, and Virgo&apos;s careful pace can feel like a lecture to a sign that hates being corrected.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Libra (September 23 - October 22)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Libra pairs best with Gemini, Aquarius and Leo. Gemini shares the air sign love of conversation and company, and the two make a social life look effortless. Aquarius shares Libra&apos;s love of ideas and fairness, and the pair agrees on principles before it agrees on plans. Leo brings warmth and drama that Libra enjoys, and Libra brings the diplomacy that keeps Leo&apos;s pride from turning into a fight.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Libra struggles most with Cancer and Capricorn. Cancer wants emotional closeness and home, while Libra wants balance through people and talk, and the two can feel lonely in the same room. Capricorn wants results and structure, which can feel rigid to a sign that weighs every side before deciding.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Scorpio (October 23 - November 21)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scorpio pairs best with Cancer, Pisces and Capricorn. Cancer matches Scorpio&apos;s depth and adds a gentleness that Scorpio rarely shows first, and the trust between them builds slowly and holds. Pisces shares the water sign intuition and meets Scorpio&apos;s intensity without flinching. Capricorn brings a steadiness that Scorpio respects, and the two agree that loyalty is proved, not promised.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scorpio struggles most with Leo and Aquarius. Leo wants to be seen, while Scorpio wants to be private, and both are fixed signs, so the contest over control can run for years. Aquarius wants freedom and ideas, which can feel cold to a sign that measures love in depth and attention.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Sagittarius (November 22 - December 21)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sagittarius pairs best with Aries, Leo and Libra. Aries shares the fire sign love of the chase, and the two keep each other moving toward the next horizon. Leo shares the appetite for grand plans and big laughs, and neither sign likes to stay still. Libra adds balance and charm, and the air sign&apos;s diplomacy softens Sagittarius&apos;s bluntness without dulling it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sagittarius struggles most with Virgo and Pisces. Virgo wants detail and order, which can feel like a cage to a sign that wants the open road. Pisces wants tenderness and emotional care, and Sagittarius&apos;s straight talk can land harder than it means to.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Capricorn (December 22 - January 19)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Capricorn pairs best with Taurus, Virgo and Scorpio. Taurus shares the earth sign patience and the belief that a good life is built, not found. Virgo shares the respect for craft, and the two agree on standards without having to negotiate them. Scorpio brings depth and loyalty that Capricorn trusts, and the pair keeps its promises to each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Capricorn struggles most with Aries and Libra. Aries wants to leap, while Capricorn wants to plan, and both are cardinal signs, so the question of who leads never quite settles. Libra wants harmony through compromise, while Capricorn wants decisions through proof, and the two can talk past each other for months.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Aquarius (January 20 - February 18)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aquarius pairs best with Gemini, Sagittarius and Aries. Gemini shares the air sign love of ideas, and the two can talk for hours without either one needing constant reassurance. Sagittarius shares the love of freedom and the future, and the pair agrees that a relationship should make life bigger, not smaller. Aries brings bold action that turns Aquarius&apos;s ideas into plans, and the two rarely bore each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aquarius struggles most with Taurus and Cancer. Taurus wants routine and predictability, which can feel like a cage to a sign that lives for the new. Cancer wants closeness and nesting, while Aquarius wants space and the wider world, and the two can feel like they live in different houses.
            </p>
          </div>

          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-6">Pisces (February 19 - March 20)</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cancer, Scorpio and Taurus are Pisces&apos; closest matches. Cancer shares the water sign depth and builds a home life that feels safe to both. Scorpio matches Pisces intensity and adds a honesty that Pisces trusts, and the two understand each other without long explanations. Taurus gives Pisces the ground it needs, and Pisces gives Taurus the warmth and imagination it rarely finds elsewhere.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pisces struggles most with Gemini and Sagittarius. Gemini&apos;s quick, light energy can feel emotionally distant to a sign that wants depth, and Gemini can feel weighed down by Pisces intensity. Sagittarius&apos;s blunt honesty can bruise gentle Pisces, and the two often end up on different wavelengths about what matters.
            </p>
          </div>
        </section>
        {/* Section 7: Best zodiac matches for love */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Heart className="w-3.5 h-3.5 text-rose-600" />
              <span>For Love</span>
            </div>
            <h2 id="best-love-matches" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Best zodiac matches for love
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The strongest love pairs in zodiac sign compatibility are the ones every list agrees on, and they share a pattern: same element, or complementary elements, with a trine or sextile between them. These six pairs sit at the top of the chart, and each one shows a different reason a pairing works.
            </p>
          </div>
          <ul className="max-w-3xl list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Cancer and Scorpio:</strong> two water signs with the deepest emotional bond in the zodiac, built on trust, privacy and loyalty.
            </li>
            <li>
              <strong className="text-slate-900">Taurus and Virgo:</strong> two earth signs that agree on what a good life looks like and build it together without drama.
            </li>
            <li>
              <strong className="text-slate-900">Aries and Leo:</strong> two fire signs with the most visible passion in the zodiac, driven by admiration and shared excitement.
            </li>
            <li>
              <strong className="text-slate-900">Gemini and Libra:</strong> two air signs that talk, laugh and socialise their way through a relationship that never runs dry.
            </li>
            <li>
              <strong className="text-slate-900">Leo and Sagittarius:</strong> two fire signs with a shared love of adventure, grand plans and the next horizon.
            </li>
            <li>
              <strong className="text-slate-900">Taurus and Cancer:</strong> earth with water, the steadiest combination in the chart, where loyalty meets warmth.
            </li>
          </ul>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A love horoscope compatibility reading adds one more layer to these pairs: the Venus and Mars contacts between two charts. In synastry, a Venus contact with the other person&apos;s Mars is read as the classic attraction signal, which is why two signs can look average on the chart and still feel electric in person. The Sun sign chart tells you whether the temperaments fit. Venus and Mars tell you whether the spark is there, and the Moon tells you whether daily life feels easy.
            </p>
          </div>
        </section>

        {/* Section 8: Best zodiac matches for marriage */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Gem className="w-3.5 h-3.5 text-amber-600" />
              <span>For Marriage</span>
            </div>
            <h2 id="best-marriage-matches" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Best zodiac matches for marriage
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Marriage asks for more than romance. It needs trust, shared values, a way of handling money and family, and the patience to grow through the same problems twice. The best zodiac matches for marriage in zodiac sign compatibility are the pairs that combine emotional fit with practical agreement, and they are not always the most passionate pairs on the chart.
            </p>
          </div>
          <ul className="max-w-3xl list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Cancer and Taurus:</strong> emotional depth with steadfast loyalty, a home that feels safe to both partners.
            </li>
            <li>
              <strong className="text-slate-900">Virgo and Capricorn:</strong> two earth signs with a practical, goal-oriented approach to building a life together.
            </li>
            <li>
              <strong className="text-slate-900">Leo and Sagittarius:</strong> passion with a shared love of adventure, so the marriage never settles into routine.
            </li>
            <li>
              <strong className="text-slate-900">Scorpio and Pisces:</strong> two water signs that connect on a deeply emotional and intuitive level.
            </li>
            <li>
              <strong className="text-slate-900">Taurus and Virgo:</strong> the most reliable pair in the chart, where both partners keep small promises every day.
            </li>
            <li>
              <strong className="text-slate-900">Capricorn and Scorpio:</strong> ambition with loyalty, a partnership that treats commitment as something proved, not promised.
            </li>
          </ul>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Brilliant Earth&apos;s FAQ names Taurus, Cancer and Libra as the three signs that come up most often as strong marriage partners across the board. Taurus brings stability and consistency. Cancer brings nurturing and emotional care. Libra brings a focus on partnership, fairness and harmony, and works to keep the relationship balanced.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A couple zodiac compatibility reading for marriage should weigh these qualities alongside the chart, because the sign that makes the best spouse is the one whose values and daily habits fit yours, not the one with the highest score.
            </p>
          </div>
        </section>

        {/* Section 9: Zodiac compatibility for friendship */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>For Friendship</span>
            </div>
            <h2 id="friendship-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac compatibility for friendship
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac sign compatibility also covers friendship, and the rules are the same: same-element pairs make the easiest friends, because they share a temperament and rarely need to explain themselves. A horoscope friendship compatibility chart reads the same element and angle rules as the love chart, and the best friendship pairs are often the same pairs that top the love list.
            </p>
          </div>
          <ul className="max-w-3xl list-disc pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-slate-900">Aries and Gemini:</strong> energy with curiosity, a friendship full of plans, jokes and new ideas.
            </li>
            <li>
              <strong className="text-slate-900">Taurus and Virgo:</strong> two earth signs that enjoy doing things well together, from cooking to building.
            </li>
            <li>
              <strong className="text-slate-900">Gemini and Libra:</strong> two air signs that never run out of conversation and genuinely enjoy each other&apos;s company.
            </li>
            <li>
              <strong className="text-slate-900">Cancer and Pisces:</strong> two water signs that understand each other&apos;s feelings without long explanations.
            </li>
            <li>
              <strong className="text-slate-900">Leo and Sagittarius:</strong> two fire signs that turn every outing into an adventure.
            </li>
            <li>
              <strong className="text-slate-900">Virgo and Capricorn:</strong> two earth signs that respect each other&apos;s work and keep each other&apos;s secrets.
            </li>
          </ul>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology friendship compatibility is worth checking separately from love, because a pair that struggles as lovers can thrive as friends. Aries and Sagittarius, for example, make a restless couple when both want to lead, but an excellent friendship when the pressure to commit is gone. The friendship reading asks a simpler question than the love reading: do these two enjoy the same things, talk the same way, and forgive each other&apos;s faults without keeping score.
            </p>
          </div>
        </section>

        {/* Section 10: Go beyond your sun sign */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <Moon className="w-3.5 h-3.5 text-purple-600" />
              <span>Beyond the Sun Sign</span>
            </div>
            <h2 id="beyond-sun-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Go beyond your sun sign
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Zodiac sign compatibility by Sun sign alone is only the first layer. A full birth chart has ten planets, a rising sign and twelve houses, and each one adds a voice to the relationship. Synastry is the name for comparing two whole charts, and it reads the angles between one person&apos;s planets and the other&apos;s. The table below lists the placements that carry the most weight in love.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The chart placements that carry the most weight in love, and why each one matters</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Placement</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it shows</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Why it matters for compatibility</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                  <td className="px-4 py-2 text-slate-700">Core identity, ego, life purpose</td>
                  <td className="px-4 py-2 text-slate-700">Whether the two people want the same kind of life</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                  <td className="px-4 py-2 text-slate-700">Emotional needs, attachment style</td>
                  <td className="px-4 py-2 text-slate-700">Whether daily life together feels safe and easy</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 text-slate-700">How you love, what you value</td>
                  <td className="px-4 py-2 text-slate-700">Whether affection is given and received the same way</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 text-slate-700">Desire, drive, conflict style</td>
                  <td className="px-4 py-2 text-slate-700">Whether attraction is strong and arguments stay fair</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Rising sign</td>
                  <td className="px-4 py-2 text-slate-700">First impression, approach to life</td>
                  <td className="px-4 py-2 text-slate-700">How the two people meet the world together</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The Moon is the placement most astrologers check first after the Sun. The Moon describes emotional needs and what makes someone feel safe, and Moon harmony often feels like home.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Venus governs affection and taste, and a Venus contact with the other person&apos;s Mars is read as natural attraction. Mars rules desire and how you handle friction, so Mars contacts show whether the chemistry survives a disagreement. The rising sign shows how someone approaches life and how others first see them, and it sets the Descendant, the sign of the partner you tend to attract.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An astrology compatibility birth chart reading needs the exact birth time and birthplace, not just the date. Shifting the clock by a few hours can change the Moon sign or the rising sign entirely, and without a birth time the ascendant, the houses and sometimes the Moon sign are uncertain. A free{' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-indigo-600 hover:underline font-semibold"
              >
                birth chart calculator
              </a>{' '}
              on this site casts the full chart from your birth details, and it is the step to take when the Sun sign chart leaves questions open.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Two people born on the same day share a Sun sign but can have different Moon signs and rising signs, because the Moon changes sign about every 2.25 days and the rising sign changes about every two hours. That is why twins, born minutes apart, can have different charts, and why two people with the same birthday can feel like different people in a relationship.
            </p>
          </div>
        </section>
        {/* Section 11: Zodiac compatibility and kundli matching */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Moon className="w-3.5 h-3.5 text-rose-600" />
              <span>The Vedic Check</span>
            </div>
            <h2 id="kundli-matching" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Zodiac compatibility and kundli matching
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Western zodiac sign compatibility and Vedic kundli matching answer the same question from two different systems. Western astrology reads the Sun sign from the tropical zodiac, fixed to the seasons. Vedic astrology reads the Moon sign, called the rashi, from the sidereal zodiac, fixed to the stars. The two zodiacs sit about 24 degrees apart in 2026, so a person&apos;s Vedic sign is often one sign earlier than their Western Sun sign, and the match can come out differently in each system.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Kundli matching, also called Guna Milan, scores a pair out of 36 gunas across eight kootas. The table below lists each koota with its points and what it measures.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">The eight kootas of Guna Milan, their points, and what each one checks</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Koota</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Points</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">What it checks</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Varna</td>
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Spiritual and vocational temperament</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Vashya</td>
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Mutual attraction and who accommodates whom</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Tara</td>
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Health, longevity and mutual destiny</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Yoni</td>
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Physical and intimate compatibility</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Graha Maitri</td>
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Mental affinity between the Moon sign lords</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Gana</td>
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Behavioural temperament and lifestyle rhythm</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Bhakoot</td>
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Emotional joy, family prosperity and wealth</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Nadi</td>
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Health, heredity and healthy progeny</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A score of 18 out of 36 is the classical minimum for marriage approval, with 18 to 24 read as acceptable, 25 to 32 as good, and 33 to 36 as excellent. The number alone does not settle the match. Bhakoot and Nadi together hold 15 of the 36 points, more than 40 percent of the total, so a score of 24 with a zero on Nadi is treated with more caution than a score of 20 that keeps all 15 Bhakoot and Nadi points. A full{' '}
              <a
                href="/kundali-matching/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/kundali-matching/');
                }}
                className="text-indigo-600 hover:underline font-semibold"
              >
                kundali matching
              </a>{' '}
              reading looks at the whole chart, not just the total, and that is the honest way to read it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Vedic astrology is also the system most Indian families mean when they ask for a horoscope match. In Telugu-speaking homes, families often look up horoscope compatibility in Telugu before a marriage, and Tamil-speaking families do the same with horoscope compatibility in Tamil, because the match is read in the language the family speaks. The Vedic horoscope and the Hindu astrology tradition behind it both put the Moon first, because the Moon is read as the mind, and the daily horoscope, Sade Sati and kundli matching are all counted from the Moon sign.
            </p>
          </div>
        </section>

        {/* Section 12: Is zodiac compatibility real? */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>The Honest Answer</span>
            </div>
            <h2 id="is-zodiac-compatibility-real" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is zodiac compatibility real?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The honest answer starts with the evidence. In 1985, physicist Shawn Carlson ran a double-blind test of astrology and published it in Nature on 5 December 1985. Astrologers who had helped design the test tried to match natal charts to the correct personality profile, and they chose correctly in 40 of 116 trials, a hit rate of 34 percent against 33 percent for chance. They had predicted at least 50 percent.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A 2009 reanalysis by Suitbert Ertel found a small, marginally significant advantage in the same data and disputed Carlson&apos;s conclusion, while stating that this did not establish astrology empirically. The study tests one claim, that a chart identifies a personality, and it does not test every practice that goes by the name of astrology.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              So does zodiac sign compatibility really work? No controlled test has shown that Sun signs predict how two people will get on, and the evidence on zodiac sign compatibility is the same as the evidence on astrology as a whole: the readings feel accurate far more often than chance would explain, and the measurements do not back the feeling. The gap has a name.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In 1948, psychologist Bertram Forer gave 39 students a personality test, then gave each one the same sketch, taken from a newsstand astrology book, and asked them to rate how well it fitted. The average rating was 4.26 out of 5. The sketch was vague enough to fit almost anyone, and the students read their own lives into it. That is the Barnum effect, and it is why a compatibility reading can feel exact even when its sentences fit almost anyone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The sky itself adds one more honest note. The Sun passes in front of thirteen constellations, including Ophiuchus from about 29 November to 17 December, because the constellations are unequal in size, while the twelve signs are equal 30 degree sectors tied to the seasons. Precession has shifted the constellations by about one sign since the dates were fixed around 2,000 years ago, and NASA made the same point in 2016.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of this changes anyone&apos;s sign, because Western astrology counts seasons, not stars. It does mean the sign names are a calendar, not a map of the sky, and a reader who knows that reads the chart more honestly.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of this makes the chart useless. It makes it a language for talking about a relationship, not a measurement of one. Two people who read their chart together learn what each one needs, where they differ, and what to watch for. That conversation is real, even when the stars are not doing the talking.
            </p>
          </div>
        </section>

        {/* Section 13: When your signs do not match */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>When It Does Not Match</span>
            </div>
            <h2 id="when-signs-do-not-match" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              When your signs do not match
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A low score in zodiac sign compatibility is a starting point, not a verdict. The hardest pairs in the chart are usually squares, two signs 90 degrees apart that share a modality and clash in element, and squares are the angles that push two people to act. Aries and Cancer, for example, share the cardinal drive to lead and disagree about how, so the friction shows up early and clearly. A couple that names the friction can work on it, while a couple that ignores it lets it grow.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The tradition itself says the same thing. Every competitor guide that lists a hard match adds that the pair can work with effort, and the ones that do work usually share something the chart cannot see: respect, honesty and a willingness to translate.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fire and water can work when fire learns to slow down and water learns to speak plainly. Earth and air can work when earth offers proof and air offers patience. The chart tells you where the translation is needed, and the relationship decides whether it happens.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Deepika Padukone and Ranveer Singh are the example competitors cite for a pair the chart calls hard. Deepika, born 5 January 1986, is a Capricorn, and Ranveer, born 6 July 1985, is a Cancer. Capricorn and Cancer sit 180 degrees apart, an opposition of earth and water, and astrologers rate the pair as one of the strongest in the chart, because opposites can complete each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The couple married in 2018, and AstroSage lists them among its celebrity zodiac matches. The lesson is not that oppositions always work. It is that a chart rating is one fact about a pair, and a marriage is many facts.
            </p>
          </div>
        </section>

        {/* Section 14: How to check your zodiac compatibility */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Calendar className="w-3.5 h-3.5 text-indigo-600" />
              <span>How to Check</span>
            </div>
            <h2 id="how-to-check-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to check your zodiac compatibility
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A zodiac sign compatibility test takes a minute, and the steps are the same on every calculator. Follow them in order, and check the result against the chart on this page rather than trusting a single number.
            </p>
          </div>
          <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
            <li>Find your Sun sign from your birth date, using the dates in the chart above.</li>
            <li>Find your partner&apos;s Sun sign the same way, from their birth date.</li>
            <li>Look up the pair in the compatibility chart, and read both signs&apos; sections for the full picture.</li>
            <li>If the result leaves questions open, check the Moon, Venus and rising signs in a full birth chart.</li>
          </ol>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A free astrology compatibility calculator gives the same Sun sign reading with a percentage score, and a horoscope compatibility check by birthdate works the same way: enter two dates, and the tool returns the two signs and a rating. A love compatibility check by name and zodiac sign adds the names as labels only, because the score still comes from the dates. Any free calculator that asks for neither a birth date nor a birth time is only reading Sun signs, and it cannot tell you anything about the Moon, Venus or rising sign.
            </p>
          </div>
        </section>
      </div>

      <div className="mt-12 space-y-10">
        <RelatedTools currentToolId="love-compatibility-by-zodiac-sign" onNavigate={onNavigate} />
        <RelatedArticles onNavigate={onNavigate} />
        <div>
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
            The questions below are the ones readers ask most about zodiac sign compatibility, and the answers point back to the chart and the sections above.
          </p>
          <FAQSection faqs={faqs} />
          <p className="text-sm text-slate-600 leading-relaxed max-w-3xl mt-6">
            Zodiac sign compatibility works best as a starting point for a conversation, not as a verdict on a relationship. Use the chart to find your pair, read both signs, check the Moon and Venus when the Sun signs leave questions open, and let the people in the relationship have the last word.
          </p>
        </div>
      </div>
    </div>
  );
};
