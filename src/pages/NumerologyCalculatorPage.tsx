import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { FAQSection, FAQItem } from '../components/FAQSection';
import { NumerologyCalculatorTool } from '../components/NumerologyCalculatorTool';
import numerologyNumbersGrid from '../assets/images/numerology-calculator-numbers-grid.webp';
import numerologyLifePathJourney from '../assets/images/numerology-calculator-life-path-journey.webp';
import { Hash } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const NumerologyCalculatorPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs: FAQItem[] = [
    {
      question: "What does a numerology calculator show?",
      answer: "It works out the numbers in this guide from your date of birth and your full name, and shows each one with its planet, its lucky day and its colour. The totals and the reduction are shown, so you can check each total by hand.",
    },
    {
      question: "How accurate is a numerology calculator?",
      answer: "The arithmetic is exact, and the meanings are traditional. Numerology is a belief system, not a science, and no study has shown that numbers from a birth date predict personality or events. Use the numbers as prompts for reflection, not as verdicts, and never use a lucky number to decide gambling, investment or other consequential choices.",
    },
    {
      question: "What is the difference between the life path number and the birth number?",
      answer: "The life path number, the Bhagyank, uses every digit of the full date of birth. The birth number, the Mulank, uses only the day of the month. The life path is read as the direction of a life, and the birth number as everyday nature. Both stay fixed for life.",
    },
    {
      question: "What is the difference between Chaldean and Pythagorean numerology?",
      answer: "Pythagorean values follow the alphabet in order, A to I as 1 to 9, while Chaldean values follow the sound of each letter, 1 to 8, with 9 kept apart. The same name therefore totals differently in each system, so pick one and stay with it for a whole reading.",
    },
    {
      question: "What are pinnacle cycles in numerology?",
      answer: "Pinnacle cycles are four long phases of life in Western numerology. Each phase has a pinnacle number, its theme, and a challenge number, the lesson it asks you to practise. The first phase runs from birth to age 36 minus your life path number, the next two last nine years each, and the fourth runs for the rest of life. They describe tendencies, not events.",
    },
    {
      question: "What is Shodhyapinda?",
      answer: "Shodhyapinda is a figure used in Vedic astrology, not in numerology itself. It comes from Ashtakavarga, after the Trikona and Ekadhipatya reductions, by combining Rashi Pinda and Graha Pinda. It is calculated from a birth chart, so it needs the birth time and place, and it is not something a numerology calculator can work out from a date alone.",
    },
    {
      question: "Is numerology part of Vedic astrology?",
      answer: "No. Numerology is a separate system: it reads the numbers in a date and a name, not where the planets stood at birth. It quotes no classical verse, and it needs no birth time and no birth place. A birth chart and a numerology reading answer different questions, and they are best read side by side rather than mixed together.",
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Numerology Calculator',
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
    <div className="bg-slate-50 min-h-screen py-6 sm:py-10">
      <SEOHead
        title="Numerology Calculator: Free Chaldean and Pythagorean Chart"
        description="Numerology calculator: life path, birth number, destiny number and lucky number by date of birth."
        canonicalPath="/numerology-calculator/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Numerology', href: '/numerology/' },
            { label: 'Numerology Calculator', href: '/numerology-calculator/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* ─── Hero Section with Interactive Calculator Tool ─── */}
        <section className="mb-14">
          <NumerologyCalculatorTool />
        </section>

        {/* ─── Comprehensive Guide Copy ─── */}
        <article className="prose prose-slate max-w-none bg-white p-6 sm:p-10 rounded-3xl shadow-xs border border-slate-100">
          <div className="flex items-center gap-2 text-purple-600 font-bold text-xs uppercase tracking-wider mb-2">
            <Hash className="w-4 h-4 text-purple-600" />
            <span>Chaldean & Pythagorean Numerology Guide</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display tracking-tight mb-4">
            Numerology Calculator: Free Life Path, Name and Lucky Number Calculator
          </h1>

          <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium">
            A numerology calculator turns your date of birth and your full name into a small set of numbers, then reads each one back to you. Enter the date and the name, and it gives you a life path number, a birth number, a destiny number, a soul urge number, a personality number and a lucky number, each with its planet and its traditional meaning. The arithmetic is simple addition, and every step is shown, so you can check the result by hand.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Use the{' '}
            <a href="#how-it-works" className="text-purple-600 font-semibold hover:underline">
              numerology calculator
            </a>
            {' '}at the top of this page: type your date of birth and your full name, and read the numbers it returns before you go through the guide below.
          </p>

          <h2 id="what-is-numerology" className="text-2xl font-bold text-slate-900 font-display mt-8 mb-4">
            What Is Numerology?
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Numerology is the practice of reducing a birth date or the letters of a name to a single digit and reading that digit as a description of a person. The method is always the same: add the digits, add again until one digit from 1 to 9 is left, and read the meaning the tradition gives that digit. It is a belief system and a tool for reflection, not a science, and no study has shown that numbers taken from a birth date can predict personality or events.
          </p>

          <h3 id="history-of-numerology" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
            History of Numerology
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The roots are old, but the system most people use today is young. Pythagoras of Samos lived around 570 to 495 BCE and founded his school around 530 BCE in Croton, in southern Italy, teaching that numbers order the world. The Chaldean letter values come from Babylonian number lore, and the Hebrew practice of gematria, reading numbers in words, is genuinely ancient.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The modern life path system, though, was assembled in the early 1900s. The word numerology itself is recorded in English only from about 1907. L. Dow Balliett published The Philosophy of Numbers in the early 20th century and popularised the digit reduction method. Cheiro, the Irish palmist William John Warner, published his Book of Numbers in 1926, and that book became the standard reference for the Chaldean system as it is practised today.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            People turn to numerology for the same reason they read a horoscope: to reflect on strengths, timing and choices. The benefits are practical ones.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A single number gives you a short label for a tendency, a date gives you a cycle to plan around, and a name total gives you a way to compare spellings. None of it is a verdict. Treat the numbers as prompts for self reflection, and they stay useful.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Numerology reads numbers, not planet positions. It is a separate system from astrology, and it works from letters and dates alone, with no birth time and no birth place needed. A{' '}
            <a
              href="/birth-chart-calculator/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/birth-chart-calculator/');
              }}
              className="text-purple-600 font-semibold hover:underline"
            >
              birth chart calculator
            </a>
            {' '}reads where the planets actually stood at your birth, which is a different calculation from the one on this page.
          </p>

          <h2 id="how-it-works" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            How a Numerology Calculator Works
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Numerology calculator results are only as good as the input, so the tool asks for two things and nothing else. It needs your date of birth, written as day, month and year, and your full name, spelled the way it appears on your birth certificate. From those two inputs it works out every core number in one pass.
          </p>

          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>Enter your date of birth. The day gives your birth number, and the whole date gives your destiny number.</li>
            <li>Enter your full name. Every letter gets a value from the chart, and the totals give your destiny, soul urge and personality numbers.</li>
            <li>Read the result. Each number comes with its ruling planet, its traditional meaning, and your lucky numbers, day and colour.</li>
            <li>Check the working. The calculator shows the totals and the reduction for each number, so you can check each total by hand instead of trusting a single number.</li>
          </ol>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A numerology calculator does the adding for you, but the adding is the whole method. There is no hidden step. If two calculators disagree on the same date, they are using different rules for master numbers or different letter charts, and this guide explains both differences below.
          </p>

          <figure className="my-8">
            <img
              src={numerologyNumbersGrid}
              alt="Glowing number grid on a dark indigo background, illustrating the number tables a numerology calculator uses to turn letters and dates into numbers"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              The number tables behind the calculator: every letter and date is reduced to a single number from 1 to 9.
            </figcaption>
          </figure>

          <h2 id="life-path-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Life Path Number
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The life path number is the first number most people meet in numerology, and it comes from the full date of birth. It is read as the broad direction of a life, the strengths you bring and the lessons you keep meeting. The number never changes, because the date you were born never changes.
          </p>

          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>Write the full date of birth as digits, day, month and year.</li>
            <li>Add every digit together.</li>
            <li>Add the digits of the total again until one digit from 1 to 9 is left.</li>
            <li>Stop early only if you land on 11, 22 or 33, the master numbers.</li>
          </ol>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take 14 March 1988. Add every digit: 1 + 4 + 3 + 1 + 9 + 8 + 8 = 34. Add again: 3 + 4 = 7.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The life path is 7. A numerology calculator by date of birth does this in one step.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The two standard methods can disagree, and only on master numbers. Adding all the digits of 28 November 1979 gives 38, then 11, a master number. Reducing the month, the day and the year separately gives 11 + 1 + 8 = 20, then 2.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            One method says 11, the other says 2. Most modern calculators reduce the parts separately, while much of the older literature adds everything in one line. If your date is one where the methods split, note which rule your calculator uses before you compare results.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The master numbers are read as stronger forms of their roots. The number 11 is read as a 2 at higher voltage, 22 as a 4 that builds on a large scale, and 33 as a 6 whose care extends past the family. The number 33 is the rarest of the three, and some readers keep it only when the arithmetic hands it over without forcing.
          </p>

          <figure className="my-8">
            <img
              src={numerologyLifePathJourney}
              alt="Stepping stones winding through a garden at dusk, symbolising the life path journey behind a numerology reading"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              One number at a time:{' '}
              <a
                href="/life-path-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/life-path-calculator/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                your chart is a path
              </a>
              {' '}, not a single step.
            </figcaption>
          </figure>

          <h2 id="mulank-bhagyank" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Birth Number (Mulank) and Bhagyank
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Indian numerology starts with two numbers from one date of birth. Mulank, also spelt moolank, is the birth number, and it comes from the day of the month alone. Bhagyank is the destiny number, and it comes from every digit of the full date. Mulank describes the person, and Bhagyank describes the course life tends to take.
          </p>

          <h3 id="how-to-calculate-mulank" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
            How to Calculate Mulank
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take the day of the month only, and add its digits until one digit from 1 to 9 is left. For 17 March 1985, the day is 17, so 1 + 7 = 8. The Mulank is 8, ruled by Saturn.
          </p>

          <h3 id="how-to-calculate-bhagyank" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
            How to Calculate Bhagyank
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Add every digit of the full date, then keep adding the digits of the total until one digit is left. For 17 March 1985, 1 + 7 + 0 + 3 + 1 + 9 + 8 + 5 = 34, then 3 + 4 = 7. The Bhagyank is 7, ruled by Ketu.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Birth Number (Mulank) and Bhagyank</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold"></th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Mulank</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Bhagyank</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Also called</td>
                  <td className="px-4 py-2 text-slate-700">Root number, driver, birth number</td>
                  <td className="px-4 py-2 text-slate-700">Destiny number, conductor, life path number</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Uses</td>
                  <td className="px-4 py-2 text-slate-700">Day of the month only</td>
                  <td className="px-4 py-2 text-slate-700">Every digit of the full date</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Example, 17 March 1985</td>
                  <td className="px-4 py-2 text-slate-700">1 + 7 = 8</td>
                  <td className="px-4 py-2 text-slate-700">34 then 7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Planet</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 text-slate-700">Ketu</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Read as</td>
                  <td className="px-4 py-2 text-slate-700">Everyday nature, how you act</td>
                  <td className="px-4 py-2 text-slate-700">Direction of life, where it tends to go</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The numerology calculator on this page shows both numbers with their planets, so you can see the pair at a glance.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Indian practice reduces every total to a single digit, so 11, 22 and 33 are not kept as master numbers for Mulank or Bhagyank. A person born on the 29th has Mulank 2, because 2 + 9 = 11 and 1 + 1 = 2. The two numbers are read together: when their planets are friendly, what you want and where life takes you tend to agree, and when they are opposed, people often describe a tug of war between ambition and circumstance.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Your date of birth also powers a{' '}
            <a
              href="/love-calculator-by-date-of-birth/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/love-calculator-by-date-of-birth/');
              }}
              className="text-purple-600 font-semibold hover:underline"
            >
              date of birth calculator
            </a>
            {' '}that reads love compatibility from the same digits. The Mulank and the Bhagyank stay fixed for life, since both come from the date you were born.
          </p>

          <h2 id="destiny-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Destiny Number and Expression Number
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The destiny number, also called the expression number, comes from your full birth name, not from your date. Convert each letter to a digit with the Pythagorean chart, add the digits, and reduce the total to a single digit, keeping 11, 22 or 33 if your system uses master numbers. It is read as the talents and working style you bring with you.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Destiny Number and Expression Number</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Digit</th>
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

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The pattern is simple: A is 1 through I is 9, then J starts again at 1, and so on. A letter&apos;s value is its position in the alphabet reduced to a single digit.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take the name ALICE: A 1 + L 3 + I 9 + C 3 + E 5 = 21, then 2 + 1 = 3. The expression number for ALICE is 3. A numerology calculator name check uses the full birth name, including every middle name, because changing a spelling changes the result.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Adding every letter first and reducing each name first can give different numbers for the same name. One published example, JORDAN AVERY LEE, totals 65 and reduces to 11 when every letter is added first, but reducing each name first gives a different result. If you compare two calculators and they disagree, check which order each one uses. The full name reading is covered in more depth under{' '}
            <a
              href="/numerology/name-numerology/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/numerology/name-numerology/');
              }}
              className="text-purple-600 font-semibold hover:underline"
            >
              name numerology
            </a>
            {' '}, where the same chart is worked through letter by letter.
          </p>

          <h2 id="soul-urge-personality" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Soul Urge Number and Personality Number
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Two more numbers come from the same name, split by letter type. The soul urge number, also called the heart&apos;s desire number, uses only the vowels of the full birth name. The personality number uses only the consonants. Together with the destiny number, they are one calculation split in two: vowels plus consonants equals the whole name.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The vowel values in the Pythagorean chart are A 1, E 5, I 9, O 6 and U 3. Take the name EMILY STONE. The vowels are E, I, O and E, and they give 5 + 9 + 6 + 5 = 25, then 2 + 5 = 7.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The soul urge is 7. The consonants give the personality number, which is read as the first impression you make on strangers. The soul urge is read as what you want privately, the motive behind the choices, while the personality number is read as how you land on people you have just met.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The letter Y is the one point the tradition has never settled. Three rules are in use: Y is always a consonant, Y is a vowel when it makes the vowel sound, and Y is a vowel only when the syllable has no other vowel. The majority position in the books is the second rule, so Y is a vowel in Lynn and Mary and a consonant in Yvonne and Yolanda. Treating Y as a vowel changes both the soul urge and the personality number, while the destiny number stays the same, so always check which rule a calculator follows. This calculator uses the first rule, Y is always a consonant, so the Y in EMILY STONE counts with the consonants.
          </p>

          <h2 id="chaldean-numerology" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Chaldean Numerology
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Chaldean numerology is a name based system that gives every letter a value from 1 to 8 according to its sound, not its alphabetical position. The number 9 is held sacred, so no letter carries it, and 9 appears only as the result of a calculation. A Chaldean numerology calculator uses this chart, and it is the system most Indian name numerology follows.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Chaldean Numerology</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Value</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Letters</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet in Cheiro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">A, I, J, Q, Y</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">B, K, R</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">C, G, L, S</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">D, M, T</td>
                  <td className="px-4 py-2 text-slate-700">Uranus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">E, H, N, X</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">U, V, W</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">O, Z</td>
                  <td className="px-4 py-2 text-slate-700">Neptune</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">F, P</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">No letter</td>
                  <td className="px-4 py-2 text-slate-700">Mars, as a result only</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Letters that sound alike share a value: the vowels A and I and the semi vowels J and Y are all 1, the labials F and P are 8, and U, V and W are 6. The Chaldean chart is the chart to use when a name is read the Indian way, and it is the chart behind most name correction work in India.
          </p>

          <h3 id="significance-alphabets" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display tracking-tight mt-6 mb-3">
            The Significance of the Alphabets A to Z
          </h3>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The significance of the alphabets A to Z is that every letter in a name carries a fixed value, so the total is worked out the same way by anyone who uses the chart. That is why two calculators agree on a Chaldean name number when they use the same chart, and disagree only when their charts differ.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Give each letter its value from the chart and add them. The total is the compound number, and reducing it gives the single digit. Read both.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take the name Priya Sharma: Priya is P 8 + R 2 + I 1 + Y 1 + A 1 = 13, and Sharma is S 3 + H 5 + A 1 + R 2 + M 4 + A 1 = 16. Add the two parts: 13 + 16 = 29. Reduce 29: 2 + 9 = 11, a master number, so it is kept. Priya Sharma carries the compound number 29 and the single number 11.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Cheiro gave each compound number from 10 to 52 a short title and a meaning. The compound 13 is read as change and upheaval with real power when it is used selflessly, 14 as movement and travel with care needed over money, 16 as a caution number, 17 as the star of spiritual rising, and 19 as one of the most fortunate. Two people can both be a 6, yet one reaches it through 24 and another through 15, and their compound numbers read quite differently.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The Chaldean system as practised today was written down by Cheiro in 1926. The Babylonians never wrote names with these letter values, and the claimed Babylonian pedigree cannot be verified. The table as we have it is a modern esoteric construction, and minor variants circulate between authors.
          </p>

          <h2 id="chaldean-vs-pythagorean" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Chaldean vs Pythagorean
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The two systems disagree on the same name, because they assign different values to the same letters. The Pythagorean chart runs A to I as 1 to 9 and starts again, so every letter from 1 to 9 is used. The Chaldean chart groups letters by sound, runs only 1 to 8, and keeps 9 apart. The numerology calculator on this page shows both charts side by side, and the same name will often give a different total in each.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Chaldean vs Pythagorean</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold"></th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Chaldean</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Pythagorean</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Letter values</td>
                  <td className="px-4 py-2 text-slate-700">1 to 8, by sound</td>
                  <td className="px-4 py-2 text-slate-700">1 to 9, in alphabet order</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">The number 9</td>
                  <td className="px-4 py-2 text-slate-700">Sacred, no letter carries it</td>
                  <td className="px-4 py-2 text-slate-700">I and R carry 9</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Compound number</td>
                  <td className="px-4 py-2 text-slate-700">Read alongside the single digit</td>
                  <td className="px-4 py-2 text-slate-700">Usually reduced away</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Master numbers</td>
                  <td className="px-4 py-2 text-slate-700">Kept when the total lands on them</td>
                  <td className="px-4 py-2 text-slate-700">11, 22 and 33 kept</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Used most for</td>
                  <td className="px-4 py-2 text-slate-700">Names, in Indian practice</td>
                  <td className="px-4 py-2 text-slate-700">Names and dates, in Western practice</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-slate-700">Origin</td>
                  <td className="px-4 py-2 text-slate-700">Cheiro, Book of Numbers, 1926</td>
                  <td className="px-4 py-2 text-slate-700">Modern Western, early 1900s</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Neither system is older in the form you use it today. The Chaldean name is older, but the letter table as printed now comes from Cheiro. The Pythagorean name honours Pythagoras, but the alphabet mapping was assembled in the nineteenth and twentieth centuries. Pick one system and stay with it for a whole reading, because mixing the two gives numbers that cannot be compared.
          </p>

          <h2 id="number-meanings" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Number Meanings 1 to 9
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every number from 1 to 9 carries a ruling planet, a lucky day, a colour and a core theme in the Indian reading. The planet gives the number its character, and the lucky day and colour follow the planet, not the number itself. Rahu is read like Saturn, so 4 takes Saturday, and Ketu is read like Mars, so 7 takes Tuesday.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Number Meanings 1 to 9</caption>
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Lucky day</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Lucky colour</th>
                  <th scope="col" className="px-4 py-2.5 text-left font-bold">Core theme</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  <td className="px-4 py-2 text-slate-700">Sun</td>
                  <td className="px-4 py-2 text-slate-700">Sunday</td>
                  <td className="px-4 py-2 text-slate-700">Gold, orange</td>
                  <td className="px-4 py-2 text-slate-700">Leadership, independence</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  <td className="px-4 py-2 text-slate-700">Moon</td>
                  <td className="px-4 py-2 text-slate-700">Monday</td>
                  <td className="px-4 py-2 text-slate-700">White, cream</td>
                  <td className="px-4 py-2 text-slate-700">Sensitivity, partnership</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  <td className="px-4 py-2 text-slate-700">Jupiter</td>
                  <td className="px-4 py-2 text-slate-700">Thursday</td>
                  <td className="px-4 py-2 text-slate-700">Yellow</td>
                  <td className="px-4 py-2 text-slate-700">Expression, learning</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  <td className="px-4 py-2 text-slate-700">Rahu</td>
                  <td className="px-4 py-2 text-slate-700">Saturday</td>
                  <td className="px-4 py-2 text-slate-700">Smoky grey</td>
                  <td className="px-4 py-2 text-slate-700">Discipline, structure</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  <td className="px-4 py-2 text-slate-700">Mercury</td>
                  <td className="px-4 py-2 text-slate-700">Wednesday</td>
                  <td className="px-4 py-2 text-slate-700">Green</td>
                  <td className="px-4 py-2 text-slate-700">Change, freedom</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  <td className="px-4 py-2 text-slate-700">Venus</td>
                  <td className="px-4 py-2 text-slate-700">Friday</td>
                  <td className="px-4 py-2 text-slate-700">White, pale pink</td>
                  <td className="px-4 py-2 text-slate-700">Harmony, responsibility</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  <td className="px-4 py-2 text-slate-700">Ketu</td>
                  <td className="px-4 py-2 text-slate-700">Tuesday</td>
                  <td className="px-4 py-2 text-slate-700">Ash, brown</td>
                  <td className="px-4 py-2 text-slate-700">Analysis, spirituality</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  <td className="px-4 py-2 text-slate-700">Saturn</td>
                  <td className="px-4 py-2 text-slate-700">Saturday</td>
                  <td className="px-4 py-2 text-slate-700">Dark blue, black</td>
                  <td className="px-4 py-2 text-slate-700">Ambition, endurance</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  <td className="px-4 py-2 text-slate-700">Mars</td>
                  <td className="px-4 py-2 text-slate-700">Tuesday</td>
                  <td className="px-4 py-2 text-slate-700">Red</td>
                  <td className="px-4 py-2 text-slate-700">Compassion, completion</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Different lists sometimes add a second lucky day for a number, so treat the day and the colour as a traditional association, not a fixed rule. The planet column is the part that stays the same across sources: 1 Sun, 2 Moon, 3 Jupiter, 4 Rahu, 5 Mercury, 6 Venus, 7 Ketu, 8 Saturn and 9 Mars.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            One difference is worth knowing. The Indian reading gives 4 to Rahu and 7 to Ketu, the two lunar nodes, which are shadow points rather than physical planets. Western numerology following Cheiro gives 4 to Uranus and 7 to Neptune. The digit is the same, and the meanings drift apart, so when a Western source and an Indian source disagree on 4 or 7, that is usually why.
          </p>

          <h2 id="lucky-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Lucky Number and Fortune Number
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A lucky number is a digit a person treats as personally auspicious, something they might pick for a seat, a date or a ticket. There is no single official method for finding one from a birth date, and that is the first honest thing to say about it. Three common methods give different answers from the same date, so a small set of numbers is more honest than a single verdict.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The first method reduces everything to one digit: add all the digits of the date and reduce to a single digit. For 14 July 1987, 1 + 4 + 0 + 7 + 1 + 9 + 8 + 7 = 37, then 3 + 7 = 10, then 1 + 0 = 1. The single lucky number is 1.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The second method keeps the components: the day 14 gives 5, the month 7 stays 7, and the year 1987 gives 25 then 7, so the set is 5 and 7. The third method notes the digits that repeat in the date: in 14 July 1987, 7 appears twice and 1 appears twice, so the set is 1 and 7.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            In the Vedic system the primary lucky number is the Mulank, the day of the month reduced to one digit. Born on the 27th, 2 + 7 = 9, so the lucky number is 9.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Your lucky numbers are then your Mulank itself plus its friendly numbers, the numbers whose planets are natural friends of your Mulank&apos;s planet. A Mulank 2, the Moon, has lucky numbers 1, 2, 3 and 5. This numerology calculator also gives your lucky number by date of birth in the same way, starting from the Mulank and adding its friends.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The fortune number is the Bhagyank. Bhagyank joins bhagya, fortune, with anka, number, so it is the number of one&apos;s lot in life. It is the same calculation as the life path number, every digit of the full date added and reduced. When someone asks for a fortune number, the Bhagyank is the number they are usually asking for, and it is read as the direction life tends to take rather than a guarantee. The calculator on this page combines the life path number with the name number when a name is entered, so the fortune number it shows is the combined reading; enter the date alone to see the Bhagyank on its own.
          </p>

          <h2 id="personal-year-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Personal Year Number
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The personal year number is the one number in numerology that moves. It runs in a nine year cycle, and each year carries a different task, from the standing start of a 1 to the clearing out of a 9. It is calculated from the birth month, the birth day and the calendar year you want to read. The birth year is not used, which is what makes the number move from year to year.
          </p>

          <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
            <li>Reduce your birth month to a single digit.</li>
            <li>Reduce your birth day to a single digit.</li>
            <li>Reduce the calendar year you want to read, not your birth year.</li>
            <li>Add the three together and reduce to a single digit.</li>
          </ol>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take someone born on 19 March, reading the year 2026. The month is 3, the day 19 gives 1 + 9 = 10 then 1, and the year 2026 gives 2 + 0 + 2 + 6 = 10 then 1. Add them: 3 + 1 + 1 = 5.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The personal year for 2026 is 5. A numerology calculator that reads a year needs only the month, the day and the year, so it is the one number an incomplete birth record cannot damage.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The digits of 2027 add to 11, so 2027 is a universal year 11, written 11/2. The universal year is the same for everyone alive that year, and your personal year is your own share of it. Each new calendar year moves the personal year up by one, and after 9 the cycle starts again at 1.
          </p>

          <h2 id="mobile-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Mobile Number Numerology
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Mobile number numerology adds up every digit of your phone number, without the country code, and reduces the total to one digit from 1 to 9. The number you use every day is read the same way as any other number in the system, and then it is checked against your life path and birth number.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Drop the country code first. For an Indian number, leave out +91, and leave out a leading 0. Then add all ten digits and reduce.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            For 98765 43210: 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0 = 45, then 4 + 5 = 9. The total is 9, ruled by Mars. A mobile numerology calculator does this in one step, and it shows the compound total of 45 alongside the single digit of 9.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The last 4 digits of mobile number numerology reads the final four digits on their own, because those are the ones people dial and remember, and often the only part you can choose when you pick a new SIM. For 98765 43210, the last four are 3210, and 3 + 2 + 1 + 0 = 6. The daily energy number is 6. The full total is the main reading, and the last four sit beside it.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A lucky mobile number analysis compares the total with your own numbers. This calculator compares the mobile total with your Mulank&apos;s friendly numbers, the list shown beside your result, so a total in that list is read as harmonious and one in the clash list as challenging.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Some books group the numbers into families instead, 1-5-7, 2-4-8 and 3-6-9, and read a total in the same family as your number as a good fit. Including the country code changes the result: 98765 43210 totals 45 and reduces to 9, but adding +91 gives 55 and reduces to 1, so always leave the code out.
          </p>

          <h2 id="vehicle-number" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Vehicle Number Numerology
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Vehicle number numerology reduces a car or bike registration to a single digit and reads it against your birth numbers. This calculator reads the whole plate: the letters by their Chaldean values and every digit, added together and reduced to one digit. A vehicle lucky number calculator is a numerology calculator pointed at a plate, and it uses the same addition as every other tool on this page.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take MH 12 AB 1234. The letters give M 4 + H 5 + A 1 + B 2 = 12, and the digits give 1 + 2 + 1 + 2 + 3 + 4 = 13. Add them: 12 + 13 = 25, then 2 + 5 = 7.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The vehicle number is 7, ruled by Ketu. Take MH 02 CD 4571: the letters give M 4 + H 5 + C 3 + D 4 = 16, and the digits give 0 + 2 + 4 + 5 + 7 + 1 = 19. Add them: 16 + 19 = 35, then 3 + 5 = 8. The vehicle number is 8, ruled by Saturn.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Practitioners differ on which digits to count. Most read only the registration number, the last group of up to four digits, because everything before it is shared with thousands of other vehicles. Some add every digit on the plate, RTO code included.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The two methods give different totals for the same vehicle: MH 12 AB 1234 gives 1 by the registration number and 4 by all digits. This calculator adds the letters as well as every digit, so the same plate gives 7 here. A lucky vehicle number is one whose total is friendly to your Mulank and Bhagyank. For a family vehicle, readers usually go by the person who drives it most, or the one whose name is on the papers.
          </p>

          <h2 id="business-name" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Business Name Numerology
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            A business name number turns the letters of a company, shop or brand name into numbers and adds them to one final number. In numerology that number is read as the energy of the name: how the business comes across and what kind of work it suits. A business numerology calculator reads a company name the same way as a personal name, usually on the Chaldean chart, and then compares the result with the owner&apos;s Mulank and Bhagyank.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take the name Sunrise Bakery. In Chaldean values, SUNRISE is S 3 + U 6 + N 5 + R 2 + I 1 + S 3 + E 5 = 25, and BAKERY is B 2 + A 1 + K 2 + E 5 + R 2 + Y 1 = 13. The total is 25 + 13 = 38, then 3 + 8 = 11, then 1 + 1 = 2, so the business name is read as 38/2. The compound total and the single digit are two layers of one name: the compound carries the reading, and the digit carries the character.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Write each name exactly as customers will see it, on the signboard, the website and the visiting card. If the registered name is different from the brand name, check both. A name whose number sits well with both the owner&apos;s Mulank and Bhagyank is read as supportive, and one that clashes with either is read as a poor fit. A good score is a name the numbers support, not a promise of trade.
          </p>

          <h2 id="lo-shu-grid" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Lo Shu Grid
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The Lo Shu grid lays every digit of your full date of birth on a 3 by 3 square, and shows which energies you carry in surplus, which you carry once, and which are missing entirely. It comes from the Chinese Lo Shu magic square, in which every row, column and diagonal sums to 15, and Indian numerologists adopted it decades ago and merged it with the Chaldean and Vedic system of planetary numbers.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The layout never changes. Each of the nine cells belongs permanently to one number:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
              <caption className="sr-only">Lo Shu Grid</caption>
              <tbody>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-center font-bold text-slate-800">4</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">9</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">2</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-center font-bold text-slate-800">3</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">5</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">7</td>
                </tr>
                <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                  <td className="px-4 py-2 text-center font-bold text-slate-800">8</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">1</td>
                  <td className="px-4 py-2 text-center font-bold text-slate-800">6</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Your digits do not decide where they go, only how many times each cell gets filled. Take a birth date of 27 August 1994, written as 27-08-1994. List every digit: 2, 7, 0, 8, 1, 9, 9, 4.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Drop the zeros, because zero has no cell in the grid. Place each digit in its fixed cell: 2 goes top right, 7 middle right, 8 bottom left, 1 bottom centre, the two 9s top centre, and 4 top left. There is no 3, 5 or 6 anywhere in the date, so those three cells stay empty. The grid holds 4, 9, 9, 2, 7, 8 and 1, with a double 9 and gaps at 3, 5 and 6.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The rows and columns each carry a meaning. The top row, 4, 9 and 2, is the mental plane: thinking, memory and imagination.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The middle row, 3, 5 and 7, is the emotional plane: feeling, sensitivity and spiritual response. The bottom row, 8, 1 and 6, is the practical plane: money, work and physical execution. A row with all three cells filled shows strong energy in that plane, and a row with no numbers present shows an area that needs conscious development.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            The five elements sit behind the grid as well. Each digit carries an element from its planet: 1, 7 and 9 are fire, 2 and 6 are water, 3 is space, 4 and 8 are air, and 5 is earth. A numerology calculator with a Lo Shu grid shows the pattern of filled, empty and repeated cells, and from the date alone, nobody born between 1950 and 2009 fills all nine squares.
          </p>

          <h2 id="tamil-numerology" className="text-2xl font-bold text-slate-900 font-display mt-10 mb-4">
            Numerology Calculator in Tamil
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tamil families use numerology widely for baby names and business names, and the calculators they use work on English spellings. The letter values are the Chaldean ones that most Tamil numerology books use: A, I, J, Q and Y are 1, B, K and R are 2, C, G, L and S are 3, D, M and T are 4, E, H, N and X are 5, U, V and W are 6, O and Z are 7, and F and P are 8. No letter is 9.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Take the name Arun: A 1 + R 2 + U 6 + N 5 = 14, then 1 + 4 = 5. A numerology calculator in Tamil works the same way, on the English spelling, because the letter values are for English letters. That is why the same Tamil name can have different numbers in different spellings, for example Karthik and Karthick. Each spelling is a different set of letters, so each one adds to a different total.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Tamil families usually start a baby name from the birth star: the first syllable of the name follows the star&apos;s padam. Numerology then chooses between names or spellings that already fit the star. Type the name in English letters, the way it will be spelt on certificates, and try other spellings to see how the number changes.
          </p>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Use the numerology calculator above to find your own numbers, then read the section for each one to see what the tradition says it means.
          </p>
        </article>

        {/* ─── FAQs ─── */}
        <FAQSection faqs={faqs} title="Frequently Asked Questions About Numerology" />

        {/* ─── Related Tools ─── */}
        <RelatedTools currentToolId="numerology-calculator" onNavigate={onNavigate} />
      </div>
    </div>
  );
};
