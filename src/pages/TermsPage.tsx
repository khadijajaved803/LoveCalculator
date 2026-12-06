import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface Props {
  onNavigate: (path: string) => void;
}

export const TermsPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 text-slate-700 leading-relaxed text-sm">
      <SEOHead
        title="Terms of Service | Calculate Love"
        description="The terms for using Calculate Love: entertainment and education, permitted use, and limits of liability."
        canonicalPath="/terms/"
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Terms of Service' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display mb-2">
          Terms of Service
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
      </header>

      <div className="space-y-6">
        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">1. Acceptance of these terms</h2>
          <p>
            By using calculatelove.online, you agree to these terms. If you do not agree, please do not use the site.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">2. What this site is for</h2>
          <p>
            Calculate Love provides calculators, quizzes, games, and articles about love, compatibility, astrology, and numerology. Everything here is for entertainment and education. Nothing on the site is a prediction, a guarantee, or professional advice.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">3. Permitted use</h2>
          <p>
            You may use the site for your own personal, non-commercial enjoyment. You must not use it for any unlawful purpose, to harass, threaten, or defame any person, or to misrepresent the site&apos;s content as your own work. You must not try to disrupt the site, scrape it in bulk, or access it in a way that harms other visitors.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">4. Intellectual property</h2>
          <p>
            The articles, designs, brand name, and original content on this site belong to Calculate Love and are protected by copyright law. You may share a link to a page, and you may quote a short passage with credit. You may not copy whole articles, reproduce the site&apos;s design, or use the brand name in a way that suggests an official connection that does not exist.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">5. User content</h2>
          <p>
            There is nothing for you to upload here. The site has no accounts, no profiles, no comments, and no file uploads. Anything you type into a calculator stays in your browser and is not sent to us, so it is not user content we hold.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">6. Third-party links</h2>
          <p>
            The site links to other websites, including our social media profiles and ShareLoveLetters. Those sites have their own terms and policies. We are not responsible for their content or their practices.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">7. No warranties</h2>
          <p>
            The site is provided &quot;as is&quot;, without warranties of any kind. We do not promise that the site will always be available, free of errors, or suitable for any particular purpose.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">8. Limitation of liability</h2>
          <p>
            To the fullest extent allowed by law, Calculate Love and its operators are not liable for any loss, damage, or dispute that results from using the site, including decisions you make based on a calculator result or an article. Read the{' '}
            <a
              href="/disclaimer/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/disclaimer/');
              }}
              className="text-rose-600 underline font-medium"
            >
              Disclaimer
            </a>{' '}
            for the full statement.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">9. Changes to these terms</h2>
          <p>
            We may update these terms from time to time. The updated version will be posted here with a new &quot;Last updated&quot; date, and it applies from the day it is posted. Continuing to use the site after a change means you accept the updated terms.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">10. Contact</h2>
          <p>
            If you have a question about these terms, email{' '}
            <a href="mailto:calculatelove123@gmail.com" className="text-rose-600 underline font-medium">
              calculatelove123@gmail.com
            </a>{' '}
            or use the{' '}
            <a
              href="/contact/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact/');
              }}
              className="text-rose-600 underline font-medium"
            >
              Contact page
            </a>.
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
