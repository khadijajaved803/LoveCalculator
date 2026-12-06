import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AlertCircle, HeartHandshake } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const DisclaimerPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 text-slate-700 leading-relaxed text-sm">
      <SEOHead
        title="Disclaimer | Calculate Love"
        description="Calculate Love is for entertainment and self-reflection. Results are not predictions and not professional advice."
        canonicalPath="/disclaimer/"
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Disclaimer' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display mb-2">
          Disclaimer
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
      </header>

      <div className="space-y-6">
        <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-950 leading-relaxed">
            <strong>Entertainment Purpose Only:</strong> The calculators, compatibility scores, FLAMES games, Life Path analyses, and articles on Calculate Love are intended solely for entertainment, playful social sharing, and self-reflection.
          </div>
        </div>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">1. No scientific prediction or guarantee</h2>
          <p>
            No calculator or algorithm can predict whether two people will fall in love, stay happily married, or face conflict. Relationships depend on emotional maturity, shared commitment, empathy, communication, and many other things a calculator cannot measure. No score on this site is a guarantee of anything.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">2. Not professional advice</h2>
          <p>
            Nothing on this site is licensed marital counselling, psychological assessment, medical advice, or financial advice. If you are facing serious relationship problems or mental health distress, please speak to a qualified counsellor, therapist, or doctor. A calculator result is not a substitute for professional help.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">3. Astrology and numerology as cultural frameworks</h2>
          <p>
            Astrological and numerological content on this site is presented as cultural, historical, and philosophical material. It is not scientifically verified, and it is not fatalistic. A chart or a number does not fix your future, and we reject any claim that it makes a marriage or a relationship bound to fail. Read these sections as stories and symbols to reflect on, not as facts about your life.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">4. Results are not a basis for life decisions</h2>
          <p>
            Do not make a decision about dating, marriage, family, work, or money based on a calculator result, a horoscope, or an article on this site. These tools are for fun and reflection. Important decisions deserve real information, real conversation, and, where needed, professional advice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">5. Accuracy of content</h2>
          <p>
            We write our articles carefully and check our facts, but we do not promise that every statement on the site is complete or error free. Content may become outdated, and tools may change. If you find a mistake, tell us through the{' '}
            <a
              href="/contact/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact/');
              }}
              className="text-rose-600 underline font-medium"
            >
              Contact page
            </a>{' '}
            and we will look into it.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">6. User responsibility and limitation of liability</h2>
          <p>
            How you use the site&apos;s content is your responsibility. Treat calculator outputs with a light heart and a sense of humour. Calculate Love accepts no liability for decisions made about personal relationships, dating, or marriage based on the content of this site.
          </p>
        </section>
        <p className="text-center text-xs text-slate-500 mt-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="text-rose-600 font-semibold hover:underline"
          >
            ← Return to the home page
          </a>
        </p>
      </div>
    </div>
  );
};
