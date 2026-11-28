import { describe, expect, it } from 'vitest';
import {
  LEGAL_DOCUMENTS,
  LEGAL_IDS,
  LEGAL_PROFILE,
  legalHref,
  legalIdFromHash,
  legalMarkdown,
  profileProblem,
} from './legal-documents';

describe('the privacy policy and terms (specs 140h, 140i)', () => {
  it('the profile can be shown as it is', () => {
    expect(profileProblem(LEGAL_PROFILE)).toBeNull();
  });

  it('refuses to publish without approved wording and an effective date', () => {
    const published = { ...LEGAL_PROFILE, status: 'published' as const };
    expect(profileProblem(published)).not.toBeNull();
    expect(profileProblem({ ...published, wordingApproved: true })).not.toBeNull();
    expect(
      profileProblem({ ...published, wordingApproved: true, effectiveOn: '2026-12-01' }),
    ).toBeNull();
    expect(profileProblem({ ...LEGAL_PROFILE, effectiveOn: '2026-12-01' })).not.toBeNull();
  });

  it.each(LEGAL_IDS)('%s: unique section ids, numbered in order', (id) => {
    const sections = LEGAL_DOCUMENTS[id].parts.flatMap((part) => part.sections);
    expect(new Set(sections.map((s) => s.id)).size).toBe(sections.length);
    sections.forEach((section, index) => {
      expect(section.heading.startsWith(`${String(index + 1)}. `)).toBe(true);
      expect(section.paragraphs.length).toBeGreaterThan(0);
    });
  });

  it.each(LEGAL_IDS)('%s: every outside link is https', (id) => {
    const links = LEGAL_DOCUMENTS[id].parts.flatMap((part) =>
      part.sections.flatMap((s) => s.links ?? []),
    );
    for (const link of links) expect(new URL(link.url).protocol).toBe('https:');
  });

  it('the policy names the one Google permission the app asks for', () => {
    expect(legalMarkdown(LEGAL_DOCUMENTS.privacy, LEGAL_PROFILE)).toContain('drive.file');
  });

  it('reads the document from the address', () => {
    expect(legalHref('privacy')).toBe('#/settings/privacy');
    expect(legalIdFromHash('#/settings/terms')).toBe('terms');
    expect(legalIdFromHash('#/settings')).toBeNull();
    expect(legalIdFromHash('#/settings/other')).toBeNull();
    expect(legalIdFromHash('#/help/privacy')).toBeNull();
  });

  it('the review copies in context/legal/ match the app', async () => {
    await expect(legalMarkdown(LEGAL_DOCUMENTS.privacy, LEGAL_PROFILE)).toMatchFileSnapshot(
      '../../../context/legal/privacy-policy.md',
    );
    await expect(legalMarkdown(LEGAL_DOCUMENTS.terms, LEGAL_PROFILE)).toMatchFileSnapshot(
      '../../../context/legal/terms-and-conditions.md',
    );
  });
});
