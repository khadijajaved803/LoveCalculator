import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { BirthChartTool } from '../components/BirthChartTool';

interface Props {
  onNavigate: (path: string) => void;
}

export const AstrologyPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'Is my date of birth enough for a horoscope?',
      answer:
        'Your date of birth is enough for a horoscope by date of birth: it fixes your Sun sign, the signs of the slow planets, and your Moon sign on most days. Astrology by date of birth needs only the date for those signs. It is not enough for a rising sign or for houses, which need your birth time, or for the finest divisional charts, which need an exact time.',
    },
    {
      question: 'How is a horoscope by date of birth different from a zodiac-sign horoscope?',
      answer:
        'A zodiac-sign horoscope is written for one Sun sign and read by everyone born under it. A horoscope by date of birth is calculated from your exact date, so it gives your Moon sign, your planet signs and your dasha as well, and it is personal to your birthday rather than your birth month.',
    },
    {
      question: 'Can astrology predict my future from my date of birth?',
      answer:
        'Astrology by date of birth gives periods and themes, not appointments. The dasha shows which planetary period you are in, and the current transits show where the slow planets stand. No chart can fix a date for a job, a wedding or a move, and any site that promises exact future predictions free is selling certainty the method does not contain.',
    },
    {
      question: 'Is astrology by date of birth free here?',
      answer:
        'Yes. The reading, the chart and the written report are free, with no fee, no sign-up and no account. A birth time adds the rising sign and the houses; without it, the reading is done from the Moon sign and says so plainly.',
    },
    {
      question: 'What does a horoscope by date of birth and time add over date alone?',
      answer:
        'A birth time adds the rising sign, the Lagna, and with it the twelve houses, so the reading can say which part of your life each planet touches. A horoscope by date of birth alone cannot do that, and is read from the Moon sign instead.',
    },
    {
      question: 'How is a Vedic horoscope by date of birth different from a Janam Kundli?',
      answer:
        'They are the same thing read at different depths. A Janam Kundli is the full Vedic birth chart: the Lagna, the Moon sign, the nakshatra, the nine planets, the twelve houses, the dasha and the divisional charts. A Vedic horoscope by date of birth is the reading of that chart, and the kundli is the chart itself.',
    },
    {
      question: 'What if I do not know my birth time?',
      answer:
        'Enter the date and the place, and leave the time blank. The tool reads your Sun sign, your Moon sign and your planet signs from the date, and says plainly that the rising sign and the houses are not available. A guessed time can put a planet in the wrong house, so an approximate time is worse than no time at all.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': 'Astrology by Date of Birth: Free Horoscope | Calculate Love',
    'url': 'https://calculatelove.online/astrology/',
    'description': 'Astrology by date of birth gives a free horoscope and chart from your date, with signs and houses explained.',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Astrology by Date of Birth: Free Horoscope | Calculate Love"
        description="Astrology by date of birth gives a free horoscope and chart from your date, with signs and houses explained."
        canonicalPath="/astrology/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Astrology Hub' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Astrology by Date of Birth: Free Horoscope, Chart and Zodiac Signs
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Astrology by date of birth reads the sky on the day you were born and turns it into a chart you can read. Your birth date fixes the Sun sign, the Moon sign on most days, and the positions of the slow planets, and those positions are the raw material every horoscope is built from. This page gives you that reading free, explains what each part of it means, and says plainly where a birth date stops being enough.
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
          Your free reading takes under a minute:{' '}
          <a href="#your-free-reading" className="text-rose-600 hover:underline font-semibold">
            see your free reading
          </a>{' '}
          for your sun sign, moon sign and chart.
        </p>
      </div>

      {/* Article sections */}
      <div className="mt-12 space-y-12">
        {/* Section 1: What your birth date reveals, and what it cannot */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>The Limits</span>
            </div>
            <h2 id="what-your-birth-date-reveals" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What your birth date reveals, and what it cannot
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth starts with a simple fact: a date alone gives you most of the sky, but not all of it. The Sun moves about one degree a day, so your birth month fixes your Sun sign. The slow planets move slower still, so your birth year fixes their signs for months at a time. The Moon is the fast one, and the rising sign is faster than the Moon, which is why the date has a clear limit.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">What each combination of birth details fixes and what reading it gives</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What you give</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it fixes</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What you can get</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Date of birth only</td>
                    <td className="px-4 py-2 text-slate-700">Sun sign, the signs of Mercury through Pluto, and your Moon sign on most days</td>
                    <td className="px-4 py-2 text-slate-700">A horoscope for your sign, and a chart with planets but no houses</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Date and birth time</td>
                    <td className="px-4 py-2 text-slate-700">All of the above, plus the rising sign</td>
                    <td className="px-4 py-2 text-slate-700">A working chart, though the rising sign can be wrong near a sign change</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Date, time and birth place</td>
                    <td className="px-4 py-2 text-slate-700">Rising sign, Midheaven and all 12 houses</td>
                    <td className="px-4 py-2 text-slate-700">A reading that shows which part of your life each day&apos;s planets touch</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Moon moves about 13 degrees a day, so it changes zodiac sign about every 2.25 days and enters a new nakshatra roughly once a day. That is why two people born a day apart can share a Sun sign and still have different Moon signs, while two people born in the same month almost always share the Sun sign. The Moon completes the sidereal zodiac in about 27.32 days, so it returns to your birth Moon sign roughly once a month.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The rising sign, or Lagna, is the point the date cannot give you. It is the sign rising on the eastern horizon at the moment of birth, and it changes about every two hours on average, moving about one degree every four minutes. All twelve signs rise in one sidereal day of 23 hours 56 minutes, so a morning birth and an evening birth on the same day can have different rising signs and different houses. Without a birth time, no tool can fix the rising sign reliably, and the houses cannot be built at all.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              There is one more limit worth knowing before you read further. The D9 ascendant changes about every 13 minutes, so a birth time off by 15 minutes can change the whole D9 reading. If your birth time is approximate, treat the rising sign and the divisional charts as approximate too, and trust the Sun sign, the Moon sign and the planet signs, which the date fixes on its own.
            </p>
          </div>
        </section>

        {/* Section 2: Your zodiac sign by date of birth */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Signs</span>
            </div>
            <h2 id="your-zodiac-sign-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Your zodiac sign by date of birth
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Your zodiac sign by date of birth is the simplest piece of the whole subject, and it is also the piece where two systems disagree. Western astrology reads the tropical zodiac, which starts Aries at the March equinox, so its signs follow the seasons. Vedic astrology reads the sidereal zodiac, which starts Aries against the fixed stars, so its signs follow the constellations.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The gap between the two starting points is the ayanamsa, and the Lahiri ayanamsa stood at 24 degrees 13 minutes 13 seconds on 1 January 2026, growing by about 50 arcseconds a year. That gap is why Vedic sign dates sit about 24 days after the Western ones, and why the same birthday can give a different sign in each system.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The twelve zodiac signs with Western dates, Vedic dates and element</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Western dates</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Vedic (sidereal) dates</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Element</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Aries (Mesha)</td>
                    <td className="px-4 py-2 text-slate-700">21 Mar to 19 Apr</td>
                    <td className="px-4 py-2 text-slate-700">14 Apr to 14 May</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Taurus (Vrishabha)</td>
                    <td className="px-4 py-2 text-slate-700">20 Apr to 20 May</td>
                    <td className="px-4 py-2 text-slate-700">15 May to 14 Jun</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Gemini (Mithuna)</td>
                    <td className="px-4 py-2 text-slate-700">21 May to 20 Jun</td>
                    <td className="px-4 py-2 text-slate-700">15 Jun to 16 Jul</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Cancer (Karka)</td>
                    <td className="px-4 py-2 text-slate-700">21 Jun to 22 Jul</td>
                    <td className="px-4 py-2 text-slate-700">17 Jul to 16 Aug</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Leo (Simha)</td>
                    <td className="px-4 py-2 text-slate-700">23 Jul to 22 Aug</td>
                    <td className="px-4 py-2 text-slate-700">17 Aug to 16 Sep</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Virgo (Kanya)</td>
                    <td className="px-4 py-2 text-slate-700">23 Aug to 22 Sep</td>
                    <td className="px-4 py-2 text-slate-700">17 Sep to 17 Oct</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Libra (Tula)</td>
                    <td className="px-4 py-2 text-slate-700">23 Sep to 22 Oct</td>
                    <td className="px-4 py-2 text-slate-700">18 Oct to 16 Nov</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Scorpio (Vrishchika)</td>
                    <td className="px-4 py-2 text-slate-700">23 Oct to 21 Nov</td>
                    <td className="px-4 py-2 text-slate-700">17 Nov to 15 Dec</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Sagittarius (Dhanu)</td>
                    <td className="px-4 py-2 text-slate-700">22 Nov to 21 Dec</td>
                    <td className="px-4 py-2 text-slate-700">16 Dec to 13 Jan</td>
                    <td className="px-4 py-2 text-slate-700">Fire</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Capricorn (Makara)</td>
                    <td className="px-4 py-2 text-slate-700">22 Dec to 19 Jan</td>
                    <td className="px-4 py-2 text-slate-700">14 Jan to 12 Feb</td>
                    <td className="px-4 py-2 text-slate-700">Earth</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Aquarius (Kumbha)</td>
                    <td className="px-4 py-2 text-slate-700">20 Jan to 18 Feb</td>
                    <td className="px-4 py-2 text-slate-700">13 Feb to 13 Mar</td>
                    <td className="px-4 py-2 text-slate-700">Air</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Pisces (Meena)</td>
                    <td className="px-4 py-2 text-slate-700">19 Feb to 20 Mar</td>
                    <td className="px-4 py-2 text-slate-700">14 Mar to 13 Apr</td>
                    <td className="px-4 py-2 text-slate-700">Water</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The twelve astrology signs are the starting points, not the whole reading. A Sun sign describes one layer: the sign the Sun stood in on your birthday. Your Moon sign describes another: the sign the Moon stood in, which is the sign Vedic astrology reads first.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Your rising sign describes a third: the sign on the eastern horizon at your birth minute. Astrology by date of birth reads all three points together, and they often disagree with each other, which is why a one-sign horoscope can feel wrong.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Boundary days need care in both systems. The Sun changes sign around the 20th of each month, and the exact day shifts by about a day from year to year, so a birthday on a boundary day can belong to either side depending on the year. The Vedic dates shift for the same reason, and the ayanamsa itself moves, so a sign table is a guide for most birthdays and a calculator is the check for boundary ones. If you were born within a day of a boundary, enter the full date and let the tool work out the sign rather than trusting the table.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign compatibility is only the first layer of a match. Fire signs are bold and warm, earth signs are steady and practical, air signs are quick and talkative, and water signs are deep and feeling. Fire with air and earth with water are the easy pairings, while fire with water and air with earth are the ones that need more care. A full{' '}
              <a
                href="/blog/love-compatibility-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog/love-compatibility-by-date-of-birth/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                love compatibility by date
              </a>{' '}
              reading compares two whole charts, not two Sun signs, and that is where the real answer sits.
            </p>
          </div>
        </section>

        {/* Section 3: Your free reading: what you get (with the tool) */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>The Tool</span>
            </div>
            <h2 id="your-free-reading" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Your free reading: what you get
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth is free here: no fee, no sign-up, no account. A free horoscope by date of birth gives you the three points every chart is read from, your sun sign, your moon sign and, if you give a birth time, your rising sign, plus the chart behind them. It is a free horoscope online in the full sense: the reading, the chart and the written report, all in the browser, all free.
            </p>
          </div>
          <BirthChartTool onNavigate={onNavigate} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Getting the reading takes four steps.
            </p>
            <ol className="max-w-3xl list-decimal space-y-3 pl-5 text-sm text-slate-600 leading-relaxed">
              <li>Enter your date of birth. The date alone fixes your Sun sign and the signs of the slow planets.</li>
              <li>Add your birth time if you know it. The time fixes the rising sign and the twelve houses.</li>
              <li>Add your birth place. The place fixes the latitude and time zone the chart is calculated from.</li>
              <li>Read your sun sign, moon sign and chart. The report explains each placement in plain words.</li>
            </ol>
            <p className="text-sm text-slate-600 leading-relaxed">
              A horoscope generator is the part of the tool that draws the chart before any reading begins. It takes your date and works out where each planet stood, then draws the astrology chart by date of birth, a circle divided into twelve houses with the planets placed where they were. A free astrology chart is that drawing with the reading attached, and the free version here costs nothing and needs no sign-up. Give a birth time as well and you get a free horoscope by date of birth and time, the sharper version with the rising sign fixed.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A short reading and a full one are not different tools. They are the same chart read at different depths. A detailed horoscope examines the chart sign by sign: the sun, the moon, the rising sign and the planets in their houses.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A full horoscope adds the rest: the aspects between planets, the houses they fall in, and the themes that repeat across the chart. A free detailed horoscope and a free full horoscope are both that examination without a fee, and the difference is only how deep the reading goes. A birth time wrong by ninety minutes can move Mars from the 7th house to the 6th and turn a Manglik chart into a clean one, or the reverse.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The reading is also available as a written report. A free astrology report sets out the signs, the chart and the interpretation in one place, so you can read it slowly instead of scanning a wheel. If you do not know your birth time, the report says so plainly and reads from the Moon sign instead, because a date without a time cannot fix the rising sign and any tool that pretends otherwise is guessing.
            </p>
          </div>
        </section>

        {/* Section 4: What a birth chart contains */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>The Chart</span>
            </div>
            <h2 id="what-a-birth-chart-contains" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What a birth chart contains
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth builds a birth chart, also called a kundli or janam kundli in the Vedic tradition, from one moment: the date, time and place of birth. The chart is a picture of the sky at that moment, drawn as a circle, and every part of it answers a different question. Here is what a full chart contains.
            </p>
            <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="font-bold text-slate-900">Lagna, the rising sign.</strong>{' '}
                The sign on the eastern horizon at birth. It becomes the 1st house, fixes every other house, and describes the body and temperament.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Rashi, the Moon sign.</strong>{' '}
                The sidereal sign the Moon stood in at birth. Vedic astrology reads the Moon sign first, because the Moon stands for the mind.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Nakshatra, the birth star.</strong>{' '}
                The lunar mansion the Moon occupied, one of 27, each 13 degrees 20 minutes wide. It sets the dasha order and the naming syllable.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Navgrahas, the nine planets.</strong>{' '}
                Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu. Each one rules a part of life, and each one sits in a sign and a house.
              </li>
              <li>
                <strong className="font-bold text-slate-900">The 12 houses, or bhavas.</strong>{' '}
                Twelve slices of life, from the self to career to letting go. Each house is read from the sign on it and the planets in it.
              </li>
              <li>
                <strong className="font-bold text-slate-900">The dasha system.</strong>{' '}
                The planetary periods that time a life, led by Vimshottari and its 120-year cycle.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Yogas.</strong>{' '}
                Combinations of planets that tradition reads as strengths. The best known is Gajakesari yoga: Jupiter in a kendra, the 1st, 4th, 7th or 10th sign, counted from the Moon.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Doshas.</strong>{' '}
                Combinations tradition reads as friction, such as Mangal dosha and Sade Sati, each with its own checks and cancellations.
              </li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Gajakesari yoga deserves a plain word because it is the most oversold combination in the tradition. The basic form appears in about one chart in three, because four of the twelve possible sign relationships between Jupiter and the Moon are kendras. The full classical form is rarer: it also needs Jupiter not debilitated in Capricorn, not combust, and supported by a benefic, with a strong Moon. A yoga is one combination in a whole chart, never a verdict on its own, and the same honesty rule applies to every yoga a reading names.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The chart is not a verdict. It is a map of the sky at one moment, read through a tradition, and the reading shows where a chart is easy and where it needs care. Two charts cast from the same birth details should agree, because the arithmetic is the same; where two readings differ, the difference is in the interpretation, not the sky.
            </p>
          </div>
        </section>

        {/* Section 5: The twelve houses and what each one covers */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Houses</span>
            </div>
            <h2 id="the-twelve-houses" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The twelve houses and what each one covers
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth reads the twelve houses from the Lagna. The sign that contains the Lagna is the 1st house, the next sign is the 2nd house, and so on round the zodiac. Each house covers one slice of life, and the planets in a house colour that slice.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The twelve houses, their names and what each one covers</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">House</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it covers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">1st</td>
                    <td className="px-4 py-2 text-slate-700">Lagna, self</td>
                    <td className="px-4 py-2 text-slate-700">Body, health, temperament, how you meet the world</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">2nd</td>
                    <td className="px-4 py-2 text-slate-700">Dhana</td>
                    <td className="px-4 py-2 text-slate-700">Wealth, family, speech, what you own and eat</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">3rd</td>
                    <td className="px-4 py-2 text-slate-700">Sahaja</td>
                    <td className="px-4 py-2 text-slate-700">Courage, siblings, communication, short journeys</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">4th</td>
                    <td className="px-4 py-2 text-slate-700">Sukha</td>
                    <td className="px-4 py-2 text-slate-700">Home, mother, comfort, property, peace of mind</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">5th</td>
                    <td className="px-4 py-2 text-slate-700">Putra</td>
                    <td className="px-4 py-2 text-slate-700">Creativity, children, romance, learning, speculation</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">6th</td>
                    <td className="px-4 py-2 text-slate-700">Shatru</td>
                    <td className="px-4 py-2 text-slate-700">Health, daily work, debts, rivals, routine</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">7th</td>
                    <td className="px-4 py-2 text-slate-700">Yuvati</td>
                    <td className="px-4 py-2 text-slate-700">Partnership, marriage, contracts, the other person</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">8th</td>
                    <td className="px-4 py-2 text-slate-700">Ayu</td>
                    <td className="px-4 py-2 text-slate-700">Change, shared resources, hidden matters, longevity</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">9th</td>
                    <td className="px-4 py-2 text-slate-700">Bhagya</td>
                    <td className="px-4 py-2 text-slate-700">Luck, beliefs, teachers, long journeys, dharma</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">10th</td>
                    <td className="px-4 py-2 text-slate-700">Karma</td>
                    <td className="px-4 py-2 text-slate-700">Career, reputation, authority, public standing</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">11th</td>
                    <td className="px-4 py-2 text-slate-700">Labha</td>
                    <td className="px-4 py-2 text-slate-700">Gains, friends, networks, hopes, income from work</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">12th</td>
                    <td className="px-4 py-2 text-slate-700">Vyaya</td>
                    <td className="px-4 py-2 text-slate-700">Rest, letting go, foreign places, spending, sleep</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The houses also fall into groups, and the groups matter when a reading weighs a house. The kendra houses are the 1st, 4th, 7th and 10th, the angular houses, and planets there are read as strong and visible. The trikona houses are the 1st, 5th and 9th, the trine houses, and planets there are read as fortunate.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The dusthana houses are the 6th, 8th and 12th, and planets there are read as needing care. The maraka houses are the 2nd and 7th, read in the context of longevity. A house is one layer among many, and no single house decides a reading.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In a North Indian chart the four kendra houses are the four diamonds, which is one reason astrologers like that layout: the most emphasised houses stand out at a glance. In a South Indian chart the same houses are found by counting clockwise from the Lagna box. The houses do not change between the two drawings; only the picture does.
            </p>
          </div>
        </section>

        {/* Section 6: Vedic astrology: Jyotish, the Vedic chart and KP astrology */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Jyotish</span>
            </div>
            <h2 id="vedic-astrology-jyotish" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Vedic astrology: Jyotish, the Vedic chart and KP astrology
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth in the Indian tradition is read from the Vedic chart. Vedic astrology, Jyotish, the science of light, reads the Moon sign first, then the birth star and the planets, where Western astrology starts from the Sun sign. A vedic astrology chart is that chart: the same sky, read through the sidereal zodiac, so the signs sit about 24 degrees behind the Western ones. Vedic astrology predictions are readings of the planetary periods, the dashas, and what they are traditionally read to favour.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The dasha system is the part of Vedic astrology with no real counterpart in Western practice, and it is arguably the most important. Vimshottari is the dasha system used most, and unless an astrologer says otherwise, it is the one being referred to. It rests on the birth nakshatra, allots 120 years across the nine grahas in a fixed order, and runs on a fixed schedule from birth to death.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Ketu takes 7 years, Venus 20, the Sun 6, the Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19 and Mercury 17, and the order never varies. Your birth chart shows what is promised; the dasha shows when a planet&apos;s share of that promise is traditionally read as active. Nobody completes the full cycle, since 120 years exceeds a normal lifespan, and most people run five or six mahadashas in total.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Online jyotish is the Vedic reading in the browser: the chart drawn from your date, read on the page. Online jyothisham is the same word written another way, a transliteration of the same Sanskrit word. A jyotish app puts the reading on your phone, but the browser tool here needs nothing installed.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The tradition is also called Hindu astrology, and a hindu horoscope is a Vedic chart. South Indian astrology draws the chart as a square with fixed houses, while the North Indian style draws it as a diamond with fixed signs, and the two regional forms show the same Vedic chart.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">North Indian and South Indian chart styles compared</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold"><span className="sr-only">Aspect</span></th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">North Indian chart</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">South Indian chart</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Shape</td>
                    <td className="px-4 py-2 text-slate-700">Diamond of triangles and kites</td>
                    <td className="px-4 py-2 text-slate-700">Square grid, twelve outer boxes</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">What stays fixed</td>
                    <td className="px-4 py-2 text-slate-700">The houses: the top-centre diamond is always house 1</td>
                    <td className="px-4 py-2 text-slate-700">The signs: Pisces is always the top-left box, Aries next to it</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">What moves</td>
                    <td className="px-4 py-2 text-slate-700">The sign numbers rotate to fit your Lagna</td>
                    <td className="px-4 py-2 text-slate-700">The Lagna marker; houses are counted from it</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Houses run</td>
                    <td className="px-4 py-2 text-slate-700">Anticlockwise from the top</td>
                    <td className="px-4 py-2 text-slate-700">Clockwise from the Lagna box</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Signs shown by</td>
                    <td className="px-4 py-2 text-slate-700">Numbers 1 to 12 written in each house</td>
                    <td className="px-4 py-2 text-slate-700">Fixed positions, one sign per box</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Common in</td>
                    <td className="px-4 py-2 text-slate-700">North and central India</td>
                    <td className="px-4 py-2 text-slate-700">Tamil Nadu, Kerala, Karnataka, Andhra Pradesh</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Neither style is more accurate. The calculation underneath is identical; only the drawing changes. An East Indian layout, also sign-fixed, is used in Bengal and Odisha, and all three draw the same chart. Pick whichever you grew up seeing: regional habit, not accuracy, decides this.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              KP astrology is a different Vedic system, and it deserves a plain word. KP, Krishnamurti Paddhati, was devised by K. S. Krishnamurti and set out in his six-volume Reader series. It keeps the nine grahas, the twelve rashis and the Vimshottari dasha of classical Jyotish, but it replaces the broad whole-sign house system with Placidus cusps and adds two finer layers of rulership. Every nakshatra is subdivided into nine sub-lords in Vimshottari proportions, giving a 249-entry sub table, and the sub-lord of a house cusp becomes the deciding voice on whether that house&apos;s events will happen.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              KP is a system built for event timing and yes-or-no clarity rather than for psychological depth, and it is used most for timing questions: when something is likely, not only whether. A kp horoscope is a chart read that way, a kp astrology calculator is the tool that reads it, and a kp astrology prediction is a timing reading from it. The KP ayanamsa is about 6 arcminutes smaller than Lahiri, so the same birth can give a different sign in each school.
            </p>
          </div>
        </section>

        {/* Section 7: Divisional charts: the D9 Navamsa and the rest */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Divisions</span>
            </div>
            <h2 id="divisional-charts" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Divisional charts: the D9 Navamsa and the rest
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth does not stop at one chart. Vedic astrology cuts each 30-degree sign into finer parts, and where a planet falls within its sign lifts it into a separate chart, a varga. Each varga answers one question, and the birth chart is the promise while each division is where that promise comes true or does not. Brihat Parashara Hora Shastra describes sixteen divisional charts, the shodasavarga, and three of them are the ones most readings use.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The D9, or Navamsa, is the ninth divisional chart. It divides each sign into nine parts of 3 degrees 20 minutes, giving 108 navamsas in the zodiac, exactly one per nakshatra pada, since 27 nakshatras times 4 padas is 108. Brihat Parashara Hora Shastra assigns the navamsa to the spouse, so it is read for marriage and for each planet&apos;s inner strength.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The birth chart shows the promise of marriage and the visible events around it; the D9 shows whether that promise holds and how married life feels after the first years. A result is reliable when both charts agree.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The D10, or Dashamsha, is the tenth divisional chart, read for career. It divides each sign into ten parts and is the chart a reading turns to for profession, public standing and the kind of work that fits. The D60, or Shashtiamsa, is the sixtieth divisional chart, the finest grain of all, and tradition reads it for past-life themes and the deepest layer of a chart. The finer the division, the more exact the birth time it demands to be trusted, and the D9 ascendant alone changes about every 13 minutes.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A planet in the same sign in the birth chart and the navamsa is called vargottama and is read as doubly fixed in its nature, keeping what it promises. A planet strong in one chart and weak in the other is read as a promise the second chart quietly undoes. That is the practical use of divisional charts in astrology by date of birth: they test the birth chart rather than repeating it.
            </p>
          </div>
        </section>

        {/* Section 8: Doshas and what they actually mean */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Doshas</span>
            </div>
            <h2 id="doshas-and-what-they-actually-mean" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Doshas and what they actually mean
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth names doshas, and the word causes more worry than any other in the tradition. A dosha is a combination tradition reads as friction, not a curse and not a verdict on a person. Each one has its own check, its own span, and its own cancellations, and a reading that names a dosha without the cancellations is only half a reading.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-3xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The four doshas, what each one is, how long it lasts and what to check first</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Dosha</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it is</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Span</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What to check first</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Mangal dosha</td>
                    <td className="px-4 py-2 text-slate-700">Mars in the 1st, 4th, 7th, 8th or 12th house (2nd added in some traditions)</td>
                    <td className="px-4 py-2 text-slate-700">Present at birth</td>
                    <td className="px-4 py-2 text-slate-700">Mars in its own signs or exalted, Jupiter aspecting Mars, both partners carrying it</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Sade Sati</td>
                    <td className="px-4 py-2 text-slate-700">Saturn transiting the sign before, on, and after your Moon sign</td>
                    <td className="px-4 py-2 text-slate-700">About 7.5 years, three phases of about 2.5 years each</td>
                    <td className="px-4 py-2 text-slate-700">Which phase you are in, and Saturn&apos;s dignity in your chart</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Kaal Sarp dosha</td>
                    <td className="px-4 py-2 text-slate-700">All seven planets hemmed between Rahu and Ketu</td>
                    <td className="px-4 py-2 text-slate-700">Present at birth</td>
                    <td className="px-4 py-2 text-slate-700">Whether the planets are truly all on one side, and the dasha running</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-900">Pitra dosha</td>
                    <td className="px-4 py-2 text-slate-700">Affliction to the 9th house or its lord, read as an ancestral theme</td>
                    <td className="px-4 py-2 text-slate-700">Present at birth</td>
                    <td className="px-4 py-2 text-slate-700">The 9th house, its lord, and the Sun&apos;s condition</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Mangal dosha is the most misunderstood of the four, because two websites often give two answers for the same chart. The classical five-house rule comes from Brihat Parashara Hora Shastra, chapter 80, verse 47, which names Mars in the ascendant or in the 12th, 4th, 7th or 8th house. Several traditions add the 2nd house, making six, and many count the houses from three points, the Lagna, the Moon and Venus, rather than one.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              On a strict reading, Mars in the 7th or 8th from the Lagna or the Moon after cancellations, about 3 in 100 charts carry the dosha. On the loose rule, six houses from three points, about 88 in 100 pick up the label somewhere. That gap is why the check needs its cancellations stated beside it: Mars in its own signs, Aries or Scorpio, or exalted in Capricorn, does not create the dosha, and when both partners carry it, the tradition reads the two as balancing each other.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sade Sati is the most discussed transit in Jyotish, and it is a transit, not a fixed dasha or a curse. It is the roughly seven-and-a-half-year stretch when Saturn crosses the sign before your natal Moon sign, your Moon sign itself and the sign after it. Saturn takes about 29.5 years to circle the zodiac, so it spends about two and a half years in each sign, and Sade Sati recurs about every 29.5 years.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The three phases are rising, peak and setting, and the peak, Saturn over the Moon sign itself, is traditionally read as the most intense. Tradition reads Sade Sati as testing the matters of the Moon, mind, peace, home and mother, and as a time to be steady and avoid haste. Saturn entered sidereal Pisces on 29 March 2025, so Moon signs in and around Pisces are in one of the three phases now.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A dosha is one factor in a chart, never the whole chart. Use it beside the full picture: the houses, the dasha running, and the two charts in a match. Any reading that treats a dosha as a prediction about a marriage on its own is reading one line and ignoring the page.
            </p>
          </div>
        </section>

        {/* Section 9: Predictions by topic, and what no reading can promise */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Topics</span>
            </div>
            <h2 id="predictions-by-topic" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Predictions by topic, and what no reading can promise
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth is asked about every part of life, and the honest reading separates the topics a chart can speak to from the promises no chart can keep. A reading works from the houses, the dasha running and the transits, and each topic has its own houses and its own timing. Here are the topics people ask about most, and what each one is read from.
            </p>
            <ul className="max-w-3xl list-disc space-y-2 pl-5 text-sm text-slate-600 leading-relaxed">
              <li>
                <strong className="font-bold text-slate-900">Career.</strong>{' '}
                The 10th house, its lord, and the D10 chart. The dasha running sets the timing, and Saturn&apos;s condition is read for discipline and structure.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Marriage.</strong>{' '}
                The 7th house, its lord, Venus, and the D9 chart. The match is read from two charts together, never one.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Love.</strong>{' '}
                Venus, the 5th house and the 7th house. A name-based score is a different tool; see{' '}
                <a
                  href="/blog/how-love-calculator-works/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog/how-love-calculator-works/');
                  }}
                  className="text-rose-600 hover:underline font-semibold"
                >
                  how love calculators work
                </a>{' '}
                if you want that kind of reading.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Health.</strong>{' '}
                The 1st house, the 6th house and the Moon. Tradition reads the body from the Lagna and the mind from the Moon.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Wealth.</strong>{' '}
                The 2nd house, the 11th house and Jupiter. Dhana yogas are links between the lords of the 2nd, 11th, 5th and 9th houses.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Children.</strong>{' '}
                The 5th house, its lord and Jupiter. The dasha running is read for timing.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Education.</strong>{' '}
                The 4th and 5th houses, Mercury and Jupiter. The dasha of Mercury or Jupiter is the period tradition watches.
              </li>
              <li>
                <strong className="font-bold text-slate-900">Business.</strong>{' '}
                The 7th house for partnership, the 10th for public standing, and Mercury for trade and speech.
              </li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Some sites promise exact future predictions free, and the promise itself is the warning. No chart can fix a date for a job or a wedding, because a chart gives periods and themes, not appointments. A dasha tells you which planet&apos;s years you are in; a transit tells you which signs the slow planets are crossing; neither names a day. A reading that names a date is selling certainty the method does not contain, and the honest version says what is favoured, what needs care, and when the period changes.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That honesty is also the test for any prediction you are given. Ask which house it comes from, which dasha is running, and what would change the answer. A reading that can name its sources is a reading you can weigh; a reading that cannot is a claim, not a chart.
            </p>
          </div>
        </section>

        {/* Section 10: Free astrology, apps and AI astrologers */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Apps and AI</span>
            </div>
            <h2 id="free-astrology-apps-and-ai" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Free astrology, apps and AI astrologers
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth is free in the browser here, and the word free needs a plain definition. Free means the reading, the chart and the report cost nothing and need no sign-up. It does not mean the reading is thin: the free chart here shows the same signs, houses and dasha as a paid one, because the arithmetic is the same and the arithmetic is free. What a paid reading adds is a person&apos;s time, not a different sky.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An astrology app puts the reading on your phone, and the choice between an app and the browser is practical, not astrological. An app is worth keeping if it shows its working: the chart, the reasons, and what is easy and what needs care. The best astrology app is the one that does that and leaves the decision to you, not the one with the loudest promise.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A free astrology app that hides the chart and shows only a verdict is giving you less than the browser tool here, which shows the chart first. Astrology online is the same reading in the browser, and the browser needs nothing installed.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An AI astrologer is the newest form of the same reading. It takes your birth details, draws the chart, and writes the interpretation in sentences, sometimes across many life areas at once. The useful question is the same as for any reading: does it show the chart and the reasons, or only the verdict?
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              An AI reading that names the houses, the dasha and the transits behind each sentence is a reading you can check; one that only gives a score is not. The chart is the evidence, and any tool that hides it is asking you to trust the tool instead of the sky.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Searches such as hosur online horoscope show the same habit at town level: people look for a horoscope service near them, and the answer is the same chart read in the browser. Astrology by date of birth does not change by town; only the language it is read in. A horoscope in Hindi by date of birth explains the chart in Hindi, and a horoscope in English explains it in English; the chart does not change, only the language does.
            </p>
          </div>
        </section>

        {/* Section 11: Is astrology a science? (dark) */}
        <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
              Evidence
            </span>
            <h2 id="is-astrology-a-science" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
              Is astrology a science?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Astrology by date of birth is a tradition, not a science, and the distinction matters because it decides what a reading can claim. The positions are astronomy: the Sun, the Moon and the planets stood where the chart says they stood, and any ephemeris will confirm that. The interpretation, that those positions describe a personality or time an event, is a traditional claim, and it is the claim the evidence has tested.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The cleanest single test is Shawn Carlson&apos;s double-blind study, published in Nature on 5 December 1985. Astrologers who had helped design the test matched natal charts to the correct personality profile in 40 of 116 trials, a hit rate of 34 percent. Chance alone predicts 33 percent, and the astrologers themselves had predicted at least 50 percent.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              The study was designed with the astrologers&apos; own research council, and the procedures were agreed in advance as a fair test. A 2009 reanalysis by Suitbert Ertel reported a slight, marginally significant advantage in the same data and disputed Carlson&apos;s conclusion, while stating that this did not establish astrology empirically. Both sides of the debate cite the same study, and that is the honest state of the evidence: one well-designed test that came out at chance, and a reanalysis that found a small effect at best.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              That does not make the tradition worthless, and it does not make it science. Millions of people use it to reflect on their lives, to mark time, and to talk about marriage and family, and those uses are real whether or not the mechanism is. What it does mean is that a reading should never be presented as a scientific finding, and a chart should never be used to decide a medical, legal or financial question. Read it as a tradition to reflect with, not a fact to decide by.
            </p>
          </div>
        </section>

        {/* Section 12: Horoscope tomorrow, today and every day */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <span>Daily</span>
            </div>
            <h2 id="horoscope-tomorrow-and-daily" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Horoscope tomorrow, today and every day
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth also answers the shortest question: what about tomorrow. A horoscope tomorrow reading looks one day ahead, and a daily horoscope reads the chart for one day: what the day favours, and what needs care. A weekly horoscope stretches that reading over seven days, and a monthly horoscope over a month. The monthly reading for June, for example, is simply the June horoscope, the month&apos;s chart read in full.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Moon is the main reason the daily horoscope changes. It moves about 13 degrees a day, enters a new nakshatra roughly every 24 hours and a new zodiac sign every two and a quarter days, so the sky itself is different every morning.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Astrology by date of birth reads the daily change from the Moon first, because it is the fastest body in the chart. The slow planets set the background for months, and the Moon sets the day. That is why a daily horoscope written for a Sun sign can feel right one day and wrong the next: the Sun sign has not changed, but the Moon has moved on.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When you ask for my horoscope, you are asking for the chart read for one day, and the honest version says which day it is for. A horoscope without a date is a horoscope for no day in particular, and the date is what makes it a reading rather than a paragraph. The daily reading lives beside the birth chart, not instead of it: the birth chart is the map, and the daily horoscope is the weather on it. For the marriage question itself, the{' '}
              <a
                href="/blog/love-vs-arranged-marriage/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog/love-vs-arranged-marriage/');
                }}
                className="text-rose-600 hover:underline font-semibold"
              >
                love or arranged marriage
              </a>{' '}
              guide compares the two paths, and the daily reading cannot answer that question on its own.
            </p>
          </div>
        </section>
      </div>

      <RelatedTools currentToolId="astrology" onNavigate={onNavigate} />
      <RelatedArticles
        onNavigate={onNavigate}
        preferredSlugs={['love-compatibility-by-date-of-birth', 'how-love-calculator-works']}
      />
      <FAQSection faqs={faqs} />
    </div>
  );
};
