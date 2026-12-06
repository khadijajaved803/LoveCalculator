import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { RelatedTools } from '../components/RelatedTools';
import { RelatedArticles } from '../components/RelatedArticles';
import { FAQSection } from '../components/FAQSection';
import { LoveHoroscopeTool } from '../components/LoveHoroscopeTool';
import loveHoroscopeCoupleStarsImage from '../assets/images/love-horoscope-couple-stars.webp';
import loveHoroscopeHeartConstellationImage from '../assets/images/love-horoscope-heart-constellation.webp';
import { Moon } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const LoveHoroscopePage: React.FC<Props> = ({ onNavigate }) => {
  const faqs = [
    {
      question: 'What is a love horoscope today?',
      answer:
        'It is the romance section of the daily horoscope for one specific date, in this case Sunday, 6 December 2026. It reads the positions of the Moon, Venus and the other planets on that day and turns them into guidance for each of the 12 zodiac signs. It is free, it is dated, and it is written for your Sun sign, with a Vedic Moon sign version for readers who follow the Indian system.',
    },
    {
      question: 'Which sign should I read, my Sun sign or my Moon sign?',
      answer:
        'Start with your Sun sign, because that is what a Western daily horoscope is written for. Your Moon sign is worth a second look if you know it, because it describes your emotional needs, while the Sun sign describes how you act. In Vedic astrology the daily reading is written for the Moon sign, your rashi, so Indian readers usually follow the rashi. If the two readings disagree, take the one that matches your day, and remember that both are guidance, not a verdict.',
    },
    {
      question: 'Can a love horoscope today predict a breakup or a marriage date?',
      answer:
        'No. A love horoscope describes themes and timing, such as whether the day favours an honest conversation or a quiet evening together. It cannot prove love, fidelity, reconciliation, a breakup, or a marriage date, and it cannot tell you what another person feels or will do. Any reading that claims to know those things is overclaiming, and you should judge a relationship by what the other person actually does.',
    },
    {
      question: 'Is a love horoscope today free?',
      answer:
        'Yes. The readings on this page are free, with no sign-up and no payment, and they are updated daily. A weekly love horoscope covers Monday to Sunday, and a monthly one covers the whole month, but the daily reading is the one that changes with the Moon, which moves sign every two to three days.',
    },
    {
      question: 'What is the difference between a love horoscope and a birth chart?',
      answer:
        'A love horoscope is a Sun sign reading for one day, written for everyone born under that sign. A birth chart is personal: it is the sky at your exact birth moment, with your birth time and place, and it shows your Sun, Moon, rising sign and the planets in their houses. The daily horoscope is a weather report for your sign, while the birth chart is a map of you, and the two answer different questions.',
    },
    {
      question: 'How often is the love horoscope updated?',
      answer:
        'Each love horoscope today is written fresh for its date. The love horoscope is updated every day, because the Moon moves fast enough to change the reading daily. Venus changes sign about once a month, and the slower planets change far less often, so the daily change comes mostly from the Moon. Tomorrow, Monday 7 December, the Moon moves into Sagittarius, and the New Moon arrives on 9 December, so the readings for those days will read differently from today.',
    },
  ];

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'Love Horoscope',
    'url': 'https://calculatelove.online/love-horoscope/',
    'description': 'Love horoscope today: free daily readings for the 12 zodiac signs, with the Moon and Venus in Scorpio.',
    'applicationCategory': 'LifestyleApplication',
    'operatingSystem': 'Web browser',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
    },
  };

  const signs = [
    { id: 'aries', name: 'Aries' },
    { id: 'taurus', name: 'Taurus' },
    { id: 'gemini', name: 'Gemini' },
    { id: 'cancer', name: 'Cancer' },
    { id: 'leo', name: 'Leo' },
    { id: 'virgo', name: 'Virgo' },
    { id: 'libra', name: 'Libra' },
    { id: 'scorpio', name: 'Scorpio' },
    { id: 'sagittarius', name: 'Sagittarius' },
    { id: 'capricorn', name: 'Capricorn' },
    { id: 'aquarius', name: 'Aquarius' },
    { id: 'pisces', name: 'Pisces' },
  ];

  return (
    <>
      <SEOHead
        title="Love Horoscope Today: Daily Free Tarot | Calculate Love"
        description="Love horoscope today: free daily readings for the 12 zodiac signs, with the Moon and Venus in Scorpio."
        canonicalPath="/love-horoscope/"
        schemaJson={schemaJson}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Astrology', href: '/astrology/' },
            { label: 'Love Horoscope', href: '/love-horoscope/' },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="text-center mt-4 mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold mb-3">
            <Moon className="w-3.5 h-3.5 text-indigo-600" />
            <span>Daily Love Horoscope · Today, Tomorrow, Weekly &amp; Monthly</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 font-display tracking-tight leading-tight">
            Love Horoscope Today: Daily Free Readings for All 12 Zodiac Signs
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A love horoscope today is the romance part of your daily horoscope, written for
            Sunday, 6 December 2026. It reads the Moon, Venus and the other planets as they
            stand right now, and it turns that sky into guidance for each of the 12 zodiac
            signs. You do not need your birth time or your birth chart to use it, because your
            Sun sign is enough, and the reading below gives guidance for every sign, from
            Aries to Pisces, plus the sky it is built on. Everything here is free, and every
            reading is dated, so you can see exactly which day it belongs to.
          </p>
        </div>

        {/* Tool Component at the Top */}
        <LoveHoroscopeTool onNavigate={onNavigate} />

        {/* Jump to your sign */}
        <div className="mt-12 bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display">
            Jump to your sign
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            Pick your Sun sign to read today&apos;s guidance for it, or read the sky first and
            then your sign.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-4">
            {signs.map((sign) => (
              <a
                key={sign.id}
                href={`#${sign.id}`}
                className="px-3 py-2.5 rounded-xl border border-indigo-100 bg-indigo-50/60 text-indigo-800 text-sm font-bold text-center hover:bg-indigo-100 transition-colors"
              >
                {sign.name}
              </a>
            ))}
          </div>
        </div>

        {/* Article Sections */}
        <div className="mt-12 space-y-12">
          {/* Section: Today's love horoscope by zodiac sign */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Today&apos;s Readings · Sunday, 6 December 2026</span>
              </div>
              <h2 id="todays-love-horoscope-by-sign" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Today&apos;s love horoscope by zodiac sign
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The love horoscope today for each sign below comes from the same sky, and the
                sky is the same for everyone. What changes is where that sky falls for your
                sign. The Moon and Venus are both in Scorpio today, so they light up a
                different part of life for each sign, and each reading below names that part.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Mercury changes sign today as well, moving into Sagittarius at 08:33 UTC, which
                shifts the way each sign talks about love. Read your Sun sign first, then your
                Moon sign if you know it, because the Moon sign often describes how you feel
                more closely than the Sun sign does.
              </p>
            </div>

            <div className="max-w-3xl space-y-8">
              <div>
                <h3 id="aries" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Aries
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Aries runs from 21 March to 19 April. It is a fire sign, ruled by Mars, and
                  it loves directly, fast and without games. Today the Moon and Venus sit in
                  Scorpio, your 8th house of trust and intimacy, so the day asks for honesty
                  about what you share with another person.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 9th house, which favours a straight
                  conversation about where the relationship is going. If you are single, say
                  what you want plainly instead of testing the other person. If you are
                  coupled, a shared decision about money or a secret you have both kept is
                  easier to settle today than it has been all week.
                </p>
              </div>

              <div>
                <h3 id="taurus" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Taurus
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Taurus runs from 20 April to 20 May. It is an earth sign, ruled by Venus, and
                  it loves slowly, through touch, loyalty and good food. Today the Moon and
                  Venus sit in Scorpio, your 7th house of partnership, which puts your closest
                  relationship in the centre of the day. Venus is your own ruler, so its move
                  into Scorpio on 4 December has already been working on your love life for
                  two days.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 8th house, which helps you talk about
                  shared money and trust without turning it into a fight. If you are single,
                  someone you already know may show a new side. If you are coupled, cook
                  together or plan something small and concrete, because Taurus shows love
                  through what it does, not what it says.
                </p>
              </div>

              <div>
                <h3 id="gemini" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Gemini
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Gemini runs from 21 May to 20 June. It is an air sign, ruled by Mercury, and
                  it falls for a mind first, then keeps love alive through conversation. Today
                  the Moon and Venus sit in Scorpio, your 6th house of care and daily effort,
                  so love shows up in the small things: a message answered, a chore done
                  without being asked, a routine kept.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury, your ruler, moves into Sagittarius today, your 7th house of
                  partnership, which makes this a good day to talk plainly with a partner about
                  what you both want. If you are single, a conversation that starts about work
                  or a shared interest can turn personal fast. If you are coupled, say the kind
                  thing you have been thinking instead of assuming your partner already knows
                  it.
                </p>
              </div>

              <div>
                <h3 id="cancer" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Cancer
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Cancer runs from 21 June to 22 July. It is a water sign, ruled by the Moon,
                  and it loves protectively, building a home around the people it cares for.
                  Today the Moon, your ruler, sits in Scorpio, your 5th house of romance and
                  pleasure, which is the most romantic placement of the day. Venus is there
                  too, so a date, a creative plan or a simple evening together carries more
                  warmth than usual.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 6th house, which asks you to keep the
                  practical side of life in order so the romance has room to breathe. A Cancer
                  weekly reading looks at the whole week rather than one day, and this week the
                  Moon moves into Sagittarius on Monday, which shifts the focus from romance to
                  work and routine. If you are single, go where people are doing something fun
                  instead of waiting to be found. If you are coupled, protect one quiet evening
                  together and treat it as the point of the day, not an afterthought.
                </p>
              </div>

              <div>
                <h3 id="leo" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Leo
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Leo runs from 23 July to 22 August. It is a fire sign, ruled by the Sun, and
                  it loves generously, loyally and a little theatrically. Today the Moon and
                  Venus sit in Scorpio, your 4th house of home and emotional safety, so love
                  turns inward, toward family, home and the people who make you feel safe.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 5th house of romance, which brings a
                  lighter, more playful note to the day and favours a date or a bold
                  invitation. If you are single, ask someone out directly instead of dropping
                  hints and hoping they notice. If you are coupled, do something at home
                  together that feels like a celebration, even a small one, because Leo needs
                  to feel chosen out loud.
                </p>
              </div>

              <div>
                <h3 id="virgo" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Virgo
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Virgo runs from 23 August to 22 September. It is an earth sign, ruled by
                  Mercury, and it shows love through care, attention to detail and acts of
                  service. Today the Moon and Venus sit in Scorpio, your 3rd house of
                  conversation, so a message, a call or a short talk carries the love today.
                  Mercury, your ruler, moves into Sagittarius, your 4th house of home, which
                  helps you put words to what you need from the people you live with.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  If you are single, notice who listens carefully when you talk, because that
                  is the person worth a second conversation. If you are coupled, fix one small
                  thing your partner has mentioned twice, and do it without being asked. Virgo
                  is noticed through effort, and today that effort lands.
                </p>
              </div>

              <div>
                <h3 id="libra" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Libra
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Libra runs from 23 September to 22 October. It is an air sign, ruled by
                  Venus, and it is the natural romantic of the zodiac, seeking harmony, beauty
                  and a true partner. Today the Moon and Venus sit in Scorpio, your 2nd house
                  of self-worth and security, so the day asks what you value in love and
                  whether you are getting it. Venus is your ruler, and its move into Scorpio
                  on 4 December has been asking you to want fewer things more deeply.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 3rd house, which makes it easier to say
                  what you need without softening it into nothing. If you are single, decide
                  what you actually want before you start looking, because Libra can drift
                  into the nearest available option. If you are coupled, name one thing your
                  partner does that makes you feel valued, and ask for more of it.
                </p>
              </div>

              <div>
                <h3 id="scorpio" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Scorpio
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Scorpio runs from 23 October to 21 November. It is a water sign, ruled by
                  Mars in the traditional scheme and Pluto in the modern one, and it loves
                  intensely and all the way, or not at all. Today the Moon and Venus sit in
                  your own sign, your 1st house of presence, which makes this your day in love
                  more than anyone else&apos;s. Venus entered Scorpio on 4 December, and with
                  the Moon joining it today, feelings you have kept private are close to the
                  surface.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 2nd house, which helps you talk about
                  what a relationship is worth to you in plain terms. If you are single, let
                  someone see the real you instead of the guarded version. If you are coupled,
                  tell your partner one thing you have not said yet, because today they can
                  hear it.
                </p>
              </div>

              <div>
                <h3 id="sagittarius" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Sagittarius
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sagittarius runs from 22 November to 21 December. It is a fire sign, ruled
                  by Jupiter, and it loves with optimism, wanting a partner for the adventure.
                  Today the Moon and Venus sit in Scorpio, your 12th house of privacy and
                  rest, so love works quietly today rather than out in the open. The Sun is in
                  your sign, which keeps your energy high, but the Moon asks for a pause and a
                  private conversation rather than a public gesture.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into your own sign today at 08:33 UTC, your 1st house, which
                  sharpens your words and makes it easier to say what you mean. If you are
                  single, a quiet, honest talk beats a grand gesture today. If you are
                  coupled, give each other space to rest and then use the evening for one real
                  conversation.
                </p>
              </div>

              <div>
                <h3 id="capricorn" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Capricorn
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Capricorn runs from 22 December to 19 January. It is an earth sign, ruled by
                  Saturn, and it loves through commitment, patience and building something
                  that lasts. Today the Moon and Venus sit in Scorpio, your 11th house of
                  friendship and the future, so love grows through friends, shared plans and
                  long-term hopes. A friend can introduce you to someone, or a shared goal
                  can bring you and a partner closer.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 12th house, which asks you to rest and
                  to let go of one worry you have been carrying about love. If you are single,
                  say yes to a group plan instead of waiting for a perfect one-to-one moment.
                  If you are coupled, talk about a plan for next year, because Capricorn shows
                  love by building a future together.
                </p>
              </div>

              <div>
                <h3 id="aquarius" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Aquarius
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Aquarius runs from 20 January to 18 February. It is an air sign, ruled by
                  Saturn in the traditional scheme and Uranus in the modern one, and it loves
                  through ideas, friendship and independence. Today the Moon and Venus sit in
                  Scorpio, your 10th house of direction and visibility, so your love life is
                  on show in a way it usually is not. What you do with a partner today gets
                  noticed, for better or worse, so choose the visible gesture carefully.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 11th house of friends and groups, which
                  favours meeting someone through friends or a shared interest. If you are
                  single, go to the group event you were going to skip. If you are coupled, do
                  one thing in public that shows you are proud of each other, because Aquarius
                  often forgets that a visible sign of love matters to the other person.
                </p>
              </div>

              <div>
                <h3 id="pisces" className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Pisces
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Pisces runs from 19 February to 20 March. It is a water sign, ruled by
                  Jupiter in the traditional scheme and Neptune in the modern one, and it loves
                  with compassion, imagination and a willingness to give. Today the Moon and
                  Venus sit in Scorpio, your 9th house of growth and perspective, so love asks
                  you to look further than today. A conversation about beliefs, travel or a
                  shared dream can bring you closer to someone than any date could.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Mercury moves into Sagittarius, your 10th house, which brings a practical
                  question into the picture: what does this relationship mean for the life you
                  are building. If you are single, listen to your intuition about a person,
                  but check it against what they actually do. If you are coupled, share a
                  dream you have not spoken about, because Pisces connects through
                  imagination, and today imagination is the bridge.
                </p>
              </div>
            </div>
          </section>

          {/* Section: The sky today (dark card) */}
          <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-lg space-y-6">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-widest text-indigo-300 font-semibold block mb-2">
                The Real Sky · 6 December 2026
              </span>
              <h2 id="the-sky-today" className="text-xl sm:text-2xl md:text-3xl font-extrabold font-display">
                The sky today: what the planets are doing
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                Love horoscope today is shaped by the real sky, and the sky can be checked. The
                table below gives the position of each planet on Sunday, 6 December 2026, in
                the tropical zodiac that Western horoscopes use. The two positions that matter
                most for love are the Moon and Venus, and both are in Scorpio today.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
                The Moon is a waning crescent, about 6 percent lit, which means it is fading
                toward the New Moon on 9 December. Venus entered Scorpio on 4 December, so love
                has been running deep, private and intense for two days already.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-white/20 rounded-2xl overflow-hidden">
                <caption className="sr-only">Planet positions on 6 December 2026 and what each means for love</caption>
                <thead>
                  <tr className="bg-white/10 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Planet</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign on 6 December 2026</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">What it means for love</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Sun</td>
                    <td className="px-4 py-2 text-slate-300">Sagittarius</td>
                    <td className="px-4 py-2 text-slate-300">The Sun is in Sagittarius until 21 December, so the season favours honesty, travel and big plans.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Moon</td>
                    <td className="px-4 py-2 text-slate-300">Scorpio, waning crescent, 6 percent lit</td>
                    <td className="px-4 py-2 text-slate-300">The Moon rules feelings, and in Scorpio it asks for depth, privacy and trust.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Mercury</td>
                    <td className="px-4 py-2 text-slate-300">Scorpio until 08:33 UTC, then Sagittarius</td>
                    <td className="px-4 py-2 text-slate-300">Mercury rules talk, and its move today makes conversations more direct and hopeful.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Venus</td>
                    <td className="px-4 py-2 text-slate-300">Scorpio</td>
                    <td className="px-4 py-2 text-slate-300">Venus rules love, and in Scorpio it wants intensity, loyalty and all-or-nothing feeling.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Mars</td>
                    <td className="px-4 py-2 text-slate-300">Virgo</td>
                    <td className="px-4 py-2 text-slate-300">Mars rules desire and drive, and in Virgo it shows love through practical help.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Jupiter</td>
                    <td className="px-4 py-2 text-slate-300">Leo</td>
                    <td className="px-4 py-2 text-slate-300">Jupiter rules growth, and in Leo it favours generous gestures and pride in a partner.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Saturn</td>
                    <td className="px-4 py-2 text-slate-300">Aries, retrograde</td>
                    <td className="px-4 py-2 text-slate-300">Saturn rules commitment, and while retrograde it asks you to recheck old promises.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Uranus</td>
                    <td className="px-4 py-2 text-slate-300">Gemini, retrograde</td>
                    <td className="px-4 py-2 text-slate-300">Uranus rules surprise, and in Gemini it can bring an unexpected message.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Neptune</td>
                    <td className="px-4 py-2 text-slate-300">Aries, retrograde</td>
                    <td className="px-4 py-2 text-slate-300">Neptune rules dreams, and while retrograde it asks you to separate fantasy from fact.</td>
                  </tr>
                  <tr className="border-t border-white/10">
                    <td className="px-4 py-2 font-mono text-slate-300">Pluto</td>
                    <td className="px-4 py-2 text-slate-300">Aquarius</td>
                    <td className="px-4 py-2 text-slate-300">Pluto rules transformation, and in Aquarius it slowly changes how groups and friendships feed love.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="max-w-3xl space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                The Moon is the fastest moving body in the table, and it is the one that changes
                a daily reading most. It moves through the whole zodiac in about 28 days,
                spending roughly 2.5 days in each sign, so a love horoscope written for today
                will read differently tomorrow. Venus is the planet of love itself, and it
                stays in one sign for about a month, so its move into Scorpio on 4 December
                sets the tone for love until 7 January 2027. Mercury changes sign today, which
                is the sharpest change in the table, because it turns the way people talk about
                love from probing and private to open and direct in a single morning.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Saturn turns direct on 10 December and Neptune follows on 12 December, both in
                Aries, so the week ahead brings two slow planets back to forward motion.
                Jupiter turns retrograde in Leo on 13 December, which asks for a slower look at
                pride and generosity in love. The Full Moon falls on 24 December in Cancer,
                the sign of home and belonging, which makes Christmas Eve a night for family
                and for the people you call home. A love horoscope today stands or falls on the
                sky behind it, and today&apos;s sky is unusually clear.
              </p>
            </div>
          </section>

          {/* Section: What a love horoscope is and how it is made */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>The Method</span>
              </div>
              <h2 id="what-a-love-horoscope-is" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                What a love horoscope is and how it is made
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today is built from the real sky, not from a fixed script. An
                astrologer takes the positions of the Sun, the Moon, Mercury, Venus, Mars,
                Jupiter and Saturn as they stand on the day, then reads those positions
                against your sign. The reading is a Sun sign reading, which means everyone born
                under the same sign gets the same sky on the same day.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                That is the honest limit of a daily horoscope: it describes the weather for
                your sign, not the facts of your life. A full birth chart, which needs your
                exact birth time and place, is a different thing, and you can work one out
                with a{' '}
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
                {' '}.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Horoscopes are grouped by category, by life area and by time: love, career,
                health and money, and by timeframe, daily, weekly, monthly and yearly. Love is
                one category among several, and this page covers only love. The word horoscope
                comes from the Greek horoskopos, the hour-marker, the part of the zodiac rising
                in the east at the moment of birth.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Astrology itself began in Mesopotamia in the second millennium BCE, where
                priests read the sky as omens for the king. The 12-sign zodiac was fixed
                around 450 BCE, and the earliest known horoscopes date to 410 BCE. The
                newspaper horoscope is much younger: R.H. Naylor wrote the first one for the
                Sunday Express on 24 August 1930, a horoscope for the newborn Princess
                Margaret, and his weekly column was called What the Stars Foretell.
              </p>
            </div>

            <div className="max-w-3xl space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Why read a daily love horoscope
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The benefits of reading today&apos;s love horoscope are simple and practical.
                  It gives you a theme for the day, so you know whether to push a conversation
                  forward, hold back, or simply listen. It reminds you to pay attention to your
                  relationship instead of running it on habit.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  And it gives singles a nudge to go out, message first, or say yes to an
                  invitation they would otherwise skip. A daily love prediction helps most when
                  you treat it as a prompt for attention rather than a verdict on your life. It
                  cannot tell you what another person feels, what they will do, or whether a
                  relationship will last, and any reading that claims to know those things is
                  overclaiming.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  How your daily love prediction is prepared
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A daily love prediction is prepared in five steps, and every step uses the
                  real sky.
                </p>
                <ol className="list-decimal pl-5 space-y-2 mt-3 text-sm text-slate-600 leading-relaxed">
                  <li>Checking the Moon&apos;s position, because the Moon moves fastest and sets the emotional tone of the day.</li>
                  <li>Studying Venus for romance, because Venus rules attraction, affection and what you value in a partner.</li>
                  <li>Understanding Mars for desire, because Mars rules pursuit, chemistry and the courage to make a move.</li>
                  <li>Observing transits over your ascendant, because a planet crossing your rising sign changes how you come across.</li>
                  <li>Combining these with your Moon sign, because the Moon sign describes how you feel, while the Sun sign describes how you act.</li>
                </ol>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  What you receive in your daily love horoscope
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A daily love horoscope gives you five things, and they are the same five
                  things every day.
                </p>
                <ul className="list-disc pl-5 space-y-2 mt-3 text-sm text-slate-600 leading-relaxed">
                  <li>Mood and emotional flow, so you know whether the day favours openness or caution.</li>
                  <li>Communication and connection, so you know what to say and when to say it.</li>
                  <li>Romantic timing, so you know whether today is a day to ask, to wait, or to listen.</li>
                  <li>Guidance for singles, so you know where to look and what to try.</li>
                  <li>Guidance for couples, so you know what to build, what to fix, and what to enjoy together.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Why the ascendant and Moon sign matter in love
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The ascendant, also called the rising sign, is the sign that was rising in
                  the east when you were born. It sets the houses of your chart, which is why
                  astrologers read transits against it: a planet in your 7th house touches
                  partnership, while the same planet in your 5th house touches romance. The Moon
                  sign is the sign the Moon was in when you were born, and it describes your
                  emotional needs, how you give comfort, and what makes you feel safe. In
                  Western astrology the daily reading starts from the Sun sign, but the Moon
                  sign often fits how you feel more closely, so read both and take the one that
                  matches your day.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Love horoscope by date of birth */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Vedic · Moon Sign</span>
              </div>
              <h2 id="love-horoscope-by-date-of-birth" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Love horoscope by date of birth
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today by date of birth works differently from a Sun sign
                reading, because it starts from the day you were born and reads your Moon sign,
                your rashi. In Vedic astrology, the daily reading is written for the Moon
                sign, not the Sun sign, and that is the version most Indian readers grew up
                with. Your rashi comes from the Moon&apos;s position on your birth date, and it
                changes every two to three days, so two people born a week apart can have
                different rashis even under the same Sun sign. If you know your birth date but
                not your rashi, a{' '}
                <a
                  href="/love-calculator-by-date-of-birth/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-calculator-by-date-of-birth/');
                  }}
                  className="text-indigo-600 hover:underline font-semibold"
                >
                  date of birth calculator
                </a>
                {' '}can give you a love score from the two birth dates, and it shows the age
                difference between them as well.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                On Sunday, 6 December 2026, the Vedic Moon is in Libra, called Tula, at
                sunrise, in Swati nakshatra until 13:39, on Krishna Trayodashi tithi. That is
                the sky a Vedic love horoscope is written from today, and it is different from
                the Western sky, because the Vedic zodiac is sidereal, measured against the
                fixed stars, while the Western zodiac is tropical, measured against the
                seasons. The two systems are about 24 degrees apart, which is why the Western
                Moon is in Scorpio today while the Vedic Moon is in Libra. Neither system is
                wrong; they measure the sky from different starting points, and you should read
                the one your family and your astrologer use.
              </p>
            </div>
          </section>

          {/* Section: Tomorrow's love horoscope */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Tomorrow · Monday, 7 December 2026</span>
              </div>
              <h2 id="tomorrows-love-horoscope" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Tomorrow&apos;s love horoscope
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The love horoscope today gives way to a different sky tomorrow, Monday,
                7 December 2026. The Moon leaves Scorpio for Sagittarius during the day, which
                moves the emotional tone from private and intense to open and restless. Venus
                stays in Scorpio, so the deep, loyal part of love does not change, but the
                Moon&apos;s move means feelings are easier to talk about and quicker to change.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tomorrow is a closing day rather than a fresh start, because the New Moon does
                not arrive until 9 December at 00:52 UTC, in Sagittarius. Until then the Moon
                keeps fading, which makes tomorrow a good day to finish a conversation, clear
                the air, or let go of a small grudge before the new cycle begins. If today
                asked you to be honest in private, tomorrow asks you to say the same thing out
                loud.
              </p>
            </div>
          </section>

          {/* Section: Love horoscope for singles and couples */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Singles &amp; Couples</span>
              </div>
              <h2 id="love-horoscope-for-singles-and-couples" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Love horoscope for singles and couples
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today speaks differently to singles and to couples, because
                the same sky touches different parts of life. A single reader needs to know
                where to look and what to try, while a coupled reader needs to know what to
                build, what to fix, and what to enjoy. The readings above give both, but this
                section separates them so you can find your situation fast. Today&apos;s single
                love horoscope is written for readers who are not in a relationship, and the
                couples lines are written for readers who are.
              </p>
            </div>
            <div className="max-w-3xl space-y-6">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Give your love life a chance
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Singles get the most from a love horoscope when they use it as a reason to
                  act. Today the Moon and Venus are in Scorpio, which favours depth over small
                  talk, so a real conversation beats a clever message. Go where people are
                  doing something you enjoy, because shared activity gives you something honest
                  to talk about.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Say yes to one invitation you would normally skip, and message first instead
                  of waiting to be messaged. If you meet someone, ask one real question instead
                  of five safe ones, because Scorpio energy rewards the person who goes deeper
                  first. And if nothing happens today, that is not a verdict on your love life;
                  it is one day under one sky, and the Moon moves on tomorrow.
                </p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Add spark to your marriage
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Married couples get the most from a love horoscope when they use it to notice
                  each other again. Routine is the slow enemy of spark, and today the sky gives
                  you a reason to break it. Do one thing differently: cook together, walk
                  together, or put the phones away for one hour and talk about something other
                  than chores and schedules.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Venus in Scorpio asks for depth, so ask your partner one question you have
                  not asked in a while, and listen to the full answer. A small, deliberate
                  change beats a grand gesture, because it shows you are paying attention, and
                  attention is what a long relationship runs on.
                </p>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 font-display mt-2 mb-2">
                  Avoid a fight with your loved ones
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A love horoscope can also help you avoid a fight, and today that matters more
                  than usual. The Moon in Scorpio makes feelings run deep and close to the
                  surface, and Mercury changes sign this morning, which can make words come
                  out blunter than intended. If a conversation starts to heat up, pause before
                  you answer, and ask what your partner actually meant instead of reacting to
                  the worst version of it.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  Do not bring up three old grievances to win one argument, because that turns
                  a small disagreement into a large one. And if you are the one who is upset,
                  say so plainly and early, before the feeling hardens into silence.
                </p>
              </div>
            </div>
          </section>

          {/* Section: Love match */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Compatibility</span>
              </div>
              <h2 id="love-match" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Love match: which signs go well together
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The love horoscope today points to the same rule that every compatibility guide
                uses: signs of the same element get on most easily, because they want the same
                things in roughly the same way. Fire signs, Aries, Leo and Sagittarius, match
                fire and air. Earth signs, Taurus, Virgo and Capricorn, match earth and water.
                Air signs, Gemini, Libra and Aquarius, match air and fire.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Water signs, Cancer, Scorpio and Pisces, match water and earth. The table below
                gives the best match for each sign, and you can check any pair in detail with
                our{' '}
                <a
                  href="/love-compatibility-by-zodiac-sign/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/love-compatibility-by-zodiac-sign/');
                  }}
                  className="text-indigo-600 hover:underline font-semibold"
                >
                  zodiac sign compatibility
                </a>
                {' '}guide. A Sun sign match is a starting point, not a verdict, because real
                compatibility lives in the whole birth chart: the Moon, Venus, Mars, and the
                angles between two people&apos;s placements. This is a full best-match table
                for all 12 signs, and the element rule explains it: same-element pairs are read
                as easiest because they want the same things.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">Best matches for each zodiac sign and why they work</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Best matches</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Why it works</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Aries</td>
                    <td className="px-4 py-2 text-slate-700">Leo, Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Fire with fire: same pace, same passion, same honesty.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Taurus</td>
                    <td className="px-4 py-2 text-slate-700">Virgo, Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Earth with earth: steady, loyal, building something real.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Gemini</td>
                    <td className="px-4 py-2 text-slate-700">Libra, Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Air with air: talk, ideas and freedom to be curious.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Cancer</td>
                    <td className="px-4 py-2 text-slate-700">Scorpio, Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Water with water: deep feeling, loyalty and a safe home.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Leo</td>
                    <td className="px-4 py-2 text-slate-700">Aries, Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Fire with fire: warmth, generosity and pride in each other.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Virgo</td>
                    <td className="px-4 py-2 text-slate-700">Taurus, Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Earth with earth: care, reliability and attention to detail.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Libra</td>
                    <td className="px-4 py-2 text-slate-700">Gemini, Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Air with air: balance, beauty and a true partnership.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Scorpio</td>
                    <td className="px-4 py-2 text-slate-700">Cancer, Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Water with water: trust, depth and complete loyalty.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Aries, Leo</td>
                    <td className="px-4 py-2 text-slate-700">Fire with fire: adventure, optimism and room to grow.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Taurus, Virgo</td>
                    <td className="px-4 py-2 text-slate-700">Earth with earth: patience, commitment and a shared future.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Gemini, Libra</td>
                    <td className="px-4 py-2 text-slate-700">Air with air: ideas, friendship and independence.</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Cancer, Scorpio</td>
                    <td className="px-4 py-2 text-slate-700">Water with water: compassion, imagination and gentle care.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Opposite signs can also attract, because they offer what the other lacks: Aries
                and Libra balance drive with harmony, Taurus and Scorpio balance steadiness
                with depth, Gemini and Sagittarius balance talk with meaning. These pairs take
                more work, because the same difference that attracts can also irritate, but
                they often last when both people respect the difference instead of trying to
                remove it.
              </p>
            </div>
            <figure className="my-8">
              <img
                src={loveHoroscopeCoupleStarsImage}
                alt="A love horoscope scene: a couple under a starry night sky with a crescent moon"
                width="1200"
                height="1800"
                loading="lazy"
                className="w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-2 text-center text-xs text-slate-500">
                The stars the reading is drawn from. The Moon sets the day&apos;s feeling, and
                Venus sets the timing.
              </figcaption>
            </figure>
          </section>

          {/* Section: Tarot love horoscope */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Tarot</span>
              </div>
              <h2 id="tarot-love-horoscope" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Tarot love horoscope
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today can be read with tarot as well as with the planets, and
                the two methods answer different questions. Astrology reads the sky on a given
                day, while tarot reads the cards you draw for one specific question. A tarot
                deck has 78 cards: 22 Major Arcana, which describe big life themes and turning
                points, and 56 Minor Arcana in four suits, Wands, Cups, Swords and Pentacles,
                which describe everyday situations. In love readings the Cups suit, the suit of
                emotions, appears most often, but every suit has something to say about
                romance.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                The most popular love spread is three cards: past, present and future. The past
                card shows what shaped the connection, the present card shows where it stands
                now, and the future card shows where the current pattern leads if nobody
                changes course. The future card is a direction, not a verdict, and a good
                reader says so plainly.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Four cards carry the strongest love signal when they appear upright: The
                Lovers, for a deep mutual connection and a choice of the heart; the Two of
                Cups, for mutual attraction turning into a relationship; the Ten of Cups, for
                family happiness and emotional fulfilment; and the Sun, for joy, openness and a
                relationship that can be shown in public. Tarot cannot tell you what another
                person feels or will do, and it cannot name a date or a person. It gives you a
                structured way to look at your own feelings, patterns and choices, and that is
                where its use lies.
              </p>
            </div>
            <figure className="my-8">
              <img
                src={loveHoroscopeHeartConstellationImage}
                alt="A heart-shaped constellation glowing in a deep indigo sky"
                width="1200"
                height="1600"
                loading="lazy"
                className="w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-2 text-center text-xs text-slate-500">
                A heart among the stars: one sign, one day, one note.
              </figcaption>
            </figure>
          </section>

          {/* Section: Love horoscope in Hindi */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Hindi · Prem Rashifal</span>
              </div>
              <h2 id="love-horoscope-in-hindi" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Love horoscope in Hindi
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today in Hindi is called prem rashifal, and it is the
                relationship section of the daily rashifal. In Hindi the twelve signs are
                called rashis, and the table below gives each sign in English, in Sanskrit,
                and in the common Hindi name, so you can find your sign in either language.
                Vedic readings use the Moon sign, your rashi, which comes from the Moon&apos;s
                position on your birth date, not the Sun sign used in Western horoscopes. If
                your family follows the Vedic system, read the sign that matches your rashi,
                and read the Vedic Moon position for the day, which today is Libra, Tula, at
                sunrise.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full max-w-2xl text-sm border border-slate-200 rounded-2xl overflow-hidden">
                <caption className="sr-only">The twelve zodiac signs in English, Sanskrit and Hindi</caption>
                <thead>
                  <tr className="bg-slate-900 text-white">
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">English sign</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Sanskrit name</th>
                    <th scope="col" className="px-4 py-2.5 text-left font-bold">Common Hindi name</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Aries</td>
                    <td className="px-4 py-2 text-slate-700">Mesha</td>
                    <td className="px-4 py-2 text-slate-700">Mesh</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Taurus</td>
                    <td className="px-4 py-2 text-slate-700">Vrishabha</td>
                    <td className="px-4 py-2 text-slate-700">Vrishabh</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Gemini</td>
                    <td className="px-4 py-2 text-slate-700">Mithuna</td>
                    <td className="px-4 py-2 text-slate-700">Mithun</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Cancer</td>
                    <td className="px-4 py-2 text-slate-700">Karka</td>
                    <td className="px-4 py-2 text-slate-700">Kark</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Leo</td>
                    <td className="px-4 py-2 text-slate-700">Simha</td>
                    <td className="px-4 py-2 text-slate-700">Singh</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Virgo</td>
                    <td className="px-4 py-2 text-slate-700">Kanya</td>
                    <td className="px-4 py-2 text-slate-700">Kanya</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Libra</td>
                    <td className="px-4 py-2 text-slate-700">Tula</td>
                    <td className="px-4 py-2 text-slate-700">Tula</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Scorpio</td>
                    <td className="px-4 py-2 text-slate-700">Vrishchika</td>
                    <td className="px-4 py-2 text-slate-700">Vrishchik</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Sagittarius</td>
                    <td className="px-4 py-2 text-slate-700">Dhanu</td>
                    <td className="px-4 py-2 text-slate-700">Dhanu</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Capricorn</td>
                    <td className="px-4 py-2 text-slate-700">Makara</td>
                    <td className="px-4 py-2 text-slate-700">Makar</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Aquarius</td>
                    <td className="px-4 py-2 text-slate-700">Kumbha</td>
                    <td className="px-4 py-2 text-slate-700">Kumbh</td>
                  </tr>
                  <tr className="border-t border-slate-100 odd:bg-white even:bg-slate-50/60">
                    <td className="px-4 py-2 font-mono text-slate-700">Pisces</td>
                    <td className="px-4 py-2 text-slate-700">Meena</td>
                    <td className="px-4 py-2 text-slate-700">Meen</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A weekly love horoscope in Hindi follows the same system, with one reading for
                the whole week instead of one day. The daily reading changes with the Moon,
                which moves sign every two to three days, while the weekly reading changes with
                the slower planets, mainly Venus and Jupiter. If you read in Hindi, look for
                the rashi name first, then the date, because a reading without a date may be a
                weekly or monthly one reused as a daily one.
              </p>
            </div>
          </section>

          {/* Section: How to tell the best love horoscope from a vague one */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Judging a Reading</span>
              </div>
              <h2 id="best-love-horoscope" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                How to tell the best love horoscope from a vague one
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                The best love horoscope today is the one that names the day, the sky and your
                sign, and then says something specific enough to act on. A vague horoscope
                says things that fit everyone: you will meet someone interesting, or love is in
                the air. That is called a Barnum statement, and it feels true because it is
                general enough to fit any life. A good horoscope is different, and you can judge
                it with four checks.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                First, it is dated, so you know which day it belongs to. Second, it states its
                method, whether it reads the Sun sign, the Moon sign, or a birth chart. Third,
                it names the real sky for that day, the Moon&apos;s sign and phase, Venus and
                the other planets.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fourth, it gives guidance you can act on, a conversation to have or a decision
                to make, instead of a prediction you can only wait for. If a reading fails the
                first three checks, treat it as entertainment, not guidance. If it also asks
                you to pay for a personal reading before it tells you anything specific, that
                is a sign to leave.
              </p>
            </div>
          </section>

          {/* Section: Are love horoscopes accurate? */}
          <section className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-bold mb-3 border border-indigo-200">
                <Moon className="w-3.5 h-3.5 text-indigo-600" />
                <span>Honest Answer</span>
              </div>
              <h2 id="are-love-horoscopes-accurate" className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 font-display tracking-tight">
                Are love horoscopes accurate?
              </h2>
            </div>
            <div className="max-w-3xl space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                A love horoscope today is not a prediction, and that is the honest answer to
                the accuracy question. Astrology has been tested, and the best known test is a
                hard one to ignore. In 1985, Shawn Carlson published a double-blind test of
                astrology in the journal Nature. Twenty-eight astrologers, chosen by their own
                research council, tried to match natal charts to personality profiles.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                They picked the right profile in 40 of 116 trials, which is 34 percent, against
                33 percent by chance, while they had predicted at least 50 percent. Carlson
                wrote that astrology failed to perform at a level better than chance. A 2009
                reanalysis by Suitbert Ertel found a slight, marginally significant advantage
                in the same data, with a p value of .054, and Ertel himself said that did not
                establish astrology. So the evidence is a weak, disputed signal in one small
                study, not a demonstrated effect, and large studies of birth date and
                personality have not recovered the usual zodiac predictions.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                That does not make a love horoscope useless, but it changes what it is for. A
                horoscope is a structured way to pay attention to your relationship, to notice
                a theme, and to have a conversation you might otherwise skip. It works as a
                prompt, not as a forecast.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Read it for the theme, act on the guidance if it fits your life, and judge the
                relationship by what the other person actually does, not by what the stars say
                they will do. That is also why people trust a good love horoscope: not because
                it predicts the future, but because it is honest about what it is, dated,
                built from the real sky, and written so you can check it against your own day.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                That is the honest frame for a love horoscope today: a prompt, not a forecast.
                This section gives the Carlson 1985 test numbers and the Ertel 2009 reanalysis
                together, with the limits of both stated plainly, instead of a one-sided
                verdict.
              </p>
            </div>
          </section>
        </div>

        {/* FAQs */}
        <div className="mt-16">
          <FAQSection faqs={faqs} />
        </div>

        {/* Related Tools & Articles */}
        <div className="mt-16 space-y-12">
          <RelatedTools currentToolId="love-horoscope" onNavigate={onNavigate} />
          <RelatedArticles onNavigate={onNavigate} />
        </div>
      </div>
    </>
  );
};
