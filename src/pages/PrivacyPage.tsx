import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ShieldCheck, Lock } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<Props> = ({ onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 text-slate-700 leading-relaxed text-sm">
      <SEOHead
        title="Privacy Policy | Calculate Love"
        description="How Calculate Love handles your information: calculator entries stay in your browser, no cookies, no analytics, no accounts."
        canonicalPath="/privacy-policy/"
      />

      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Privacy Policy' },
        ]}
        onNavigate={onNavigate}
      />

      <header className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-display mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>
      </header>

      <div className="space-y-6">
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs text-emerald-900 leading-relaxed">
            <strong>Our promise in one line:</strong> everything you type into a calculator on this site stays in your browser. We do not collect it, store it, or send it anywhere.
          </div>
        </div>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">1. What happens to the information you enter</h2>
          <p>
            When you type a name, a birth date, or an answer into a calculator on Calculate Love, the calculation happens in your own browser, on your own device. The information is not sent to our server, not stored in a database, and not shared with anyone. When you close the page, it is gone. We have no way to see what you entered, because it never leaves your device.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">2. Information we do not collect</h2>
          <p>
            We do not collect names, birth dates, quiz answers, calculator results, or match histories. We do not ask you to create an account, and there is no sign-up, login, or profile on this site. We do not collect your email address unless you choose to email us (see section 5).
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">3. Cookies, analytics, and advertising</h2>
          <p>
            This site does not use cookies. It does not run Google Analytics, Google AdSense, Google Tag Manager, Facebook Pixel, or any other analytics or advertising script. There are no tracking scripts on the site. If we ever add analytics or advertising, we will update this policy first and say so here.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">4. Fonts loaded from Google</h2>
          <p>
            The site loads its display fonts from Google Fonts. When a page loads, your browser requests the font files from Google&apos;s servers, and Google may receive your IP address and browser information as part of that request. That request is governed by Google&apos;s privacy policy. We do not use Google Fonts to track you, and we do not receive any information from it.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">5. Contacting us</h2>
          <p>
            The Contact page does not send your message to a server. When you press send, it opens your own email program with a message addressed to calculatelove123@gmail.com, and you send it yourself. If you email us, we will see your email address and whatever you wrote, because you sent it to us. We use that only to reply to you. We do not add your address to a mailing list, and we do not share it.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">6. Links to other websites</h2>
          <p>
            The site links to our profiles on Instagram, Facebook, X, and Pinterest, and to ShareLoveLetters, a site we exchanged a guest post with. When you click one of those links, you leave this site, and that service&apos;s own privacy policy applies. We are not responsible for what those services collect.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">7. Sharing your results</h2>
          <p>
            Some result cards offer a share button. Sharing uses your device&apos;s built-in share menu, or opens WhatsApp with a link to the site. Sharing is your choice, and it happens through those services, not through us. We do not see who you share a result with.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">8. Children&apos;s privacy</h2>
          <p>
            This site is for a general audience. We do not knowingly collect personal information from children, and we do not ask for any information from anyone. Because nothing you type is sent to us, there is nothing for a child to give us. If you are a parent and you have a question, contact us at the address in section 11.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">9. Hosting</h2>
          <p>
            The site is hosted on Cloudflare Pages. Cloudflare, as the hosting provider, may keep server logs and security records as part of running its network. That data is governed by Cloudflare&apos;s privacy policy, not by this one. We do not receive or control it.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">10. Changes to this policy</h2>
          <p>
            If we change how the site handles information, we will update this page and change the &quot;Last updated&quot; date at the top. The new version applies from the day it is posted.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-slate-900 mb-2">11. Contact</h2>
          <p>
            If you have a question about this policy, email{' '}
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
      </div>
    </div>
  );
};
