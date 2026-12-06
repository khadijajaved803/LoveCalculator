import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { NumerologyCalculatorTool } from '../components/NumerologyCalculatorTool';
import { Sparkles, Compass, BookOpen, Hash, Layers, Grid3X3, Type, Phone, CalendarHeart, ShieldCheck } from 'lucide-react';
import numerologyChartImage from '../assets/images/numerology-chart-wheel.webp';
import numerologyLettersImage from '../assets/images/numerology-letters-to-numbers.webp';

interface Props {
  onNavigate: (path: string) => void;
}

export const NumerologyPage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'What is my number?',
      answer:
        'Your main number is your life path number, worked out from your full birth date. Add the digits of the day, month and year, reduce each part to one digit, add the three results and reduce again. If you land on 11, 22 or 33, stop there. Your name gives three more numbers: expression from all the letters, soul urge from the vowels and personality from the consonants.',
    },
    {
      question: 'How do I calculate my number from my birth date?',
      answer:
        'Reduce the day, the month and the year separately to single digits, add the three results, and reduce the total once more. For 14 March 1992, the day is 5, the month is 3 and the year is 3, which adds to 11, a master number. If the total is a single digit from 1 to 9, that is your number.',
    },
    {
      question: 'What does my life path number mean?',
      answer:
        'It is read as the broad direction of your life: the strengths you bring, the lessons you keep meeting and the habit most likely to trip you up. A 1 is read as leadership and independence, a 2 as cooperation and sensitivity, a 5 as freedom and change, and a 9 as compassion and service. The full meanings for all nine numbers are in the table above.',
    },
    {
      question: 'Which system should I use, Pythagorean or Chaldean?',
      answer:
        'Use Pythagorean if you want the system most Western books and calculators use, and Chaldean if you want the system most Indian numerologists use for names. The two give different numbers for the same name, because their letter charts differ. Pick one, note which one you picked, and stay with it for the whole chart.',
    },
    {
      question: 'Can I change my name number?',
      answer:
        'You can change the number of the name you go by, by adjusting its spelling so the letters add to a different total. That is called name correction. The expression number from your birth name does not change, because it is tied to the name on the birth record, but the name you use every day is read separately.',
    },
    {
      question: 'Is it real?',
      answer:
        'As a science, no. No controlled study has shown that birth-date or name numbers reveal character or predict events. As a tool for reflection, many people find it useful, because a number gives words to traits they already sense in themselves. Treat the meanings as prompts for thinking, not as facts about you.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Numerology: Your Chart, Numbers and Meanings Explained',
    url: 'https://calculatelove.online/numerology/',
    description: 'Numerology turns your birth date and name into numbers 1 to 9. Find your chart, meanings and calculator.',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <SEOHead
        title="Numerology: Chart, Numbers and Meanings | Calculate Love"
        description="Numerology turns your birth date and name into numbers 1 to 9. Find your chart, meanings and calculator."
        canonicalPath="/numerology/"
        schemaJson={schemaJson}
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Numerology Hub' },
        ]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold mb-3 border border-purple-200">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Charts, Numbers and Meanings</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-display mb-3 text-balance">
          Numerology: Your Chart, Numbers and Meanings Explained
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance">
          Your birth date and your name each hide a single number, and numerology is the practice of finding that number and reading what it is said to mean. Add the digits of a date, or the values of the letters in a name, until one digit from 1 to 9 remains, and that digit becomes a short portrait: a leader, a peacemaker, a builder, a seeker. People have used these readings for more than a century to think about character, timing and relationships. This page explains the whole system in plain words: how the numbers are worked out, what each one is said to mean, which charts and systems exist, and where the honest limits lie.
        </p>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed text-balance mt-3">
          The practice is simple to describe. You reduce a birth date or a name to a single digit from 1 to 9, and each digit carries a set of traits, a ruling planet and a set of friendly numbers. The sums are exact, but the meanings are read, not measured, so treat the whole system as a mirror for reflection rather than a forecast.
        </p>
      </div>

      {/* Calculator Tool */}
      <section className="mb-14">
        <NumerologyCalculatorTool />
      </section>

      <div className="space-y-12">

        {/* Section 1 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <Compass className="w-3.5 h-3.5 text-purple-600" />
              <span>The Basics</span>
            </div>
            <h2 id="what-is-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              What Is Numerology?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Numerology reads a person through numbers. A birth date gives the life path number, a name gives the expression, soul urge and personality numbers, and together they form a chart that is read as a portrait of character and direction. The method behind every one of these numbers is the same: add digits, reduce the total to one digit, and read that digit.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The reduction is called digit summing. Take any number, add its digits, and if the result still has two digits, add those again. The date 14 March 1992 becomes 1 + 4 + 0 + 3 + 1 + 9 + 9 + 2, which is 29, then 2 + 9, which is 11.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Most schools stop at 11, 22 and 33 instead of reducing further. These are the master numbers, read as heightened versions of 2, 4 and 6, and written as 11/2, 22/4 and 33/6 so the root stays visible.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A name is reduced the same way, but first each letter is given a value from a letter chart. The full birth name gives the expression number, the vowels alone give the soul urge number, and the consonants alone give the personality number. The birth date gives the life path number and the birthday number. Put the date numbers and the name numbers together and you have a chart, and the chart is what a reader interprets.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              People turn to these readings for a few clear reasons. The first is self-understanding: a number gives words to traits a person already senses in themselves. The second is timing: a personal year number is read as the theme of the twelve months ahead. The third is names and numbers in daily life: choosing a spelling, a mobile number or a vehicle number that adds up to a favoured total.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of these uses needs the numbers to be scientifically true to feel useful, and that distinction matters, because the readings are symbolic, not measured. Beginners can start learning by working out two numbers: the life path from the birth date and the expression from the name.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The benefits of numerology are real but narrow. A chart can prompt honest reflection, give a couple a shared language for their differences, and make a decision feel considered rather than rushed. What it cannot do is predict a fixed event, diagnose a problem or replace professional advice.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Read it as a prompt for thinking, and it earns its place. Read it as a verdict, and it overreaches.
            </p>
          </div>
        </section>

        {/* Section 2 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>History</span>
            </div>
            <h2 id="history-of-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The History of Numerology
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The name on the system is older than the system itself. Pythagoras of Samos, active around the late sixth century BCE, taught that number underlies all things, and his school treated numbers as principles rather than quantities. What survives comes from followers and later commentators, and none of it describes a letter chart or a life path calculation.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Stanford Encyclopedia of Philosophy states plainly that Pythagoras did not write any books, so the Pythagorean label on the letter chart is branding from the early 1900s. The modern form of numerology is American and just over a century old, and its real authors are named and dated.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The word itself is young. Its etymology is plain: Latin numerus, meaning number, joined to Greek logia, meaning study. It entered English around 1907, and the letter-to-number chart that most calculators use first appeared in print in 1908, in The Philosophy of Numbers by L. Dow Balliett, a music teacher in Atlantic City. Balliett credited the system to Pythagoras throughout, and her books set out the letter values, the vibration of a name and the reduction to single digits.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Her student Juno Jordan studied the material for decades, founded the California Institute of Numerical Research, and published Numerology: The Romance in Your Name in 1965. Jordan&apos;s four core numbers, Life Path, Expression, Soul Urge and Personality, are the ones nearly every modern calculator still produces, in nearly her wording.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A second system arrived through a different author. Cheiro, the stage name of the Irish palmist William John Warner, published Cheiro&apos;s Book of Numbers in 1926 and popularised the Chaldean letter table, which gives letters values 1 to 8 by sound and never assigns 9 to a letter. Cheiro said he had learned it in India, and the table remains the one most Indian numerologists use for names today. The Chaldean claim to ancient Babylon has no archaeological support; the table as it is used now is a modern transmission, and Cheiro is its author in print.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              India has its own strand, called ank jyotish, the astrology of numbers. It reads the day of birth as the mulank, or root number, and the full date as the bhagyank, or destiny number, and it gives each number 1 to 9 one of the nine planets. That strand is the reason Indian readings talk about Sun, Moon and Mars where Western books talk about leadership, sensitivity and drive. The two strands share the same arithmetic and differ in the language they wrap around it.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The older roots are genuine but thinner than the marketing suggests. Babylonian and Egyptian number lore, Greek letter numerals, the Kabbalah and the Chinese Lo Shu square all treated numbers as meaningful, and the Neopythagorean writer Nicomachus of Gerasa wrote about the character of the numbers one to ten around 100 CE. What did not survive from any of them is the modern calculator: a birth date reduced to a life path, a name reduced to an expression number, and a chart read as a portrait. That is a twentieth-century invention, and knowing its age is the first step to reading it honestly.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Hash className="w-3.5 h-3.5 text-rose-600" />
              <span>The Method</span>
            </div>
            <h2 id="how-to-calculate-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              How to Calculate Your Numerology Numbers
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Every number in the system is made the same way: add, then reduce. The life path number comes from the birth date, and the name numbers come from the letters. Here is the life path, step by step.
            </p>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Write the full birth date as day, month and year.</li>
              <li>Reduce the month, the day and the year separately, adding the digits of each until one digit remains, and keep 11, 22 or 33 if you land on one.</li>
              <li>Add the three results together.</li>
              <li>Reduce the total the same way, stopping at a single digit or at 11, 22 or 33.</li>
            </ol>
            <p className="text-sm text-slate-600 leading-relaxed">
              Take 14 March 1992. The day, 14, becomes 1 + 4, which is 5. The month, March, is 3. The year, 1992, becomes 1 + 9 + 9 + 2, which is 21, then 2 + 1, which is 3.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Add the three results, 5 + 3 + 3, and you get 11. That is a master number, so you stop there and read it as 11/2. A {' '}
              <a
                href="/love-calculator-by-date-of-birth/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/love-calculator-by-date-of-birth/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                birth date calculator
              </a>{' '}
              does the same sums in seconds, and the steps above let you check the arithmetic by hand.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The name numbers use the letter chart instead of the date. Give every letter of the full birth name its value, add them all, and reduce the total. For the name Ravi, R is 9, A is 1, V is 4 and I is 9, which adds to 23, then 2 + 3, which is 5. That 5 is the expression number.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Take only the vowels, A and I, which are 1 and 9, and you get 10, then 1, which is the soul urge number. Take only the consonants, R and V, which are 9 and 4, and you get 13, then 4, which is the personality number. A numerology number calculator shows the same working for any name, including the places where two calculators can disagree about the rules.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That disagreement is worth knowing about. Two calculators can give different life path numbers for the same birth date, because they add the date in a different order. One method reduces the month, day and year separately and then adds them. The other adds all eight digits of the date in a row.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A test that ran both methods over 35,064 days found they disagreed on 12.8 percent of dates, roughly one person in eight, and every disagreement was about a master number: 11 against 2, 22 against 4, or 33 against 6. For 1, 3, 5, 7, 8 and 9 the two methods never differed. So if your number is a master number, check which method the calculator used before you trust the label.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The birthday number is simpler. It is just the day of the month, reduced to one digit. Born on the 14th, your birthday number is 5.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Born on the 29th, it is 2 + 9, which is 11, and most schools keep it as 11. The birthday number is read as a natural talent, a skill that comes easily, while the life path number is read as the broader direction of the life.
            </p>
          </div>
        </section>

        {/* Section 4 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Grid3X3 className="w-3.5 h-3.5 text-amber-600" />
              <span>The Chart</span>
            </div>
            <h2 id="numerology-chart" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Your Numerology Chart: The Core Numbers
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              A full chart is a set of numbers, not a single one. Each number is worked out from a different input, and each is read as a different layer of the person. The table below is the whole set that most calculators produce.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The core numbers of a chart, what each is worked out from and what it is read as</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Core number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Worked out from</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it is read as</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Life path</td>
                    <td className="px-4 py-2 text-slate-700">Full date of birth</td>
                    <td className="px-4 py-2 text-slate-700">The main theme of the life, the road you tend to walk</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Birthday (Mulank)</td>
                    <td className="px-4 py-2 text-slate-700">Day of the month</td>
                    <td className="px-4 py-2 text-slate-700">A natural talent you bring with you</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Bhagyank</td>
                    <td className="px-4 py-2 text-slate-700">Full date of birth</td>
                    <td className="px-4 py-2 text-slate-700">The direction life pushes you, the destiny number</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Expression (Destiny)</td>
                    <td className="px-4 py-2 text-slate-700">Every letter of the birth name</td>
                    <td className="px-4 py-2 text-slate-700">Your abilities and how you tend to use them</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Soul Urge (Heart&apos;s Desire)</td>
                    <td className="px-4 py-2 text-slate-700">The vowels of the birth name</td>
                    <td className="px-4 py-2 text-slate-700">What you want deep down, what motivates you</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Personality</td>
                    <td className="px-4 py-2 text-slate-700">The consonants of the birth name</td>
                    <td className="px-4 py-2 text-slate-700">How others see you at first</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Maturity</td>
                    <td className="px-4 py-2 text-slate-700">Life path plus Expression</td>
                    <td className="px-4 py-2 text-slate-700">What is said to come out more strongly in the second half of life</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Personal Year</td>
                    <td className="px-4 py-2 text-slate-700">Birth month, birth day and the calendar year</td>
                    <td className="px-4 py-2 text-slate-700">The theme of the twelve months ahead</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Karmic Debt</td>
                    <td className="px-4 py-2 text-slate-700">A sum of 13, 14, 16 or 19 before the last reduction</td>
                    <td className="px-4 py-2 text-slate-700">A lesson the number is said to carry</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The two date numbers have Indian names that most Indian readers use. Mulank, the root number, also called the radical number, is the day of birth reduced to one digit, and it describes your nature. Bhagyank, the destiny number, is the full date reduced to one digit, and it describes the direction of the life.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In Western books the same two numbers are called the birthday number and the life path number. The arithmetic is identical; only the names change. When a reader compares mulank and bhagyank, they are asking whether your nature and your direction point the same way.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The three name numbers are a matched set. Expression uses every letter, Soul Urge uses only the vowels, and Personality uses only the consonants. That gives a free cross-check on your arithmetic: expression equals soul urge plus personality before reduction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If the two sides do not add up, one of the three sums is wrong. A chart calculator builds the whole set at once from a name and a date, and it is worth using one that prints every step, because a single wrong letter value changes all three name numbers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Two more numbers sit on the edge of the chart. The maturity number is the life path plus the expression number, reduced, and it is said to grow stronger with age, often becoming noticeable after 35 or 40. The karmic debt numbers are 13, 14, 16 and 19, and they appear when a sum passes through one of those totals before the last reduction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A life path worked out as 16/7, for example, is read as a 7 that carries a 16, and the 16 is described as a lesson about responsibility and rebuilding. These are twentieth-century additions to the system, not ancient ones, and different schools give them different weight.
            </p>
          </div>
          <figure className="max-w-3xl">
            <img
              src={numerologyChartImage}
              alt="A 3 by 3 grid of glowing gold numbers 1 to 9 on a deep purple background"
              width="1200"
              height="800"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Your numbers together: the grid at the centre, with each digit doing a different job.
            </figcaption>
          </figure>
        </section>

        {/* Section 5 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <Layers className="w-3.5 h-3.5 text-rose-600" />
              <span>Numbers 1 to 9</span>
            </div>
            <h2 id="numerology-number-meanings" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Numerology Numbers 1 to 9: Meanings and Planets
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Every number from 1 to 9 has a core theme, a ruling planet and a set of traits. In Indian readings each number belongs to one of the nine planets, and the planet&apos;s nature becomes the number&apos;s meaning. The table below gives a brief definition of each number, with its planet and its core theme. Each number is also said to carry hidden powers, a set of strengths that show up under pressure.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The numbers 1 to 9 with their Indian planet, Western ruler, core theme, strengths and watch-outs</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet (Indian)</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Western ruler</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Core theme</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Strengths</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Watch for</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">1</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                    <td className="px-4 py-2 text-slate-700">Sun</td>
                    <td className="px-4 py-2 text-slate-700">The Leader</td>
                    <td className="px-4 py-2 text-slate-700">Independence, initiative, originality</td>
                    <td className="px-4 py-2 text-slate-700">Impatience, pride, doing everything alone</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">2</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                    <td className="px-4 py-2 text-slate-700">Moon</td>
                    <td className="px-4 py-2 text-slate-700">The Diplomat</td>
                    <td className="px-4 py-2 text-slate-700">Sensitivity, cooperation, intuition</td>
                    <td className="px-4 py-2 text-slate-700">Mood swings, needing reassurance</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">3</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                    <td className="px-4 py-2 text-slate-700">Jupiter</td>
                    <td className="px-4 py-2 text-slate-700">The Communicator</td>
                    <td className="px-4 py-2 text-slate-700">Expression, optimism, teaching</td>
                    <td className="px-4 py-2 text-slate-700">Scattered energy, leaving things half done</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">4</td>
                    <td className="px-4 py-2 text-slate-700">Rahu</td>
                    <td className="px-4 py-2 text-slate-700">Uranus</td>
                    <td className="px-4 py-2 text-slate-700">The Builder</td>
                    <td className="px-4 py-2 text-slate-700">Hard work, structure, unconventional thinking</td>
                    <td className="px-4 py-2 text-slate-700">Rigidity, sudden upheaval</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">5</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                    <td className="px-4 py-2 text-slate-700">Mercury</td>
                    <td className="px-4 py-2 text-slate-700">The Free Spirit</td>
                    <td className="px-4 py-2 text-slate-700">Adaptability, curiosity, communication</td>
                    <td className="px-4 py-2 text-slate-700">Restlessness, trouble committing</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">6</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                    <td className="px-4 py-2 text-slate-700">Venus</td>
                    <td className="px-4 py-2 text-slate-700">The Nurturer</td>
                    <td className="px-4 py-2 text-slate-700">Care, responsibility, family, beauty</td>
                    <td className="px-4 py-2 text-slate-700">Worry, taking on too much for others</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">7</td>
                    <td className="px-4 py-2 text-slate-700">Ketu</td>
                    <td className="px-4 py-2 text-slate-700">Neptune</td>
                    <td className="px-4 py-2 text-slate-700">The Seeker</td>
                    <td className="px-4 py-2 text-slate-700">Introspection, research, spirituality</td>
                    <td className="px-4 py-2 text-slate-700">Withdrawal, overthinking</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">8</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                    <td className="px-4 py-2 text-slate-700">Saturn</td>
                    <td className="px-4 py-2 text-slate-700">The Powerhouse</td>
                    <td className="px-4 py-2 text-slate-700">Discipline, ambition, endurance</td>
                    <td className="px-4 py-2 text-slate-700">Delay, heaviness, workaholism</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">9</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                    <td className="px-4 py-2 text-slate-700">Mars</td>
                    <td className="px-4 py-2 text-slate-700">The Humanitarian</td>
                    <td className="px-4 py-2 text-slate-700">Energy, courage, compassion, service</td>
                    <td className="px-4 py-2 text-slate-700">Temper, burnout, giving too much</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Number 1 is the Sun&apos;s number and the first of the nine. It is read as leadership and independence, the urge to start things and stand on your own feet. Number 2 is the Moon&apos;s number and the opposite pole: sensitivity, cooperation and diplomacy, with moods that change quickly and a deep need for emotional security. The two are often read as a pair, because a chart that holds both a 1 and a 2 is said to balance drive with tact.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Number 9 closes the set and is the most written about of the nine. It is ruled by Mars and read as energy, courage and service to others, with compassion as its core and temper as its edge. Searches for a number 9 female reading usually want the same portrait: compassionate, idealistic and drawn to service, with a strong pull toward causes larger than herself. The same number in a life path is read as the humanitarian, in a name as the idealist, and in a personal year as a time for finishing and clearing out.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The planet column is where the schools part company. Western books give 4 to Uranus and 7 to Neptune, the two planets discovered after the classical seven. Indian readers give 4 to Rahu and 7 to Ketu, the two lunar nodes of Jyotish, because their system has nine planets and no room for Uranus or Neptune. The assignment is a modern adaptation, not a rule found in classical Sanskrit texts, and the traits attached to each number come from Jyotish descriptions of the planets: the Sun as soul and authority, the Moon as mind, Mars as strength, Mercury as speech, Jupiter as knowledge, Venus as desire and Saturn as sorrow.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The same nine planets appear in a {' '}
              <a
                href="/birth-chart-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/birth-chart-calculator/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                birth chart calculator
              </a>{' '}
              , which places them from your birth time and place rather than from a digit sum. That is the difference between the two systems: one reads numbers, the other reads positions. A few readers use both, checking whether the number reading and the chart reading point the same way, and treating agreement as reassurance rather than proof.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Some readers also use their birth-date number for stress relief. The idea is simple: each number is said to recharge in its own way, so a 1 is matched to a brisk walk, a 2 to a long bath, a 3 to laughter with friends and a 7 to quiet time alone. That is a light use of the system, closer to a prompt for self-care than to a reading, and it is honest about what it is.
            </p>
          </div>
        </section>

        {/* Section 6 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>The Systems</span>
            </div>
            <h2 id="types-of-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Types of Numerology Systems
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              There is no single official system. Five systems dominate the books and the calculators, and they disagree more than most readers expect. That disagreement is the first thing to understand about numerology: there is no single official system, so any reading should name the system it used.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The five main systems, their letter values, main input and where each is used most</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">System</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Letter values</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Main input</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Used most in</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Pythagorean</td>
                    <td className="px-4 py-2 text-slate-700">1 to 9, in alphabet order</td>
                    <td className="px-4 py-2 text-slate-700">Full birth name and birth date</td>
                    <td className="px-4 py-2 text-slate-700">Western books and most online calculators</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Chaldean</td>
                    <td className="px-4 py-2 text-slate-700">1 to 8, by sound, never 9</td>
                    <td className="px-4 py-2 text-slate-700">The name you go by</td>
                    <td className="px-4 py-2 text-slate-700">India, for name readings</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Indian (Vedic)</td>
                    <td className="px-4 py-2 text-slate-700">1 to 9, each ruled by a planet</td>
                    <td className="px-4 py-2 text-slate-700">Birth date and name</td>
                    <td className="px-4 py-2 text-slate-700">India, for mulank and bhagyank</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Lo Shu Grid</td>
                    <td className="px-4 py-2 text-slate-700">No letters, digits on a 3 by 3 square</td>
                    <td className="px-4 py-2 text-slate-700">Birth date digits</td>
                    <td className="px-4 py-2 text-slate-700">India and East Asia, for missing numbers</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-semibold text-slate-800">Kabbalah</td>
                    <td className="px-4 py-2 text-slate-700">1 to 9, by Hebrew letter values</td>
                    <td className="px-4 py-2 text-slate-700">Full birth name</td>
                    <td className="px-4 py-2 text-slate-700">Western esoteric and Kabbalistic readings</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Pythagorean system is the one most Western books teach. It counts the alphabet in rounds of nine, uses the full birth name and the full birth date, and reads the life path, expression, soul urge and personality numbers. The Chaldean system is the main alternative.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              It assigns letters by sound rather than by alphabet order, runs from 1 to 8, never gives a letter the value 9, and reads the compound number, the two-digit total before the final reduction, as carefully as the single digit. It uses the name you go by every day rather than the birth name, and it is the system most Indian numerologists work with for names.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The two tables give the same name different numbers. F is 6 on the Pythagorean chart but 8 on the Chaldean chart. O is 6 Pythagorean but 7 Chaldean.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A name that adds to 5 on one chart can add to 8 on the other, and the reading changes with it. So the first question to ask of any calculator is which chart it used, and a calculator that does not say is hiding half the method. The Chaldean claim to ancient Babylon has no archaeological support; the table reached English readers through Cheiro in 1926, and Indian numerologists have worked from that lineage since.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Indian system, ank jyotish, is less about letters and more about the date. It reads the mulank from the day of birth and the bhagyank from the full date, gives each number 1 to 9 one of the nine planets, and compares the result with friendly and unfriendly numbers. It is the system behind most of the birth-date readings in India, and it is the reason a 4 is read through Rahu here and through Uranus in a Western book.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Lo Shu grid works differently again. It is a 3 by 3 magic square from ancient China, laid out as 4, 9, 2 over 3, 5, 7 over 8, 1, 6, in which every row, column and diagonal adds to 15. You plot the digits of your birth date onto the square, and the cells that stay empty are your missing numbers, read as qualities to build consciously rather than as weaknesses.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A full row is called a plane: the top row is the mental plane, the middle row the emotional plane and the bottom row the practical plane. Repeated digits are read as a quality in surplus, and a digit that appears three times or more is read as an excess to manage.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Angel numbers are a newer offshoot. They are repeating sequences noticed in daily life, 111 on a clock, 444 on a receipt, 11:11 at night, read as personal messages. The idea is modern, not classical, and it sits beside the older systems rather than inside them. It is the part of the tradition most often shared on social media, and the least tied to any calculation.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              All five systems are alphanumeric systems, meaning they turn letters into numbers and then read the numbers. That shared step is what makes them one family, and the different letter tables are what make them disagree. When two readings of the same name conflict, the conflict is usually not an error. It is two systems giving two answers.
            </p>
          </div>
        </section>

        {/* Section 7 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-xs font-bold mb-3 border border-purple-200">
              <Type className="w-3.5 h-3.5 text-purple-600" />
              <span>The Alphabet</span>
            </div>
            <h2 id="alphabet-numerology" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              The Alphabet in Numerology: A to Z Chart
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Every name reading starts with an alphabet chart. The a to z chart below gives each letter a value, and the two systems use different charts, so the same name adds up differently on each. Learn the chart you are using before you calculate anything.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Pythagorean chart counts the alphabet in rounds of nine. A is 1, B is 2, and so on up to I, which is 9. Then J starts again at 1, K is 2, and so on through R at 9, with S beginning the third row.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Pythagorean letter values, A to Z</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Value</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Letters</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">1</td>
                    <td className="px-4 py-2 text-slate-700">A, J, S</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">2</td>
                    <td className="px-4 py-2 text-slate-700">B, K, T</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">3</td>
                    <td className="px-4 py-2 text-slate-700">C, L, U</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">4</td>
                    <td className="px-4 py-2 text-slate-700">D, M, V</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">5</td>
                    <td className="px-4 py-2 text-slate-700">E, N, W</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">6</td>
                    <td className="px-4 py-2 text-slate-700">F, O, X</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">7</td>
                    <td className="px-4 py-2 text-slate-700">G, P, Y</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">8</td>
                    <td className="px-4 py-2 text-slate-700">H, Q, Z</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">9</td>
                    <td className="px-4 py-2 text-slate-700">I, R</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Chaldean chart groups letters by sound instead of by alphabet order. It runs from 1 to 8, and no letter is given the value 9, because 9 was held to be sacred and complete. That is the defining feature of the system, and it is not a printing error.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Chaldean letter values, A to Z</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Value</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Letters</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">1</td>
                    <td className="px-4 py-2 text-slate-700">A, I, J, Q, Y</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">2</td>
                    <td className="px-4 py-2 text-slate-700">B, K, R</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">3</td>
                    <td className="px-4 py-2 text-slate-700">C, G, L, S</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">4</td>
                    <td className="px-4 py-2 text-slate-700">D, M, T</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">5</td>
                    <td className="px-4 py-2 text-slate-700">E, H, N, X</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">6</td>
                    <td className="px-4 py-2 text-slate-700">U, V, W</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">7</td>
                    <td className="px-4 py-2 text-slate-700">O, Z</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">8</td>
                    <td className="px-4 py-2 text-slate-700">F, P</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">9</td>
                    <td className="px-4 py-2 text-slate-700">No letter</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              These alphabet numbers are the raw material for every name reading. Take the name Meera on the Pythagorean chart. M is 4, E is 5, E is 5, R is 9 and A is 1, which adds to 24, then 2 + 4, which is 6.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              That 6 is the expression number. On the Chaldean chart the same name is M 4, E 5, E 5, R 2, A 1, which adds to 17, then 1 + 7, which is 8. One name, two answers, and the difference is the chart, not the arithmetic.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The letter Y is the awkward case. On the Pythagorean chart Y is 7, and most schools count it as a consonant unless it sounds like a vowel, as in Lynn or Yvonne, where it is counted as a vowel for the soul urge number. W is sometimes treated the same way. If a calculator does not say how it handles Y and W, its soul urge and personality numbers can differ from another calculator&apos;s for the same name.
            </p>
          </div>
          <figure className="max-w-3xl">
            <img
              src={numerologyLettersImage}
              alt="Alphabet letters A to Z flowing down into glowing gold numbers 1 to 9 on a deep purple background, titled Letters to Numbers"
              width="1120"
              height="2240"
              loading="lazy"
              className="w-full rounded-2xl object-cover"
            />
            <figcaption className="mt-2 text-center text-xs text-slate-500">
              Letters flow into numbers: A to Z, then 1 to 9.
            </figcaption>
          </figure>
        </section>

        {/* Section 8 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-bold mb-3 border border-amber-200">
              <Phone className="w-3.5 h-3.5 text-amber-600" />
              <span>Everyday Numbers</span>
            </div>
            <h2 id="numerology-names-mobiles-vehicles" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Numerology for Names, Mobiles and Vehicles
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The same digit-sum method is applied to more than birth dates and names. In India it is routinely applied to a name spelling, a mobile number and a vehicle registration, and the reading is always the same move: add, reduce, compare with your own numbers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A name spelling is the most common use. The idea is that changing a letter changes the total, so a spelling can be adjusted to reach a chosen number. That practice is called name correction, and it is usually done by adding or dropping a letter, or by doubling one, so the name adds to a total the reader prefers.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The birth name is still read for the expression number, because that number is tied to the name on the birth record, but the name used every day is read on the Chaldean chart for its day-to-day effect. A free app does the same sums on your phone, and it is worth using one that shows the letter values, because a single wrong value changes the total.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A mobile number is reduced by adding all ten digits and reducing to one digit. Take 98765 43210. The digits add to 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 + 0, which is 45, then 4 + 5, which is 9. That 9 is read through Mars: drive, directness and a certain amount of friction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The reading is then compared with your own numbers, the mulank and the bhagyank, and the question is whether the phone&apos;s number agrees with yours. The country code is left out, because adding +91 changes the total by 10, which shifts the single digit by one, so two sites can disagree just by counting different digits. That is the single biggest source of disagreement between mobile number calculators.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A vehicle number is read the same way, but a registration mixes letters and digits. Indian plates such as MH 12 AB 4521 are converted by giving each letter its Chaldean value and adding it to the digits. M is 4, H is 5, A is 1 and B is 2, which adds to 12. The digits, 1 + 2 + 4 + 5 + 2 + 1, add to 15.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The total is 27, then 2 + 7, which is 9. Some readers look at the last four digits separately, since that part is the one the owner chooses. Others read only the digits and drop the letters. The two approaches give different totals, so again the method matters more than the answer.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A business name is read the same way as a personal name, and the question is usually whether the name number agrees with the owner&apos;s life path number. A business name that adds to 5 is read as movement and contact, which suits a business that lives on calls and travel, while a 6 is read as care and responsibility, which suits a business built on trust. None of this is a measurement. It is a way of choosing a name with intention, and the value is in the choosing, not in the digit.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The honest limit applies to all four uses. A phone number or a number plate has no effect on luck, safety or success, and no total will make or cost you money. A number you already use, that people already reach you on, is worth more than any digit sum. Treat these readings as a way of thinking about a choice you were already making, not as a verdict on it.
            </p>
          </div>
        </section>

        {/* Section 9 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-800 text-xs font-bold mb-3 border border-rose-200">
              <CalendarHeart className="w-3.5 h-3.5 text-rose-600" />
              <span>Predictions and Compatibility</span>
            </div>
            <h2 id="numerology-predictions-compatibility" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Numerology Predictions, Compatibility and the Best Number
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              Most of the numbers in a chart are fixed for life. The personal year is the exception, and that is exactly why people find it useful: it moves, it only applies to twelve months, and the arithmetic takes about ten seconds.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A personal year number is found from the birth month plus the birth day plus the calendar year, reduced to one digit. The birth year is not used. That is what makes it a moving number rather than a fixed one. Take someone born on 6 May, reading the year 2026.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The month, May, is 5. The day, 6, stays 6. The year, 2026, becomes 2 + 0 + 2 + 6, which is 10, then 1. Add the three, 5 + 6 + 1, and you get 12, then 1 + 2, which is 3.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              So 2026 is a personal year 3, traditionally a year for expression and connection. A numbers prediction for the year ahead is usually just the personal year read as a theme, and that is the honest use of numerology predictions: a theme for the year, not a forecast.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The personal year runs in a nine-year cycle, so the same number returns every nine years. Year 1 is read as beginnings, a time for starting projects and planting seeds. Year 5 is read as change, movement and variety. Year 9 is read as completion, a time for ending things to make room for the next 1.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The cycle is continuous, so a 9 year is always followed by a 1. Some practitioners count the personal year from 1 January, since the calendar year is the number being added. Others count it from the birthday, since the cycle belongs to the person rather than to the calendar.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Compatibility is read by comparing two people&apos;s numbers, usually their life path numbers. The Indian tradition gives each number a set of friendly numbers and a set of unfriendly ones.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Friendly and unfriendly numbers for 1, 2 and 9</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Number</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Friendly with</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Unfriendly with</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">1</td>
                    <td className="px-4 py-2 text-slate-700">1, 2, 3, 9</td>
                    <td className="px-4 py-2 text-slate-700">8</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">2</td>
                    <td className="px-4 py-2 text-slate-700">1, 2, 3, 5</td>
                    <td className="px-4 py-2 text-slate-700">8, 9</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono font-bold text-slate-800">9</td>
                    <td className="px-4 py-2 text-slate-700">1, 3, 5, 9</td>
                    <td className="px-4 py-2 text-slate-700">4, 8</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              The reading is a guide to friction and ease, not a verdict on a relationship, and it is usually read alongside the name numbers, because two people can share a life path and still differ in expression. To find both numbers, run a {' '}
              <a
                href="/life-path-calculator/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/life-path-calculator/');
                }}
                className="text-purple-700 hover:underline font-semibold"
              >
                life path calculator
              </a>{' '}
              once for each birth date; it does the sums in seconds.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              There is no single best number. According to the tradition, which number is best depends on what you are asking. A 5 is often called the best number for change, travel and variety. A 6 is often called the best for home, family and responsibility.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              A 1 is often called the best for starting a business, and an 8 for building wealth slowly. The question to ask is not which number is best in the abstract, but which number fits the thing you are choosing it for. A number that suits a business name may not suit a mobile number, and a number that suits one person may not suit their partner.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Some sites also publish a number of the day, which is the universal day number worked out from the calendar date. It is a light reading, a theme for the day rather than a personal number, and it is the same for everyone who reads it. It is worth knowing it exists, because it is often confused with the personal day number, which is worked out from your own birth month and day plus the calendar date.
            </p>
          </div>
        </section>

        {/* Section 10 */}
        <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold mb-3 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>The Honest Answer</span>
            </div>
            <h2 id="is-numerology-real" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
              Is Numerology Real?
            </h2>
          </div>
          <div className="max-w-3xl space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              The short answer is no, not as a science. No controlled study has ever shown that numerology can reveal character or forecast events, and the little research that has tested the claims directly has come up empty. That does not make the practice worthless. It makes the honest use clear: reflection, not prediction.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The direct tests are few, because the claims are hard to pin down, but the ones that exist are consistent. In a 2017 paper, researcher Jeremy Genovese tested whether birth numbers carry real information by looking at Nobel Prize winners, a group defined by rare achievement, from 1901 to 2010. If birth numbers meant anything, the winners should not have been spread across the numbers one to nine by chance alone.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              They were. The distribution matched chance almost exactly, with a chi-square of 4.92 and a p value of 0.77, and there were no differences between the prize categories either. Genovese concluded that the study provides no positive evidence for the practice.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The closest larger test comes from astrology, which makes the same kind of claim about birth dates. In a double-blind experiment published in Nature in 1985, the physicist Shawn Carlson asked professional astrologers to match people&apos;s birth charts to their results on a standard personality inventory. They did no better than chance, even though the astrologers had agreed the design of the test beforehand. The result is often cited because it is the kind of test the field rarely submits to, and it failed.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              There is also an internal problem. The schools contradict each other at the level of basic bookkeeping. One chart values F at 6 while the other values it at 8.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              One method of adding a birth date gives a life path of 11 and another gives 2 for the same date. A method that gives one person two results cannot be measuring something fixed about them.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              So why do readings feel so accurate? Psychology answered that question in 1948. The psychologist Bertram Forer gave 39 students what they believed was a personal sketch based on a test they had taken a week earlier.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every student received the same sketch, and they rated it as highly accurate. The effect became known as the Forer effect, or the Barnum effect after the showman P. T. Barnum, and it describes the tendency to accept vague, flattering and broadly true descriptions as uniquely about us. Confirmation bias finishes the job: once a reading has landed, we notice the hits and forget the misses.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              None of this means the numbers are useless. Used honestly, they are a vocabulary for thinking about yourself: a way to name a strength, to notice a habit, to ask a better question about a decision. The test is simple.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If a reading helps you reflect, keep it. If it tells you what will happen, or what you must do, set it aside. A mirror is useful. A verdict is not.
            </p>
          </div>
        </section>
      </div>

      <RelatedTools currentToolId="numerology" onNavigate={onNavigate} />
      <RelatedArticles
        onNavigate={onNavigate}
        preferredSlugs={['love-compatibility-by-date-of-birth', 'how-love-calculator-works']}
      />
      <FAQSection faqs={faqs} />
    </div>
  );
};
