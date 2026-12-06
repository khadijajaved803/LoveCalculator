import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { LifePathTool } from '../components/LifePathTool';
import { Hash } from 'lucide-react';
import lifePathJourneyImage from '../assets/images/life-path-number-journey.webp';
import lifePathStonesImage from '../assets/images/life-path-number-stones.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const LifePathPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'How do I calculate my life path number?',
      answer:
        'Reduce the digits of your birth year to a single number, do the same for the month and the day, then add those three results together and reduce that sum too. At every step, if the running total lands exactly on 11, 22 or 33, it stops reducing right there, and that master number carries through to the end.',
    },
    {
      question: 'What is the rarest life path number?',
      answer:
        'Life path 33 is the rarest overall, landing on only 0.68% of calendar dates from 1900 through 2025. Among the ordinary single digits 1 through 9, 2 is the rarest at 4.77%, because so many of the dates that would otherwise reduce to 2 land on the master number 11 instead.',
    },
    {
      question: 'What are master numbers 11, 22 and 33?',
      answer:
        'They are 11, 22 and 33, the three totals that are kept whole instead of being reduced to a single digit. Each one is read as an intensified form of its root: 11 as a higher 2, 22 as a higher 4 and 33 as a higher 6.',
    },
    {
      question: 'What is the luckiest life path number?',
      answer:
        'There is no objectively luckiest life path number. Numerology does not rank the twelve numbers by fortune, and each carries its own mix of strengths and shadow traits. Some traditions associate 8 with material success because of its link to ambition and authority, and treat the master numbers as carrying extra creative or spiritual charge, but treat any luckiest number claim as folklore rather than a measured result.',
    },
    {
      question: 'Can my life path number change?',
      answer:
        'No. Your life path number is calculated from your date of birth, which never changes, so the number itself stays fixed for life. What can change is how maturely you carry it: the same number can show up as its stronger traits or its shadow side depending on how you grow.',
    },
    {
      question: 'Is the life path number the same as the destiny number?',
      answer:
        'Not always, and the words cause confusion. In classic Western books the destiny number comes from your name, while in Indian usage it means the bhagyank, which comes from your date of birth. So a result worked out from a date is a life path number, and a result worked out from a name is a destiny number.',
    },
    {
      question: 'Is numerology scientific?',
      answer:
        'No. Numerology is a symbolic system with no scientific support, and no study has shown that a life path number predicts anything about a person. It is best used as a frame for reflection on patterns you already notice, not as a prediction of what your life must be.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        'name': 'Life Path Calculator',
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
        title="Life Path Calculator: Number by Date of Birth | Calculate Love"
        description="Life path calculator: find your life path number by date of birth and read its meaning, mulank and bhagyank."
        canonicalPath="/life-path-calculator/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Numerology', href: '/numerology/' },
            { label: 'Life Path Calculator', href: '/life-path-calculator/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-800 text-xs font-semibold mb-3">
            <Hash className="w-3.5 h-3.5 text-purple-600" />
            <span>Life Path, Mulank &amp; Destiny Number</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Life Path Calculator: Find Your Life Path Number by Date of Birth
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Enter your date of birth and get your life path number, your mulank and your destiny
            number in seconds. Free, with no sign-up.
          </p>
        </div>

        {/* Tool Component at the Top */}
        <LifePathTool />

        {/* Guide Content Below Tool */}
        <article className="prose prose-slate max-w-none bg-white p-6 sm:p-10 rounded-3xl shadow-xs border border-slate-100 text-slate-700 leading-relaxed space-y-8 mt-12">
          <section>
            <p className="text-base sm:text-lg leading-relaxed">
              A life path calculator takes your full date of birth and reduces it to a single
              number, 1 to 9, or to one of the master numbers 11, 22 or 33. That number is your
              life path number, the core number of your numerology chart. It is the number most
              readers start with, because it is said to describe your natural strengths, your
              recurring challenges and the general direction of your journey.
            </p>
            <p className="mt-3">
              Use the{' '}
              <a
                href="#how-to-calculate-your-life-path-number"
                className="text-purple-600 hover:underline font-semibold"
              >
                life path calculator
              </a>{' '}
              above to find your number in seconds, or work it out by hand with the five steps
              below.
            </p>
          </section>

          <figure className="my-8">
            <img
              src={lifePathJourneyImage}
              alt="A winding garden path lit by lanterns at dusk, symbolising a life path number journey"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              A lantern-lit path at dusk. Your life path number is the thread that runs through
              a whole life.
            </figcaption>
          </figure>

          <section id="what-is-a-life-path-number">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              What Is a Life Path Number?
            </h2>
            <p>
              A life path number is a single digit, or a master number, reduced from your
              complete date of birth. In numerology it is treated as the core number of your
              chart, the one that describes your natural strengths, your challenges and the
              direction your life tends to take. It comes from your birthday alone, never from
              your name.
            </p>
            <p className="mt-3">
              Think of it as the theme of your story rather than a script. Practitioners say it
              points to your instincts, the lessons you keep meeting, and the environments where
              you feel most like yourself, and that it can reveal your life purpose in broad
              strokes. It does not predict events. It gives you a frame for reflecting on
              patterns you already notice in your own life.
            </p>
            <p className="mt-3">
              Life path calculator results are only as good as the method behind them, so the
              calculation matters more than the number itself. The standard method reduces the
              month, day and year separately, then adds the three results and reduces once more.
              Master numbers 11, 22 and 33 are kept whole at every step. A calculator that adds
              all eight digits of the date in one go can give a different answer, and on about
              13% of dates it does.
            </p>
            <p className="mt-3">
              Numerology is a symbolic interpretive tradition, not a science, so read the
              meanings as reflection prompts rather than fixed predictions. The number is fixed
              for life, because your birth date never changes, but the same number can show its
              strong traits or its shadow side depending on how you grow. What changes is how
              maturely you carry it, not the number itself. A{' '}
              <a
                href="/numerology-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/numerology-calculator/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                numerology calculator
              </a>{' '}
              can work out the rest of your chart too, but the life path is the number to start
              with.
            </p>
          </section>

          <section id="how-to-calculate-your-life-path-number">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              How to Calculate Your Life Path Number
            </h2>
            <p>
              You calculate a life path number by reducing the month, day and year of your birth
              to single digits separately, adding those three results together, then reducing
              that total once more. Follow these five steps.
            </p>
            <ol className="list-decimal pl-5 space-y-2 mt-3">
              <li>
                Write the date with the full four-digit year, for example 14 July 1995.
              </li>
              <li>
                Reduce the month to a single digit. January to September stay as they are,
                October becomes 1, November stays 11, and December becomes 3.
              </li>
              <li>
                Reduce the day to a single digit. Days 1 to 9 stay as they are, 11 and 22 stay
                as they are, and every other day is its digits added, so 15 becomes 6 and 29
                becomes 11.
              </li>
              <li>
                Reduce the year by adding its four digits until one digit is left, or a master
                number. The year 1995 becomes 1 + 9 + 9 + 5 = 24, then 2 + 4 = 6.
              </li>
              <li>
                Add the three results and reduce the total unless it is 11, 22 or 33. For 14
                July 1995 that is 7 + 5 + 6 = 18, then 1 + 8 = 9, so the life path number is 9.
              </li>
            </ol>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  Worked examples of the five-step life path calculation
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Birth date</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Month</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Day</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Year</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Total</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Life path</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">14 July 1995</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                    <td className="px-4 py-2 font-mono text-slate-700">14 to 5</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1995 to 6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7 + 5 + 6 = 18 to 9</td>
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">15 June 1987</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">15 to 6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1987 to 7</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7 + 6 + 6 = 19 to 1</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">6 April 1990</td>
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1990 to 1</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1 + 4 + 6 = 11</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">29 November 1982</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11</td>
                    <td className="px-4 py-2 font-mono text-slate-700">29 to 11</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1982 to 2</td>
                    <td className="px-4 py-2 font-mono text-slate-700">2 + 11 + 11 = 24 to 6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">22 June 2012</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">22</td>
                    <td className="px-4 py-2 font-mono text-slate-700">2012 to 5</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6 + 5 + 22 = 33</td>
                    <td className="px-4 py-2 font-mono text-slate-700">33</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              The life path calculator on this page adds all the digits of your date in one go,
              the Indian bhagyank method, so it agrees with the five steps above on most dates
              but gives a different number on about 13% of them. If the two disagree, check
              which method you used, because the usual cause is a master number reduced when it
              should have been kept, or the digits added in one go instead of in parts. A{' '}
              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                date of birth calculator
              </a>{' '}
              uses the same birth date for a different reading, so the two tools agree on the
              date but answer different questions.
            </p>
          </section>

          <section id="common-mistakes">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Common Mistakes That Give the Wrong Number
            </h2>
            <p>
              Most wrong answers come from four mistakes, and each one is easy to make.
            </p>
            <ul className="list-disc pl-5 space-y-2 mt-3">
              <li>
                Reducing a master number. November is month 11, and turning it into 1 + 1 = 2
                changes the total and often the answer.
              </li>
              <li>
                Adding every digit of the date in one go. It looks equivalent, but it skips the
                master-number check at each step, and it lands on a different number for about
                13% of dates from 1940 through 2010.
              </li>
              <li>
                Using a two-digit year. Entering 90 instead of 1990 reduces the year to 9
                instead of 1, and 6 April 1990 comes out as 1 instead of 11.
              </li>
              <li>
                Checking for master numbers only at the end. The check applies to the year, the
                month, the day and the total, not just the final sum.
              </li>
            </ul>
            <p className="mt-3">
              November 29, 1982 is the date most people get wrong. The month 11 and the day 29
              to 11 both stay as they are, but the total 2 + 11 + 11 = 24 is not a master
              number, so it reduces to 6. Add all the digits at once instead and you get 33,
              which is a different number entirely. A life path calculator that follows the five
              steps above will give 6 for this date, and that is the answer the standard method
              gives.
            </p>
          </section>

          <figure className="my-8">
            <img
              src={lifePathStonesImage}
              alt="Nine glowing stones in a spiral on dark indigo ground, one for each life path number from 1 to 9"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Nine stones, nine numbers. Each life path number from 1 to 9 has its own
              traditional reading.
            </figcaption>
          </figure>

          <section id="life-path-number-meanings">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              What Each Life Path Number Means
            </h2>
            <p>
              Each life path number carries a traditional set of traits, a strength and a shadow
              side. The table below gives the short version for all twelve numbers, and the
              sections after it look closer at the two numbers people search for most.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  Short meanings for all twelve life path numbers
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Core traits</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Shadow side</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                    <td className="px-4 py-2 text-slate-700">The Pioneer</td>
                    <td className="px-4 py-2 text-slate-700">Independence, initiative, leadership</td>
                    <td className="px-4 py-2 text-slate-700">Impatience, going it alone too long</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">2</td>
                    <td className="px-4 py-2 text-slate-700">The Diplomat</td>
                    <td className="px-4 py-2 text-slate-700">Sensitivity, cooperation, mediation</td>
                    <td className="px-4 py-2 text-slate-700">Avoiding conflict, disappearing into others</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">3</td>
                    <td className="px-4 py-2 text-slate-700">The Creator</td>
                    <td className="px-4 py-2 text-slate-700">Expression, creativity, sociability</td>
                    <td className="px-4 py-2 text-slate-700">Scattered, starting more than finishing</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                    <td className="px-4 py-2 text-slate-700">The Builder</td>
                    <td className="px-4 py-2 text-slate-700">Structure, discipline, steady effort</td>
                    <td className="px-4 py-2 text-slate-700">Rigid, overworked, resistant to change</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">5</td>
                    <td className="px-4 py-2 text-slate-700">The Voyager</td>
                    <td className="px-4 py-2 text-slate-700">Freedom, curiosity, adaptability</td>
                    <td className="px-4 py-2 text-slate-700">Commitment-averse, constant restart</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 text-slate-700">The Nurturer</td>
                    <td className="px-4 py-2 text-slate-700">Responsibility, care, family</td>
                    <td className="px-4 py-2 text-slate-700">Carrying everyone else&apos;s load</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">The Seeker</td>
                    <td className="px-4 py-2 text-slate-700">Analysis, intuition, depth</td>
                    <td className="px-4 py-2 text-slate-700">Withdrawal, overthinking, isolation</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">8</td>
                    <td className="px-4 py-2 text-slate-700">The Powerhouse</td>
                    <td className="px-4 py-2 text-slate-700">Ambition, strategy, authority</td>
                    <td className="px-4 py-2 text-slate-700">Control, workaholism, bluntness</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                    <td className="px-4 py-2 text-slate-700">The Humanitarian</td>
                    <td className="px-4 py-2 text-slate-700">Compassion, idealism, completion</td>
                    <td className="px-4 py-2 text-slate-700">Resentment, taking on the world</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">11</td>
                    <td className="px-4 py-2 text-slate-700">The Visionary</td>
                    <td className="px-4 py-2 text-slate-700">Intuition, inspiration, light</td>
                    <td className="px-4 py-2 text-slate-700">Nervous tension, overwhelm</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">22</td>
                    <td className="px-4 py-2 text-slate-700">The Master Builder</td>
                    <td className="px-4 py-2 text-slate-700">Vision joined to practical skill</td>
                    <td className="px-4 py-2 text-slate-700">Pressure, the gap between vision and reality</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">33</td>
                    <td className="px-4 py-2 text-slate-700">The Master Teacher</td>
                    <td className="px-4 py-2 text-slate-700">Compassion turned into service</td>
                    <td className="px-4 py-2 text-slate-700">Self-sacrifice, burnout</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              No number is better than another. Each one carries its own mix of strengths and
              shadow traits, and the reading is useful only when you recognise the pattern in
              your own life. The life path calculator gives you the number, and the table above
              gives you the first line of its meaning.
            </p>

            <h3 id="life-path-9" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              Life Path 9: The Humanitarian
            </h3>
            <p>
              Life path number 9 is the number of completion, because nine is the last single
              digit and whatever comes next begins a new cycle at 10. People with this number
              are described as compassionate, idealistic and broad in outlook, the ones who show
              up to finish things. In Indian numerology the same number is called bhagyank 9,
              or destiny number 9, and it is ruled by Mars, called Mangal in Vedic tradition.
            </p>
            <p className="mt-3">
              Bhagyank 9 is a destiny of action and courage. Mars adds fire, speed and
              discipline to a caring nature, so the result is a soft heart with a
              soldier&apos;s spine. Careers linked to this number include defence and the
              police, sports, surgery and emergency medicine, engineering, real estate and
              construction, and social work and NGOs.
            </p>
            <p className="mt-3">
              In love, a 9 gives completely and protects fiercely, and the lesson is to pause
              before reacting. The numbers traditionally considered the best marriage matches
              for a 9 are 1, 3, 6 and 9.
            </p>

            <h3 id="life-path-2" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              Life Path 2: The Diplomat
            </h3>
            <p>
              Life path number 2 is the number of partnership, sensitivity and balance. It is
              the rarest single digit, covering under 5% of dates, because so many dates that
              would reduce to 2 are kept as master number 11 instead. The mulank 2 personality
              is gentle and cooperative, with strong intuition and an unusual ability to sense
              what others are feeling. In Indian numerology this is the number of the Moon,
              which rules the mind, the emotions and imagination.
            </p>
            <p className="mt-3">
              People with mulank 2 do well wherever empathy, imagination and cooperation
              actually matter: counselling and teaching, human resources, writing and the
              creative arts, hospitality and care work. Mulank 2 love life is built on devotion
              and emotional security, and the number tends to get along best with 1, 3, 5 and
              6. The shadow side is oversensitivity and indecision, and the lesson is to speak
              up instead of disappearing into others.
            </p>

            <h3 id="famous-personalities" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              Famous Personalities and Their Life Paths
            </h3>
            <p>
              The numbers below were worked out from the birth dates shown, using the five
              steps above. Two of them carry a karmic debt in their total, which the next
              sections explain. You can check any of them by hand with the five steps above, or
              with a life path calculator that follows the same steps.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  Famous personalities and their life path numbers
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Personality</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Birth date</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Life path</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Martin Luther King Jr.</td>
                    <td className="px-4 py-2 text-slate-700">15 January 1929</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Steve Jobs</td>
                    <td className="px-4 py-2 text-slate-700">24 February 1955</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Nikola Tesla</td>
                    <td className="px-4 py-2 text-slate-700">10 July 1856</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Barack Obama</td>
                    <td className="px-4 py-2 text-slate-700">4 August 1961</td>
                    <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Kobe Bryant</td>
                    <td className="px-4 py-2 text-slate-700">23 August 1978</td>
                    <td className="px-4 py-2 font-mono text-slate-700">2</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Rihanna</td>
                    <td className="px-4 py-2 text-slate-700">20 February 1988</td>
                    <td className="px-4 py-2 font-mono text-slate-700">3</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Oprah Winfrey</td>
                    <td className="px-4 py-2 text-slate-700">29 January 1954</td>
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Abraham Lincoln</td>
                    <td className="px-4 py-2 text-slate-700">12 February 1809</td>
                    <td className="px-4 py-2 font-mono text-slate-700">5</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Albert Einstein</td>
                    <td className="px-4 py-2 text-slate-700">14 March 1879</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Elon Musk</td>
                    <td className="px-4 py-2 text-slate-700">28 June 1971</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Leonardo DiCaprio</td>
                    <td className="px-4 py-2 text-slate-700">11 November 1974</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Tom Brady</td>
                    <td className="px-4 py-2 text-slate-700">3 August 1977</td>
                    <td className="px-4 py-2 font-mono text-slate-700">8</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mahatma Gandhi</td>
                    <td className="px-4 py-2 text-slate-700">2 October 1869</td>
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Mother Teresa</td>
                    <td className="px-4 py-2 text-slate-700">26 August 1910</td>
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Michael Jordan</td>
                    <td className="px-4 py-2 text-slate-700">17 February 1963</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Paul McCartney</td>
                    <td className="px-4 py-2 text-slate-700">18 June 1942</td>
                    <td className="px-4 py-2 font-mono text-slate-700">22</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Will Smith</td>
                    <td className="px-4 py-2 text-slate-700">25 September 1968</td>
                    <td className="px-4 py-2 font-mono text-slate-700">22</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="master-numbers">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Master Numbers 11, 22 and 33
            </h2>
            <p>
              Master numbers are the three totals numerology treats as complete on their own
              instead of reducing further: 11, 22 and 33. Whenever a reduction, of the day, the
              month, the year or the final sum, lands exactly on one of those three numbers, the
              calculation stops there. They are also rarer than the single digits: together they
              cover about 10.5% of dates, with 33 the rarest of all at under 1%.
            </p>
            <p className="mt-3">
              A life path calculator that keeps master numbers will give you 11, 22 or 33 when
              your date produces one. A calculator that reduces everything to a single digit
              will give you 2, 4 or 6 instead. Neither is an arithmetic error, but the two
              conventions give different answers, so a good calculator says which one it uses.
            </p>

            <h3 id="11-2" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              11/2: The Visionary
            </h3>
            <p>
              Eleven is an intensified 2, written 11/2 to keep its root in view. It is read as
              intuition and inspiration at high voltage, an antenna that reaches wider and
              sooner, and pays for that in raw nerves. On difficult days, the root of 2 is
              where it finds rest: the simple bond, one step after the next.
            </p>

            <h3 id="22-4" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              22/4: The Master Builder
            </h3>
            <p>
              Twenty-two is an intensified 4, written 22/4. Where the 4 puts up a wall, the 22
              dreams up a city and, tradition says, holds what it takes to make that city
              livable. Its tension lives in the gap between the vision and the first stone, and
              the work is laying that stone anyway.
            </p>

            <h3 id="33-6" className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-8 mb-3">
              33/6: The Master Teacher
            </h3>
            <p>
              Thirty-three is an intensified 6, written 33/6, and it is the rarest and most
              argued-over of the three. It is read as care given on the scale of a whole
              community, compassion turned into service. Many readers keep it only when the
              math hands it over without forcing, and otherwise read it as a deep 6.
            </p>
          </section>

          <section id="life-path-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Life Path 10 and Other Compound Numbers
            </h2>
            <p>
              A life path calculator will never give you number 10 as a final answer, because
              ten reduces to 1 (1 + 0 = 1) and, unlike 11, 22 and 33, it is not kept whole. So
              a date that totals 10 settles on life path 1. The 10 still colours the reading:
              it is read as completion followed by a deliberate fresh start, a 1 with the
              memory of having finished a full cycle already behind it.
            </p>
            <p className="mt-3">
              A date can pass through 10 on the way to 1. Someone born on 1 January 2006 adds
              1 + 1 + 8 = 10, then reduces to 1, so their life path is 1 with the number 10
              underneath it. Someone born on the 10th of any month carries a 1 mulank with the
              same flavour of experience behind it.
            </p>
            <p className="mt-3">
              The same rule applies to every other compound number: 12 becomes 3, 13 becomes
              4, 14 becomes 5, and so on, with only 11, 22 and 33 stopping the reduction. Two
              of those compounds, 13 and 14, carry an extra meaning of their own, which the
              next section explains.
            </p>
          </section>

          <section id="karmic-debt-numbers">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Karmic Debt Numbers: 13, 14, 16 and 19
            </h2>
            <p>
              Karmic debt numbers are the four totals 13, 14, 16 and 19, read only when they
              appear as the total just before the final reduction. They describe an area where
              things come harder and take more work than for others. The name sounds ominous,
              but in practice it marks a repeated lesson, not a punishment or a fixed outcome.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  The four karmic debt numbers and what each one means
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Debt</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Reduces to</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Theme</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What helps</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">13/4</td>
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                    <td className="px-4 py-2 text-slate-700">Work and order</td>
                    <td className="px-4 py-2 text-slate-700">A plan, finishing tasks, steady routine</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">14/5</td>
                    <td className="px-4 py-2 font-mono text-slate-700">5</td>
                    <td className="px-4 py-2 text-slate-700">Freedom and moderation</td>
                    <td className="px-4 py-2 text-slate-700">Fixed rules, limits, decisions made calmly</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">16/7</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">Relationships and ego</td>
                    <td className="px-4 py-2 text-slate-700">Humility, honesty, building on facts</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">19/1</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                    <td className="px-4 py-2 text-slate-700">Independence and power</td>
                    <td className="px-4 py-2 text-slate-700">Asking for help, partnership, sharing credit</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              Only the final compound total counts. A 19 inside the year reduction, such as
              1990 reducing through 19, does not count. A debt can also sit directly in the
              birthday for people born on the 13th, 14th, 16th or 19th of the month.
            </p>
            <p className="mt-3">
              Two of the famous names above carry one: Oprah Winfrey, born 29 January 1954,
              reaches life path 4 through a total of 13, and Elon Musk, born 28 June 1971,
              reaches 7 through a total of 16. A life path calculator that follows the five
              steps gives you the final number, and the total behind it tells you whether a
              karmic debt is present.
            </p>
          </section>

          <section id="how-common-is-each-life-path-number">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              How Common Is Each Life Path Number?
            </h2>
            <p>
              The six numbers with no master number in their family, 1, 3, 5, 7, 8 and 9, each
              cover almost exactly one date in nine. The numbers 2, 4 and 6 look rarer, but
              they are not rare by nature: they are depleted, because the dates that would
              have made a 2 are kept as master 11, and the dates that would have made a 6 are
              kept as master 33. Put each pair back together and the share returns to one
              ninth. These are the shares a life path calculator that follows the five steps
              produces, because it uses the same method.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  Share of calendar dates for each life path number, 1900 to 2025
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Life path</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Share of dates</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">2</td>
                    <td className="px-4 py-2 font-mono text-slate-700">4.77%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">3</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                    <td className="px-4 py-2 font-mono text-slate-700">7.93%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">5</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 font-mono text-slate-700">10.43%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">8</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                    <td className="px-4 py-2 font-mono text-slate-700">11.11%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">11</td>
                    <td className="px-4 py-2 font-mono text-slate-700">6.34%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">22</td>
                    <td className="px-4 py-2 font-mono text-slate-700">3.18%</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">33</td>
                    <td className="px-4 py-2 font-mono text-slate-700">0.68%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              These shares count every calendar date from 1900 to 2025 exactly once, 46,021
              dates in all, using the standard method. Life path 33 is the rarest at 0.68%,
              and it is impossible for anyone born in January or October. It also fell by
              roughly 70% after the year 2000, from about 35 dates per decade to about 11.
              These are shares of calendar dates, not of people, because real births are not
              spread evenly across the year.
            </p>
          </section>

          <section id="mulank-and-bhagyank">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Mulank and Bhagyank: The Indian Reading
            </h2>
            <p>
              Indian numerology, often called Anka Jyotish, reads two numbers from one birth
              date. The mulank is the birth number, from the day of the month only, and the
              bhagyank is the destiny number, from the full date of birth. The mulank
              describes the person, and the bhagyank describes the course life tends to take.
              One way to hold the difference is to picture a vehicle and a road: the first is
              the vehicle, with its own speed and handling, and the second is the road, with
              its turns and gradients.
            </p>
            <p className="mt-3">
              The bhagyank calculation adds every digit of the full date and reduces the total
              to one digit. For 29 March 1988 that is 2 + 9 + 3 + 1 + 9 + 8 + 8 = 40, then
              4 + 0 = 4, so the bhagyank is 4. The mulank for the same date is the day only:
              29 becomes 2 + 9 = 11, then 1 + 1 = 2, so the mulank is 2. Each number from 1
              to 9 is ruled by a planet, and the planet gives the number its character.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  The ruling planet for each number from 1 to 9
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it tends to colour</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">1</td>
                    <td className="px-4 py-2 text-slate-700">Sun (Surya)</td>
                    <td className="px-4 py-2 text-slate-700">Leadership, authority, vitality</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">2</td>
                    <td className="px-4 py-2 text-slate-700">Moon (Chandra)</td>
                    <td className="px-4 py-2 text-slate-700">Mind, emotions, imagination</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">3</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter (Guru)</td>
                    <td className="px-4 py-2 text-slate-700">Wisdom, expansion, teaching</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">4</td>
                    <td className="px-4 py-2 text-slate-700">Rahu</td>
                    <td className="px-4 py-2 text-slate-700">Ambition, disruption, unconventional paths</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">5</td>
                    <td className="px-4 py-2 text-slate-700">Mercury (Budh)</td>
                    <td className="px-4 py-2 text-slate-700">Communication, trade, quick thinking</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">6</td>
                    <td className="px-4 py-2 text-slate-700">Venus (Shukra)</td>
                    <td className="px-4 py-2 text-slate-700">Love, comfort, beauty</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">7</td>
                    <td className="px-4 py-2 text-slate-700">Ketu</td>
                    <td className="px-4 py-2 text-slate-700">Intuition, detachment, spiritual search</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">8</td>
                    <td className="px-4 py-2 text-slate-700">Saturn (Shani)</td>
                    <td className="px-4 py-2 text-slate-700">Discipline, delay, hard-earned results</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">9</td>
                    <td className="px-4 py-2 text-slate-700">Mars (Mangal)</td>
                    <td className="px-4 py-2 text-slate-700">Courage, energy, protection</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              If you are asking what is my mulank, take the day of your birth and add its
              digits until one figure remains. Born on the 29th, your mulank is 2. Born on
              the 5th, 14th or 23rd, it is 5. A 2 mulank belongs to people born on the 2nd,
              11th, 20th or 29th of any month, and it is ruled by the Moon.
            </p>
            <p className="mt-3">
              Here is how to find mulank number and bhagyank together for any date: reduce
              the day alone for the mulank, then add every digit of the full date for the
              bhagyank. The mulank shows its influence more strongly in the early years of
              life, while the bhagyank takes over gradually with age, especially after 28 to
              30. Numerologists always read the two together, because the first describes who
              you are and the second hints at what you will meet along the way.
            </p>
            <p className="mt-3">
              The Indian bhagyank and the Western life path can disagree for the same date.
              The date 29 March 1988 gives bhagyank 4 by adding all digits, but a Western
              life path of 22 by reducing the month, day and year separately and keeping the
              master number 11 in the day. Traditional Vedic numerology also reduces master
              numbers to single digits, so 11 becomes 2, 22 becomes 4 and 33 becomes 6. A
              life path calculator that follows the Western method will give 22 for this
              date, and an Indian bhagyank calculator will give 4, and both are following
              their own rule correctly. The calculator on this page adds all the digits in
              one go, so for 29 March 1988 it gives 4, the bhagyank answer, not 22.
            </p>
          </section>

          <section id="life-path-number-vs-destiny-number">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Life Path Number vs Destiny Number
            </h2>
            <p>
              The life path number and the destiny number answer different questions, and the
              words themselves cause confusion, because destiny number means two different
              calculations. In classic Western books, the destiny number is the expression
              number, worked out from the letters of the full birth name, while the life path
              number comes from the date of birth. In Indian usage, the destiny number is the
              bhagyank, worked out from the date of birth. The test that always works is
              simple: if a life path calculator asks for a date, it is giving you a life path
              number, and if it asks for a name, it is giving you a destiny number.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  Life path, destiny, soul urge and personality numbers compared
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Comes from</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Question it answers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Life path number</td>
                    <td className="px-4 py-2 text-slate-700">Full date of birth</td>
                    <td className="px-4 py-2 text-slate-700">The road: direction, lessons, timing</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Destiny number (expression)</td>
                    <td className="px-4 py-2 text-slate-700">Full birth name</td>
                    <td className="px-4 py-2 text-slate-700">The tools: talents, skills, expression</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Soul urge number</td>
                    <td className="px-4 py-2 text-slate-700">Vowels of the name</td>
                    <td className="px-4 py-2 text-slate-700">What you want deep down</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">Personality number</td>
                    <td className="px-4 py-2 text-slate-700">Consonants of the name</td>
                    <td className="px-4 py-2 text-slate-700">How others see you at first</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              Here is how to calculate destiny number from a name, using the Pythagorean
              letter chart. Give every letter a value from 1 to 9: A, J and S are 1, B, K and
              T are 2, C, L and U are 3, D, M and V are 4, E, N and W are 5, F, O and X are 6,
              G, P and Y are 7, H, Q and Z are 8, and I and R are 9. Add all the values and
              reduce the total to a single digit, keeping master numbers 11, 22 and 33.
            </p>
            <p className="mt-3">
              Take the name MARIA POPESCU. MARIA adds to 4 + 1 + 9 + 9 + 1 = 24, and POPESCU
              adds to 7 + 6 + 7 + 5 + 1 + 3 + 3 = 32. The total is 56, and 5 + 6 = 11, so the
              destiny number is 11.
            </p>
            <p className="mt-3">
              Destiny number 9 works the same way from a name, and it is also the name for
              the bhagyank 9 from a date, so the same words can point to two different
              calculations. If you want a deeper reading, a life path number numerologist
              reads your life path alongside your destiny and soul urge numbers, because one
              number alone never tells the whole story.{' '}
              <a
                href="/numerology/name-numerology/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/numerology/name-numerology/');
                }}
                className="text-purple-600 hover:underline font-semibold"
              >
                Name numerology
              </a>{' '}
              works out the name side of the chart, while this page works out the date side.
            </p>
          </section>

          <section id="life-path-compatibility">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              Life Path Compatibility
            </h2>
            <p>
              Life path compatibility compares two people&apos;s numbers and asks where the
              pair tends to complement each other and where it tends to clash. A life path
              calculator gives you the two numbers to compare. Numerologists group the
              numbers into three families that understand each other naturally, and numbers in
              the same family usually click easily.
            </p>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">
                  The three life path compatibility families
                </caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Family</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Numbers</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Shared nature</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">The free spirits</td>
                    <td className="px-4 py-2 font-mono text-slate-700">1, 5, 7</td>
                    <td className="px-4 py-2 text-slate-700">Independent, curious, need space</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">The builders</td>
                    <td className="px-4 py-2 font-mono text-slate-700">2, 4, 8</td>
                    <td className="px-4 py-2 text-slate-700">Practical, loyal, security-minded</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 text-slate-700">The creatives</td>
                    <td className="px-4 py-2 font-mono text-slate-700">3, 6, 9</td>
                    <td className="px-4 py-2 text-slate-700">Warm, expressive, people-oriented</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              The pairings traditionally considered the smoothest are 2 and 8, 6 and 8, 2 and
              4, and 3 and 9. The pairings with the most built-in friction are 4 and 5, 2 and
              5, and 8 and 8. Master numbers read like their root number turned up: 11 like
              2, 22 like 4 and 33 like 6.
            </p>
            <p className="mt-3">
              Read a pairing less for whether it will work and more for what the two of you
              will actually disagree about, because that is where the chart earns its keep.
              Published compatibility charts disagree on 9 of the 45 possible pairs, so the
              same pair can be called a good match by one chart and a hard match by another,
              and no single table settles it.
            </p>
          </section>

          <section id="history-of-numerology">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display mt-8 mb-4">
              A Short History of Numerology
            </h2>
            <p>
              Numerology is the belief that numbers hold significance beyond simple counting,
              and its roots stretch back thousands of years, well before any single person
              formalised it. The practice of assigning numerical values to words and names
              dates back to antiquity, and an Assyrian inscription from the 8th century BCE
              already records it. The Chaldeans, a people living in Babylon between the tenth
              and sixth centuries BCE, developed one of the earliest systematic forms of
              numerological interpretation, assigning values by sound and keeping 9 sacred.
            </p>
            <p className="mt-3">
              The figure most tied to Western numerology is Pythagoras, the Greek philosopher
              and mathematician who lived in the 6th century BCE, about 570 to 495 BCE. He
              founded a school at Croton in southern Italy, where he and his followers taught
              that numbers were the essence of all things. Their belief in numerical harmony
              was backed by real work on musical intervals, where simple ratios between string
              lengths produced pleasing tones. From that foundation, the Pythagoreans built
              associations between numbers and qualities, odd numbers linked to masculine
              energy and even numbers to feminine, each digit from one to nine carrying its
              own character.
            </p>
            <p className="mt-3">
              The numerology most people practice today, built around birth dates and full
              names, took shape in the early 20th century in the United States. The
              letter-to-number chart most calculators use was popularized by L. Dow Balliett,
              whose books were in print by 1904, and the modern revival came through Balliett,
              Juno Jordan and Cheiro, whose Book of Numbers appeared in 1926. Pythagoras
              never left behind a numerology guidebook, and the specific alphabet mapping was
              assembled much later, but the idea he planted, that numbers reflect deeper
              truths about existence, became the backbone of the system still used by every
              life path calculator today.
            </p>
          </section>
        </article>

        {/* FAQs */}
        <div className="mt-16">
          <FAQSection faqs={faqs} />
        </div>

        {/* Related Tools & Articles */}
        <div className="mt-16 space-y-12">
          <RelatedTools currentToolId="life-path-calculator" onNavigate={onNavigate} />
          <RelatedArticles onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
};
