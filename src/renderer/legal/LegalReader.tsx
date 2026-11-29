// The privacy policy or the terms, on their own page under Settings (specs 140h, 140i). The text
// is in legal-documents.ts. "On this page" scrolls with buttons: a `#section` link would change
// the route. Outside pages are shown as an address to copy; this page opens nothing.

import { ArrowLeft, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { parseCalendarDate, formatDateAU } from '@shared/dates';
import { bridge } from '../bridge';
import { Button } from '../components/Button';
import { PageToolbar } from '../layout/PageToolbar';
import { routeHref } from '../routes';
import {
  LEGAL_DOCUMENTS,
  LEGAL_PROFILE,
  legalHref,
  type LegalId,
  type LegalLink,
  type LegalSection,
} from './legal-documents';
import '../pages/HelpPage.css';
import './legal.css';

/** `29/11/2026`, or the text as written if it is not a date. */
function showDate(text: string): string {
  const date = parseCalendarDate(text, 'YYYY-MM-DD');
  return date.ok ? formatDateAU(date.value) : text;
}

/** A page outside the app, shown as an address to copy (also used by spec 140t). */
export function LinkLine({ link }: { readonly link: LegalLink }) {
  const [copied, setCopied] = useState<boolean | null>(null);
  const copy = async () => {
    const result = await bridge()['app.copyText']({ text: link.url });
    setCopied(result.ok);
  };
  return (
    <li className="legal__link">
      <span className="legal__link-label">{link.label}</span>
      <span className="legal__link-url">{link.url}</span>
      <Button
        size="small"
        icon={Copy}
        aria-label={`Copy link: ${link.label}`}
        onClick={() => void copy()}
      >
        Copy link
      </Button>
      {copied !== null && (
        <span role="status" className="legal__link-status">
          {copied ? 'Copied. Paste it into your web browser.' : 'The link could not be copied.'}
        </span>
      )}
    </li>
  );
}

function SectionBody({ section }: { readonly section: LegalSection }) {
  return (
    <section
      id={`legal-${section.id}`}
      tabIndex={-1}
      className="help-reader__section legal__section"
    >
      <h3 className="help-reader__heading">{section.heading}</h3>
      {section.paragraphs.map((text, index) => (
        <p key={index} className="help-reader__text">
          {text}
        </p>
      ))}
      {section.bullets && (
        <ul className="legal__bullets">
          {section.bullets.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      )}
      {section.after?.map((text, index) => (
        <p key={index} className="help-reader__text">
          {text}
        </p>
      ))}
      {section.links && (
        <ul className="legal__links" aria-label="Links">
          {section.links.map((link) => (
            <LinkLine key={link.url} link={link} />
          ))}
        </ul>
      )}
    </section>
  );
}

function goTo(id: string) {
  const target = document.getElementById(`legal-${id}`);
  // Focus scrolls it into view, and screen readers start reading there.
  target?.focus();
}

export function LegalReader({ id }: { readonly id: LegalId }) {
  const document_ = LEGAL_DOCUMENTS[id];
  const other = LEGAL_DOCUMENTS[id === 'privacy' ? 'terms' : 'privacy'];
  const profile = LEGAL_PROFILE;
  const surface = useRef<HTMLElement>(null);

  // Focus starts at the document, without scrolling the toolbar out of view.
  useEffect(() => {
    surface.current?.focus({ preventScroll: true });
  }, [id]);

  return (
    <>
      <PageToolbar
        title={document_.title}
        actions={
          <>
            <Button
              icon={ArrowLeft}
              onClick={() => {
                window.location.hash = routeHref('settings');
              }}
            >
              Back to Settings
            </Button>
            <Button
              onClick={() => {
                window.location.hash = legalHref(other.id);
              }}
            >
              {other.title}
            </Button>
          </>
        }
      />
      <article
        ref={surface}
        tabIndex={-1}
        aria-labelledby="legal-title"
        className="page-surface help-surface help-reader legal"
      >
        <header className="legal__header">
          <p className="legal__product">{profile.productName}</p>
          <h2 id="legal-title" className="legal__title">
            {document_.title}
          </h2>
          <p className="help-reader__summary">{document_.summary}</p>
          <dl className="legal__facts">
            <dt>Developer</dt>
            <dd>{profile.developerName}, independent developer</dd>
            <dt>Based in</dt>
            <dd>{profile.country}</dd>
            <dt>Contact</dt>
            <dd className="legal__selectable">{profile.contactEmail}</dd>
            <dt>Version</dt>
            <dd>{profile.version}</dd>
            <dt>Last updated</dt>
            <dd>
              <time dateTime={profile.updatedOn}>{showDate(profile.updatedOn)}</time>
            </dd>
            <dt>Effective</dt>
            <dd>
              {profile.effectiveOn === null
                ? 'Not yet. This is a draft for review.'
                : showDate(profile.effectiveOn)}
            </dd>
          </dl>
          {profile.status === 'draft' && (
            <p role="note" className="legal__draft">
              Draft for review. The wording and the date it takes effect still need approval.
              Reading this page does not mean you have agreed to it.
            </p>
          )}
        </header>
        <nav aria-label="On this page" className="legal__contents">
          <h2 className="help-reader__heading">On this page</h2>
          {document_.parts.map((part) => (
            <div key={part.title ?? 'all'}>
              {part.title !== null && <p className="legal__contents-part">{part.title}</p>}
              <ul className="legal__contents-list">
                {part.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      className="legal__contents-item"
                      onClick={() => {
                        goTo(section.id);
                      }}
                    >
                      {section.heading}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        {document_.parts.map((part) => (
          <div key={part.title ?? 'all'} className="legal__part">
            {part.title !== null && <h2 className="legal__part-title">{part.title}</h2>}
            {part.sections.map((section) => (
              <SectionBody key={section.id} section={section} />
            ))}
          </div>
        ))}
        <footer className="legal__footer">
          These documents are in Settings, Privacy and terms, and work without the internet. They
          are not legal advice. Keep a copy of the version you agreed with your written agreement.
        </footer>
      </article>
    </>
  );
}
