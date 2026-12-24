// ============================================================================
// PLAYGROUND, not canon (branch candidate/pass-page-redesign): four designs of the public site, one bet. Open with ?pg=public-site.
// Each design is one file, app/site-<n>-<name>.jsx, with its own CSS. It takes the place of the home route and draws its own top
// bar; the footer and every other route (sign up, choose a plan, how it works, a game's product page) stay canon's.
// To remove it: delete this file, the site-*.jsx and site-*.css files and assets/site/, and their lines in main.jsx and canon.css.
// ============================================================================
import React from 'react';
import { pgRegister, pgActive, usePgSetting } from './playground.jsx';
import { SiteMembership } from './site-1-membership.jsx';
import { SiteDelveFirst } from './site-2-delve-first.jsx';
import { SiteTheWeek } from './site-3-the-week.jsx';
import { SiteFirstMove } from './site-4-first-move.jsx';

const DESIGNS = { 1: SiteMembership, 2: SiteDelveFirst, 3: SiteTheWeek, 4: SiteFirstMove };
export const publicSiteOn = () => { const d = pgActive(); return !!d && d.id === 'public-site'; };
export const PublicSite = () => { const n = usePgSetting('design') || '1'; const D = DESIGNS[n]; return <D key={n} />; };
export function initPlaygroundPublicSite() {
  pgRegister('public-site', { id: 'public-site', title: 'Public site', settings: [
    { key: 'design', kind: 'concept', label: 'Design', options: [
      { value: '1', label: '1. The membership', state: 'home' }, { value: '2', label: '2. Delve first', state: 'home' },
      { value: '3', label: '3. The week', state: 'home' }, { value: '4', label: '4. The first move', state: 'home' }] }] });
}
