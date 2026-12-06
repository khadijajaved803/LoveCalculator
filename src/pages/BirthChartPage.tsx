import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { BirthChartTool } from '../components/BirthChartTool';
import birthChartWheelImage from '../assets/images/birth-chart-calculator-wheel.webp';
import birthChartCandlelightImage from '../assets/images/birth-chart-calculator-candlelight.webp';
import { Compass, Sparkles, BookOpen, Sun, Moon, Layers, Heart, Calendar, Clock } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const BirthChartPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'Is a birth chart calculator free?',
      answer:
        'Yes. The birth chart calculator on this page is free, with no sign-up and no email address, and your birth details are used only to cast the chart. Other free calculators, including Astro.com and Prokerala, work the same way.',
    },
    {
      question: 'How do I read my birth chart?',
      answer:
        'Read the Sun, Moon and rising sign first, then each planet in its sign and house. The five steps in the reading section above walk through it in order. Those three placements set the frame, so let them lead and the rest of the chart fill in around them.',
    },
    {
      question: 'What is my rising sign?',
      answer:
        'Your rising sign is the zodiac sign that was rising on the eastern horizon at the moment and place you were born. It needs your birth time to the minute and your birthplace. Enter both in the calculator above and the ascendant is the first result it shows.',
    },
    {
      question: 'Is a birth chart the same as a kundli?',
      answer:
        'Yes. Kundli is the Indian name for it. The kundli is the D1 chart, also called Rashi. Vedic practice adds the nakshatra, the divisional charts and the dasha system on top of it.',
    },
    {
      question: 'Is a birth chart the same as numerology?',
      answer:
        'No. Numerology reads numbers from your birth date and name, while a birth chart places the planets in the sky at your birth moment. They share the birth date as an input, and nothing else. A life path number and a Moon sign can both be true at once, because they are two different systems reading two different things.',
    },
    {
      question: 'Can a birth chart really change your life?',
      answer:
        'A birth chart cannot change your life on its own. It can change how you read your life, by naming patterns you had not put into words, and that is the honest limit of what it does. No placement in a chart decides an outcome by itself, and a reading that promises one is overclaiming.',
    },
    {
      question: 'How often should you look at your chart?',
      answer:
        'Look at your birth chart when you have a question it can answer, not on a schedule. The natal chart itself never changes, because it is fixed at your birth moment. What changes is the sky above it: transits, progressions and dasha periods move against the fixed chart, and those are what you check over time.',
    },
    {
      question: 'Do I need my birth time to use a birth chart calculator?',
      answer:
        'You need it for a full chart, with the rising sign, the houses and the divisional charts. Without it, a birth chart calculator still gives your Sun sign and your Moon sign, and it shows every sign the Moon was in that day. If you do not know the time, check your birth certificate or hospital record first, because a guessed time gives a guessed ascendant.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Birth Chart Calculator',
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
        title="Birth Chart Calculator: Free Vedic Natal Chart | Calculate Love"
        description="Birth chart calculator: free Vedic natal chart with lagna, navamsa, houses, shadbala and ascendant."
        canonicalPath="/birth-chart-calculator/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Astrology', href: '/astrology/' },
            { label: 'Birth Chart Calculator', href: '/birth-chart-calculator/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold mb-3">
            <Compass className="w-3.5 h-3.5 text-indigo-600" />
            <span>Natal, Lagna &amp; Divisional Astrological Chart Generator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Birth Chart Calculator
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A birth chart calculator turns three facts, your date, time and place of birth, into a map of the sky at the moment you were born. It places the Sun, the Moon and every planet in a sign and a house. That map is called a birth chart, or a natal chart, and it is the starting point for every reading in both Western and Vedic astrology.
          </p>
        </div>

        {/* Tool Component at the Top */}
        <BirthChartTool onNavigate={onNavigate} />

        {/* Quick answer: below the calculator so the tool sits above the fold */}
        <blockquote className="mb-12 rounded-r-2xl border-l-4 border-indigo-500 bg-indigo-50/70 px-5 py-4 text-left">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Use the{' '}
            <a href="#how-birth-chart-calculator-works" className="text-indigo-600 hover:underline font-semibold">
              birth chart calculator
            </a>{' '}
            at the top of this page: enter your birth date, time and place, and your chart appears in seconds, free and with no sign-up.
          </p>
        </blockquote>

        {/* Article Sections */}
        <div className="mt-12 space-y-12">
          {/* Section 1: What is a birth chart */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                <span>The Basics</span>
              </div>
              <h2 id="what-is-a-birth-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What is a birth chart
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart is a map of the sky at the exact moment and place of your birth. It records where the Sun, Moon and planets stood against the zodiac, divided into twelve houses fixed to your birthplace. Every tradition that gives individual readings works from some version of this calculation. A sun-sign horoscope skips it; a birth chart is the full calculation behind it.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The chart has four building blocks. A planet asks who is speaking, a sign asks in what style, a house asks in which area of life, and an aspect asks how the parts work together. Read one placement by combining all four: Venus in Gemini in the tenth house, trine Saturn, is a different statement from Venus in Gemini alone.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The four building blocks of a birth chart</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Building block</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Question it answers</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Planet</td>
                    <td className="px-4 py-2 text-slate-700">Who is speaking?</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sign</td>
                    <td className="px-4 py-2 text-slate-700">In what style?</td>
                    <td className="px-4 py-2 text-slate-700">Gemini</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">House</td>
                    <td className="px-4 py-2 text-slate-700">In which area of life?</td>
                    <td className="px-4 py-2 text-slate-700">Tenth house</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Aspect</td>
                    <td className="px-4 py-2 text-slate-700">How do the parts work together?</td>
                    <td className="px-4 py-2 text-slate-700">Trine Saturn</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birthday chart is a loose name for the same thing, and a birth chart generator is another name for the tool that draws it. Both mean a chart cast from birth data, not a list of dates. A birth calendar, by contrast, only lists dates and festivals; it places nothing in the sky.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The calculation is astronomy. Given the same birth data and the same house system, two calculators return the same placements, down to the arcminute. What those placements mean is interpretation, and that is where traditions disagree. Keep the two layers apart and the chart stays honest.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <img
                src={birthChartWheelImage}
                alt="Natal birth chart wheel with planets and zodiac symbols on a deep indigo night sky"
                className="w-full h-auto"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-slate-500 text-center">
              Your free online birth chart, drawn as a wheel: the sun, moon and planets placed in the twelve signs.
            </p>
          </section>
          {/* Section 2: How the birth chart calculator works */}
          <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
                Step by Step
              </span>
              <h2 id="how-birth-chart-calculator-works" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
                How the birth chart calculator works
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Birth chart calculator tools work in five steps, and the first three are yours to get right. The rest is arithmetic that no human does by hand any more.
              </p>
            </div>
            <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <li>Enter your birth date, day, month and year.</li>
              <li>Add your birth time, as exact as you can, from your birth certificate or hospital record.</li>
              <li>Type your place of birth. The chart is worked out from your date and time.</li>
              <li>This calculator follows the Vedic system.</li>
              <li>Generate the chart and read the placements table and the wheel.</li>
            </ol>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Behind those steps, a professional birth chart calculator does four things. First, it turns your local birth time into Universal Time using the time zone rules for that place and date, from the IANA time-zone database. Second, it works out the Julian Day for that instant.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Third, it reads the position of each planet from an ephemeris; most professional software uses the Swiss Ephemeris, built by Astrodienst from NASA JPL data. Fourth, it divides the sky into signs and houses and measures the angles between planets. This section shows how to calculate your birth chart online, from the three inputs to the finished wheel. Most calculators use the Placidus house system, and near the poles, above about 66 degrees latitude, Placidus breaks down mathematically, so they fall back to Whole Sign houses.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                A birth chart calculator is also called a natal chart calculator, and a birth chart maker does the same calculation under a different name. The name changes nothing: the inputs are the date, the time and the place, and the output is the same set of positions. Free calculators, including the one on this page, ask for no sign-up and no email.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Before using this astrology calculator, check that the time on your birth certificate is the local clock time, not a rounded hour. Two tips for entry of birth data save most errors. If you are not sure of the time zone, leave the place field exact and let the calculator resolve it; a wrong time zone shifts the whole chart. If your town is not listed, enter the nearest large town, because a small error in place moves the ascendant far less than an error in time.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Astro.com, the site behind the Swiss Ephemeris, runs one of the oldest free calculators on the web. This calculator uses a simplified method, so its positions are approximate and will not match an ephemeris to the minute of arc.
              </p>
            </div>
          </section>

          {/* Section 3: What your birth chart shows */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Reading the Result</span>
              </div>
              <h2 id="what-your-birth-chart-shows" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What your birth chart shows
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Here is what you&apos;ll get from the calculator: your Sun, Moon and rising signs, every planet in its sign and house, and the twelve houses. That is the whole chart, and it is what every reading below is built from.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The Big Three come first. The Sun is your core identity and what you are growing into, the Moon is your emotional needs and what makes you feel safe, and the rising sign, or ascendant, is the sign that was rising on the eastern horizon when you were born, read as your outward style and first impression. A birth chart covers ten bodies in the modern system, and the table below gives the traditional meaning of each. This calculator reads the nine Vedic bodies: Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The ten bodies of a birth chart and their traditional meanings</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional meaning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                    <td className="px-4 py-2 text-slate-700">Core identity, will, vitality</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                    <td className="px-4 py-2 text-slate-700">Emotional needs, habits, memory</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                    <td className="px-4 py-2 text-slate-700">Thinking, speech, learning</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                    <td className="px-4 py-2 text-slate-700">Love, values, pleasure</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                    <td className="px-4 py-2 text-slate-700">Drive, courage, desire</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                    <td className="px-4 py-2 text-slate-700">Growth, luck, wisdom</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                    <td className="px-4 py-2 text-slate-700">Limits, duty, endurance</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Uranus</td>
                    <td className="px-4 py-2 text-slate-700">Change, independence, disruption</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Neptune</td>
                    <td className="px-4 py-2 text-slate-700">Dreams, ideals, illusion</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Pluto</td>
                    <td className="px-4 py-2 text-slate-700">Power, transformation, depth</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                What the birth chart says about you is not one placement but the pattern. A single planet in a sign is a hint; the same planet in a house, aspecting two others, is a statement. Read the chart as a whole, and give the most weight to the Sun, the Moon and the ascendant, because those three set the frame for everything else.
              </p>
            </div>
            <h3 id="how-to-read-your-birth-chart" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
              How to read your birth chart in five steps
            </h3>
            <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
              <li>Start with the Big Three: Sun, Moon and rising sign.</li>
              <li>Read each planet in its sign, then in its house.</li>
              <li>Note which planets are strong, and which houses hold the most planets.</li>
              <li>Find the chart ruler, the planet that rules your rising sign, and see where it sits.</li>
              <li>Put the houses together: the areas of life where the planets cluster are the areas that dominate the chart.</li>
            </ol>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                How the birth chart calculator reads a sample chart is the fastest way to learn the method. Here is a sample birth chart: Sun, Moon and rising sign for Barack Obama. He was born on 4 August 1961 at 7:24 PM in Honolulu, a birth time taken from his published birth certificate. His chart gives Sun 12 degrees 32 minutes Leo, Moon 3 degrees 21 minutes Gemini, and Ascendant about 18 degrees Aquarius.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Read that sample birth chart in the five steps above. The Leo Sun sits in the sixth house of daily work, the Gemini Moon in the fourth house of home, and the Aquarius ascendant sets the whole frame. The Sun stands opposite the ascendant, so the chart&apos;s axis runs from Leo identity to Aquarius presentation. That single opposition explains more of the chart than any one planet alone.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The key elements of a birth chart are the planets, the signs, the houses and the aspects, and the chart ruler ties them together. The ruler is the planet that rules your rising sign: for an Aquarius rising, it is Saturn, and for a Leo rising, it is the Sun. Find where that planet sits, because it carries the chart&apos;s main theme into the house it occupies.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart analysis reads those elements together, not one at a time. It asks which planets are strong, which houses are full, and which aspects are exact, then it weighs them. That is why two charts with the same Sun sign can read very differently.
              </p>
            </div>
          </section>
          {/* Section 4: The 12 zodiac signs */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
                <Sun className="w-3.5 h-3.5 text-amber-600" />
                <span>The Twelve Signs</span>
              </div>
              <h2 id="zodiac-signs" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                The 12 zodiac signs
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The twelve signs divide the Sun&apos;s yearly path into twelve equal sections of 30 degrees each. Each sign has a symbol, an element, a quality and a ruling planet, and the table below lists all twelve with their usual dates. A birth chart calculator places each planet in one of these twelve signs, so the table is the key to reading any placement.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The twelve zodiac signs with dates, elements, qualities and ruling planets</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Dates</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Quality</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Ruling planet</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Aries</td>
                    <td className="px-4 py-2 text-slate-700">21 March to 19 April</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Cardinal</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Taurus</td>
                    <td className="px-4 py-2 text-slate-700">20 April to 20 May</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Fixed</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Gemini</td>
                    <td className="px-4 py-2 text-slate-700">21 May to 20 June</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Mutable</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Cancer</td>
                    <td className="px-4 py-2 text-slate-700">21 June to 22 July</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Cardinal</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Leo</td>
                    <td className="px-4 py-2 text-slate-700">23 July to 22 August</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Fixed</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Virgo</td>
                    <td className="px-4 py-2 text-slate-700">23 August to 22 September</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Mutable</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Libra</td>
                    <td className="px-4 py-2 text-slate-700">23 September to 22 October</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Cardinal</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Scorpio</td>
                    <td className="px-4 py-2 text-slate-700">23 October to 21 November</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Fixed</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">22 November to 21 December</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                    <td className="px-4 py-2 text-slate-700">Mutable</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">22 December to 19 January</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                    <td className="px-4 py-2 text-slate-700">Cardinal</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">20 January to 18 February</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                    <td className="px-4 py-2 text-slate-700">Fixed</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Pisces</td>
                    <td className="px-4 py-2 text-slate-700">19 February to 20 March</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                    <td className="px-4 py-2 text-slate-700">Mutable</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The dates are the commonly used ones, and they shift by a day from year to year. Each sign change is the instant the Sun&apos;s apparent longitude reaches an exact multiple of 30 degrees, and that instant lands about six hours later each year before a leap day pulls it back. A birthday on a cusp date can therefore fall in one sign one year and the next sign four years later.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Traditional rulers use the seven visible planets, so Mercury, Venus, Mars, Jupiter and Saturn each rule two signs, while the Sun rules Leo and the Moon rules Cancer. Modern Western astrology adds Uranus for Aquarius, Neptune for Pisces and Pluto for Scorpio, a twentieth-century development. Vedic astrology keeps the traditional rulers only.
              </p>
            </div>
          </section>

          {/* Section 5: The 12 houses */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>The Twelve Houses</span>
              </div>
              <h2 id="twelve-houses" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                The 12 houses
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The twelve houses divide the sky at your birth into twelve areas of life, and the twelve houses cover twelve areas of life from self to solitude. Where a sign answers how a planet acts, a house answers where in life it acts. House positions depend on your birth time and place; sign positions do not.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The twelve houses with their Western areas, Vedic names and karakas</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">House</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Western area</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Vedic name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Karaka</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">1st</td>
                    <td className="px-4 py-2 text-slate-700">Self, body, first impressions</td>
                    <td className="px-4 py-2 text-slate-700">Tanu Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">2nd</td>
                    <td className="px-4 py-2 text-slate-700">Money, possessions, self-worth</td>
                    <td className="px-4 py-2 text-slate-700">Dhana Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">3rd</td>
                    <td className="px-4 py-2 text-slate-700">Communication, siblings, short journeys</td>
                    <td className="px-4 py-2 text-slate-700">Sahaja Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">4th</td>
                    <td className="px-4 py-2 text-slate-700">Home, family, roots</td>
                    <td className="px-4 py-2 text-slate-700">Sukha Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">5th</td>
                    <td className="px-4 py-2 text-slate-700">Children, creativity, romance</td>
                    <td className="px-4 py-2 text-slate-700">Putra Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">6th</td>
                    <td className="px-4 py-2 text-slate-700">Work, health, daily routine</td>
                    <td className="px-4 py-2 text-slate-700">Ripu Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Mars, Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">7th</td>
                    <td className="px-4 py-2 text-slate-700">Partnership, marriage</td>
                    <td className="px-4 py-2 text-slate-700">Yuvati Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">8th</td>
                    <td className="px-4 py-2 text-slate-700">Shared resources, transformation</td>
                    <td className="px-4 py-2 text-slate-700">Randhra Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">9th</td>
                    <td className="px-4 py-2 text-slate-700">Belief, study, long travel</td>
                    <td className="px-4 py-2 text-slate-700">Dharma Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter, Sun</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">10th</td>
                    <td className="px-4 py-2 text-slate-700">Career, public standing</td>
                    <td className="px-4 py-2 text-slate-700">Karma Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Sun, Mercury, Jupiter, Saturn</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">11th</td>
                    <td className="px-4 py-2 text-slate-700">Friends, gains, hopes</td>
                    <td className="px-4 py-2 text-slate-700">Labha Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">12th</td>
                    <td className="px-4 py-2 text-slate-700">Solitude, retreat, the hidden</td>
                    <td className="px-4 py-2 text-slate-700">Vyaya Bhava</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A house analysis starts with three things: the sign on the house, the planets inside it, and the house lord, the planet that rules that sign. The lord&apos;s position often matters more than the house itself. With Libra rising, for example, the tenth house of career is Cancer, ruled by the Moon, so the Moon&apos;s condition becomes central to the career reading, wherever it sits.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The houses fall into groups that Vedic astrologers use every day. The kendra houses, 1, 4, 7 and 10, are the pillars of the chart, and planets there act strongly. The trikona houses, 1, 5 and 9, are the houses of fortune and merit, and the most auspicious.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The dusthana houses, 6, 8 and 12, are the houses of difficulty: illness, sudden change and loss. The upachaya houses, 3, 6, 10 and 11, are houses that grow with effort and time, and malefics do well there.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                An empty house is not a missing answer. It is judged by its lord, the planets that aspect it, and its Ashtakavarga points, and a house with no planet in it is not weak for that reason. The four aims of life map onto the houses too: dharma, purpose, in 1, 5 and 9; artha, means, in 2, 6 and 10; kama, desire, in 3, 7 and 11; and moksha, release, in 4, 8 and 12.
              </p>
            </div>
          </section>

          {/* Section 6: Vedic vs Western birth charts */}
          <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
                Two Traditions
              </span>
              <h2 id="vedic-vs-western-birth-charts" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
                Vedic vs Western birth charts
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                The difference between Vedic and Western birth charts is not the sky; it is the frame the sky is measured in. Both divide the ecliptic into twelve signs of 30 degrees each, in the same order, with the same names. They disagree on one point: where zero degrees of Aries falls. A birth chart calculator that offers both traditions is really offering two coordinate systems for one sky.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Western astrology uses the tropical zodiac. Here, zero degrees Aries is fixed to the spring equinox, the moment each March when the Sun crosses the celestial equator moving north. That is a seasonal anchor, so the signs follow the seasons.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Vedic astrology, also called Jyotish, uses the sidereal zodiac. Here, the signs are tied to the fixed stars, to the actual band of constellations along the ecliptic.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                The two zero points drift apart because the Earth&apos;s axis wobbles like a spinning top, tracing a wide circle over roughly 25,800 years. As it does, the equinox point slides backwards against the background stars by about 50 arcseconds each year, around one degree every 72 years. Today the gap between the two zero points is a little over 24 degrees, and that gap has a name: the ayanamsa.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-white/20 rounded-2xl overflow-hidden">
                <caption className="sr-only">Western tropical and Vedic sidereal astrology compared</caption>
                <thead>
                  <tr className="bg-white/10 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold"><span className="sr-only">Feature</span></th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Western (tropical)</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Vedic (sidereal)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Zero degrees Aries</td>
                    <td className="px-4 py-2 text-slate-300">March equinox, tied to seasons</td>
                    <td className="px-4 py-2 text-slate-300">Fixed stars, opposite Spica</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Correction</td>
                    <td className="px-4 py-2 text-slate-300">None</td>
                    <td className="px-4 py-2 text-slate-300">Minus the ayanamsa, about 24 degrees in 2026</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Houses</td>
                    <td className="px-4 py-2 text-slate-300">Placidus most common, unequal</td>
                    <td className="px-4 py-2 text-slate-300">Whole sign, each sign is one house</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Aspects</td>
                    <td className="px-4 py-2 text-slate-300">Angles with orbs: 0, 60, 90, 120, 180 degrees</td>
                    <td className="px-4 py-2 text-slate-300">Sign to sign, plus special Mars, Jupiter and Saturn aspects</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Planets used</td>
                    <td className="px-4 py-2 text-slate-300">Sun to Pluto, plus nodes and asteroids</td>
                    <td className="px-4 py-2 text-slate-300">Sun to Saturn, plus Rahu and Ketu</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Timing</td>
                    <td className="px-4 py-2 text-slate-300">Transits, progressions, returns</td>
                    <td className="px-4 py-2 text-slate-300">Vimshottari dasha, 120-year cycle</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-semibold text-white">Chart shape</td>
                    <td className="px-4 py-2 text-slate-300">Circular wheel</td>
                    <td className="px-4 py-2 text-slate-300">Diamond (North Indian) or square (South Indian)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                The most used ayanamsa in Indian astrology is the Lahiri ayanamsa, about 24 degrees 13 minutes in 2026. The conversion rule is simple: sidereal position equals tropical position minus the ayanamsa. Subtract roughly 24 degrees from any planet&apos;s Western longitude and you get its Vedic longitude. A planet late in a tropical sign can survive the shift and stay in the same sign, so the shift is not automatic, and a planet early in its sign nearly always moves back one sign.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                That is why about four birthdays in five have a different Sun sign in Vedic and Western astrology. In 2026, the two Sun signs differ about 81 percent of the time. Only the last six degrees or so of each tropical sign keep the same name in both systems, and the Sun crosses six degrees in about six days. A Vedic astrologer will usually lead with your Moon sign and your rising sign rather than your Sun, and both need more than a date: the Moon moves about 13 degrees a day, and the rising sign changes every two hours or so.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                If you want the Western view, the{' '}
                <a
                  href="/zodiac-signs/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/zodiac-signs/');
                  }}
                  className="text-indigo-300 hover:underline font-semibold"
                >
                  zodiac signs
                </a>{' '}
                page lists all twelve with their tropical dates. If you want the Vedic view, the next section is the one to read.
              </p>
            </div>
          </section>
          {/* Section 7: The Vedic chart: lagna, nakshatra and divisional charts */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>The Vedic Chart</span>
              </div>
              <h2 id="vedic-chart-lagna-nakshatra" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                The Vedic chart: lagna, nakshatra and divisional charts
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart is the same as a kundli, and the kundli is the D1 chart, also called the Rashi chart. The importance of a kundli is that it is the root chart: every other Vedic chart is derived from it. The lagna, or ascendant, is the sign rising in the east at your birth, and the whole chart is counted from it. The lagna&apos;s sign is the first house, the next sign the second, and so on round the zodiac.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                An astrology lagna chart is a Vedic birth chart drawn from the ascendant, and it is the chart most Indian astrologers start with. The Moon sign matters as much as the lagna in Vedic reading, because the Moon is read as the mind, and the nakshatra the Moon sits in sets the timing of the whole life. There are 27 nakshatras, the lunar mansions, each 13 degrees 20 minutes wide. The Moon takes about 27.3 days to circle the sky, about one day per nakshatra, and the nakshatra it occupied at your birth is your janma nakshatra, your birth star.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Vedic astrology divides each sign into smaller parts to make divisional charts, called vargas, and each one magnifies a single area of life. Parashara lists sixteen of them, the Shodashavarga, from D1 to D60. The finer the division, the more the chart depends on an exact birth time.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The main divisional charts and their traditional uses</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Chart</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Size of one part</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D1</td>
                    <td className="px-4 py-2 text-slate-700">Rashi</td>
                    <td className="px-4 py-2 text-slate-700">30 degrees</td>
                    <td className="px-4 py-2 text-slate-700">The body and the whole life, the root chart</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D2</td>
                    <td className="px-4 py-2 text-slate-700">Hora</td>
                    <td className="px-4 py-2 text-slate-700">15 degrees</td>
                    <td className="px-4 py-2 text-slate-700">Wealth and resources</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D3</td>
                    <td className="px-4 py-2 text-slate-700">Drekkana</td>
                    <td className="px-4 py-2 text-slate-700">10 degrees</td>
                    <td className="px-4 py-2 text-slate-700">Siblings, courage and initiative</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D4</td>
                    <td className="px-4 py-2 text-slate-700">Chaturthamsha</td>
                    <td className="px-4 py-2 text-slate-700">7 degrees 30 minutes</td>
                    <td className="px-4 py-2 text-slate-700">Fortune, home and fixed property</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D7</td>
                    <td className="px-4 py-2 text-slate-700">Saptamsha</td>
                    <td className="px-4 py-2 text-slate-700">4 degrees 17 minutes</td>
                    <td className="px-4 py-2 text-slate-700">Children</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D9</td>
                    <td className="px-4 py-2 text-slate-700">Navamsa</td>
                    <td className="px-4 py-2 text-slate-700">3 degrees 20 minutes</td>
                    <td className="px-4 py-2 text-slate-700">Spouse, dharma and the inner strength of planets</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D10</td>
                    <td className="px-4 py-2 text-slate-700">Dashamsa</td>
                    <td className="px-4 py-2 text-slate-700">3 degrees</td>
                    <td className="px-4 py-2 text-slate-700">Career, status and achievements</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D12</td>
                    <td className="px-4 py-2 text-slate-700">Dwadashamsha</td>
                    <td className="px-4 py-2 text-slate-700">2 degrees 30 minutes</td>
                    <td className="px-4 py-2 text-slate-700">Parents and lineage</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">D60</td>
                    <td className="px-4 py-2 text-slate-700">Shashtiamsa</td>
                    <td className="px-4 py-2 text-slate-700">30 minutes</td>
                    <td className="px-4 py-2 text-slate-700">All matters, the finest division</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The navamsa, the D9 chart, is the most used after the birth chart itself. It divides every sign into nine parts of 3 degrees 20 minutes, exactly one nakshatra pada, and it is used in three ways. First, as a strength check: a planet exalted in D1 but debilitated in D9 gives less than it promises, and a debilitated planet that is strong in D9 often recovers.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Second, for marriage: the seventh house and Venus in the D9 describe the spouse and married life. Third, for profession: Varahamihira takes the navamsa of the tenth lord to name the occupation. A planet in the same sign in the D1 and D9 charts is vargottama, and it is read as especially strong.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The navamsa lagna changes about every 13 minutes, and the D60 lagna changes about every 2 minutes. That is why a D60 reading needs the birth time fixed to the minute, and why a calculator that offers D60 is making a strong claim about its time accuracy. The D10 chart, the dashamsa, is the career lens: it divides each sign into ten parts of 3 degrees, and a strong D10 result is read as evidence that the working life carries more strength and recognition than the D1 tenth house alone suggests.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Planetary positions are only half the Vedic reading; the other half is planetary strength. Shadbala is the six-fold measure of that strength in the classical system. The six are sthana bala (position), dig bala (direction), kala bala (time), cheshta bala (motion), naisargika bala (natural rank) and drik bala (aspect). This calculator gives a single strength score for each planet, not the six separate balas.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Each is measured in virupas, and 60 virupas make one rupa. The total is compared with a minimum the text requires for each planet: the Sun needs 390 virupas, the Moon 360, Mercury 420, Jupiter 390, Venus 330 and Saturn 300. Shadbala is set out in Brihat Parashara Hora Shastra chapter 27, and Rahu and Ketu are excluded from it.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Strength is not goodness: a strong malefic gives its malefic results strongly as well as its good ones, so shadbala tells you how much a planet can do, not whether what it does is welcome. A birth chart calculator that shows shadbala lets you compare strength across the D1, D9 and D10 charts from the same birth data.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The atmakaraka is the planet with the highest degree within its sign, from 0 to 30 degrees, and it is the significator of the self in Jaimini astrology. The seven-karaka scheme uses the Sun to Saturn, and the eight-karaka scheme adds Rahu with its degree reversed, because Rahu moves retrograde. The karakamsa is the navamsa sign occupied by the atmakaraka, and Jaimini reads it for the soul&apos;s direction and spiritual life. A high degree is not a strong planet in the usual sense; it is simply the planet furthest through its sign, and Jaimini gives that position a particular meaning for the soul.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yogas are named planetary combinations, and the five Pancha Mahapurusha yogas share one rule. A yoga forms when Mars, Mercury, Jupiter, Venus or Saturn sits in a kendra, the first, fourth, seventh or tenth house, in its own or exaltation sign. They are Ruchaka for Mars, Bhadra for Mercury, Hamsa for Jupiter, Malavya for Venus and Sasa for Saturn.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gajakesari yoga forms when Jupiter sits in a kendra counted from the Moon, not from the lagna, and it is read as a protected, steady mind. About one chart in three carries Gajakesari, and about 34 percent carry a Pancha Mahapurusha yoga, so these are common combinations, not rare ones, and strength decides how much any yoga gives.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <img
                src={birthChartCandlelightImage}
                alt="A person studying a large birth chart by candlelight"
                className="w-full h-auto"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-xs text-slate-500 text-center">
              Reading a birth chart takes time: the wheel is studied placement by placement, not skimmed.
            </p>
          </section>

          {/* Section 8: Vimshottari dasha: the timing system */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                <span>Timing</span>
              </div>
              <h2 id="vimshottari-dasha" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Vimshottari dasha: the timing system
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart shows the pattern; Vimshottari dasha shows the timing. Vimshottari means one hundred and twenty, and the system gives each of the nine grahas a fixed share of a 120-year cycle, in an order that never varies. The entry point is the only personal variable: it is set by the lord of the Moon&apos;s nakshatra at birth. The nine lords repeat three times across the 27 nakshatras, in the order Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn and Mercury.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The nine Vimshottari mahadashas and the birth nakshatras each one rules</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Order</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Graha</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Years</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Birth nakshatras it rules</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">1</td>
                    <td className="px-4 py-2 text-slate-700">Ketu</td>
                    <td className="px-4 py-2 text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">Ashwini, Magha, Mula</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">2</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                    <td className="px-4 py-2 text-slate-700">20</td>
                    <td className="px-4 py-2 text-slate-700">Bharani, Purva Phalguni, Purva Ashadha</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">3</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                    <td className="px-4 py-2 text-slate-700">6</td>
                    <td className="px-4 py-2 text-slate-700">Krittika, Uttara Phalguni, Uttara Ashadha</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">4</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                    <td className="px-4 py-2 text-slate-700">10</td>
                    <td className="px-4 py-2 text-slate-700">Rohini, Hasta, Shravana</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">5</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                    <td className="px-4 py-2 text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">Mrigashira, Chitra, Dhanishta</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">6</td>
                    <td className="px-4 py-2 text-slate-700">Rahu</td>
                    <td className="px-4 py-2 text-slate-700">18</td>
                    <td className="px-4 py-2 text-slate-700">Ardra, Swati, Shatabhisha</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                    <td className="px-4 py-2 text-slate-700">16</td>
                    <td className="px-4 py-2 text-slate-700">Punarvasu, Vishakha, Purva Bhadrapada</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">8</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                    <td className="px-4 py-2 text-slate-700">19</td>
                    <td className="px-4 py-2 text-slate-700">Pushya, Anuradha, Uttara Bhadrapada</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">9</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                    <td className="px-4 py-2 text-slate-700">17</td>
                    <td className="px-4 py-2 text-slate-700">Ashlesha, Jyeshtha, Revati</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The calculation starts with the Moon&apos;s nakshatra. Each nakshatra covers 13 degrees 20 minutes, and its lord is your first mahadasha. The share of that nakshatra the Moon has already crossed is treated as over at birth, and the rest is the balance, the first period you live through.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Then the next planets follow in order, each for its full years. Take a Moon at 15 degrees Taurus, in Rohini, which runs from 10 degrees to 23 degrees 20 minutes Taurus and is ruled by the Moon for 10 years. The Moon has crossed 5 degrees of 13 degrees 20 minutes, or 37.5 percent, so 3.75 years are over and 6.25 years remain. Mars follows until age 13.25, then Rahu until age 31.25.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Each mahadasha divides into nine antardashas, also called bhukti, and the first belongs to the mahadasha planet itself. The length is mahadasha years times antardasha years divided by 120, so Saturn inside Venus lasts 20 times 19 divided by 120, or 3 years 2 months. The first sub-period of any mahadasha belongs to its own lord: a Saturn mahadasha opens with Saturn-Saturn, then runs Saturn-Mercury, Saturn-Ketu, Saturn-Venus and so on through the cycle.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                In practice five levels are used, mahadasha, antardasha, pratyantardasha, sookshma and prana, and most reading is done at the first three. The antardasha lord modifies and often dominates what the mahadasha promises, so a reading that stops at the mahadasha is only half a reading.
              </p>
            </div>
          </section>

          {/* Section 9: Birth chart and love compatibility */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
                <Heart className="w-3.5 h-3.5 text-rose-600" />
                <span>Love &amp; Compatibility</span>
              </div>
              <h2 id="birth-chart-love-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Birth chart and love compatibility
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                What your birth chart can reveal about love and relationships is narrower than most people expect, and wider than a Sun-sign match. It cannot name a person or a date, but it can show how you love, what you need from a partner, and where two people are likely to rub. That is what a compatibility reading is for: not a verdict, but a map of the friction and the fit.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The seventh house is where a love reading starts. In Vedic astrology it is Kalatra Bhava, the primary house of marriage and committed partnership, and its sign, the planets inside it and the seventh lord together describe the kind of partner you attract and the quality of married life. Venus in or aspecting the seventh house adds romance and shared pleasure, while Mars in the seventh adds passion and intensity that needs channelling. The second house matters as much as the seventh, because it governs the family unit and shared resources, and money and extended family are the most common sources of ordinary friction.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                In Western astrology, comparing two birth charts is called synastry. The astrologer looks at which aspects one person&apos;s planets make to the other person&apos;s planets, which of the partner&apos;s houses they fall into, and which relationship themes they emphasise. The planets that matter most are the Moon, Venus, Mars and Mercury, and the table below lists the connections readers check first.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The synastry connections readers check first</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Connection</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Traditional reading</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Moon-Moon</td>
                    <td className="px-4 py-2 text-slate-700">Emotional understanding and shared comfort</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Venus-Mars</td>
                    <td className="px-4 py-2 text-slate-700">Romantic attraction and chemistry</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Moon-Venus</td>
                    <td className="px-4 py-2 text-slate-700">Affection and emotional warmth</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mercury-Mercury</td>
                    <td className="px-4 py-2 text-slate-700">Communication and shared thinking</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Venus-Venus</td>
                    <td className="px-4 py-2 text-slate-700">Aesthetic harmony and shared values</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Sun-Moon</td>
                    <td className="px-4 py-2 text-slate-700">Identity meeting emotional needs</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart calculator cannot compare two charts by itself. Synastry needs both charts cast first, and then the aspects between them are measured.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Venus is the natural significator of love, romance, beauty and marital happiness, and its sign, house and aspects show how you express affection and what you find attractive. Mars is passion, desire and the willingness to fight for the relationship, and the interplay between Venus and Mars shows the balance between the gentle, receptive qualities of love and the active, passionate drive. When Venus and Mars are well placed and in good aspect, the chart is read as a fulfilling romantic life; when one is much weaker than the other, the dynamics are read as imbalanced.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Vedic marriage analysis adds{' '}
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
                , the Ashtakoot Guna Milan system, which compares two charts across eight categories for a maximum of 36 points. A score of 18 or above is generally considered acceptable. The eight koots are Varna for spiritual compatibility, Vashya for mutual attraction, Tara for health, Yoni for physical compatibility, Graha Maitri for rapport between the Moon sign lords, Gana for temperament, Bhakoot for prosperity and family life, and Nadi for the health of children and the family line. A guna score is calculated once from the Moon nakshatra alone, while the relationship it screens for keeps moving through dashas, so the score is a starting point, not a final word.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                A planet falling in a partner&apos;s seventh house does not mean that person becomes the spouse or that the relationship is happy. Synastry is a symbolic system, and astrology is not a scientifically proven way to determine compatibility. Use it to reflect on a relationship, not to predict its future, and read the seventh house together with Venus, the Moon and the navamsa before drawing any conclusion about marriage.
              </p>
            </div>
          </section>
          {/* Section 10: Why birth time accuracy matters */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>Accuracy</span>
              </div>
              <h2 id="birth-time-accuracy" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Why birth time accuracy matters
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Why birth time accuracy matters for a birth chart is simple: the ascendant is the most input-sensitive position in the chart, and it is set by the minute. The Sun&apos;s answer depends on the date; the ascendant&apos;s depends on the minute. That is why precision matters, and why a birth chart calculator asks for the time before anything else.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The ascendant changes sign about every two hours, and it moves about one degree every four minutes. Two hours is an average, not a uniform interval: some signs rise quickly, taking under an hour at middle and high latitudes, while others take more than two and a half hours. The Moon moves about 13 degrees a day and changes sign every two to two and a half days, so it is far less sensitive to a small error than the ascendant is.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">What a birth-time error usually does to a chart</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Time error</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Usual consequence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Within 5 minutes</td>
                    <td className="px-4 py-2 text-slate-700">The rising sign usually stays the same, and its degree shifts slightly</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">15 minutes</td>
                    <td className="px-4 py-2 text-slate-700">The sign usually stays the same, but house boundaries may shift</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">1 hour</td>
                    <td className="px-4 py-2 text-slate-700">The rising sign may change, and planetary house placements become unreliable</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">2 hours or more</td>
                    <td className="px-4 py-2 text-slate-700">The entire house structure needs reassessment</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Births near a sign boundary are the most sensitive: three minutes can change the rising sign. A birth at 4:10 PM with the ascendant at 29 degrees Gemini crosses into Cancer by 4:13 PM, and the two charts read differently from the first house onwards. Do not rush to choose one version when a birth falls on a boundary. Read both versions and compare them with lived experience.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The time zone is the other place errors hide. A one-hour error in the time zone shifts the ascendant by about 15 degrees, half a sign. Historical daylight saving rules matter for old births: West Germany had no daylight saving from 1950 to 1979, and Switzerland only introduced it in 1981, so a calculator must use the rules in force on that date, not today&apos;s rules. The IANA time-zone database carries those historical rules, and a good birth chart calculator uses it rather than guessing the offset.
              </p>
            </div>
          </section>

          {/* Section 11: Birth chart by date of birth only */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                <span>Date Only</span>
              </div>
              <h2 id="birth-chart-date-of-birth-only" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Birth chart by date of birth only
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A birth chart by date of birth alone gives you three details, and those three details are the entire sky the date can show. The first is the Sun sign, which depends only on the date. The second is the Moon sign, which the calculator works out from the Moon&apos;s position on that day.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The third is the range of possible rising signs, which the date alone cannot fix. Everything else in the chart needs the time and the place, and that is why the birth chart calculator asks for all three inputs.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Astrology by date of birth is what your date alone can show, and it is less than most people think. The Sun sign is fixed by the date, except on the days the Sun changes sign, around the twentieth of each month, when the time of birth decides. The Moon sign is nearly fixed too, but the Moon changes sign on about 160 days a year, so on those days the Moon sign depends on the time of birth. Without a time, a calculator places the planets at noon on the birth date and shows every sign the Moon was in that day.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                What your date alone cannot show is the rising sign and the houses. The rising sign is the sign on the eastern horizon, and all twelve signs rise within 24 hours, so it changes about every two hours on average. Without a birth time, the ascendant is not calculated, and the houses are not calculated either, because both are fixed to the horizon at the birth moment. The elemental balance, which counts the ascendant heavily, is not shown either.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you only have a date, start with a{' '}
                <a
                  href="/love-calculator-by-date-of-birth/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator-by-date-of-birth/');
                  }}
                  className="text-indigo-600 hover:underline font-semibold"
                >
                  date of birth
                </a>{' '}
                reading, which works from the numbers in the date itself, and come back with a time when you can. A birth calendar gives you the date and the day of the week, and numerology reads numbers from the same birth date, but neither of them places a planet in the sky. For that, the calculator needs the time and the place as well as the date.
              </p>
            </div>
          </section>

          {/* Conclusion */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The conclusion is that a birth chart calculator is a starting point, not a verdict. It gives you the positions, the signs, the houses and the timing, and it does that with checkable astronomy. What those positions mean is yours to read, and the best reading is the one that stays close to the chart in front of you.
              </p>
            </div>
          </section>
        </div>

        {/* Related Tools, Articles & FAQs */}
        <div className="mt-12 space-y-10">
          <RelatedTools currentToolId="astrology" onNavigate={onNavigate} />
          <RelatedArticles onNavigate={onNavigate} />
          <div id="faq">
            <FAQSection faqs={faqs} />
          </div>
        </div>
      </div>
    </>
  );
};
