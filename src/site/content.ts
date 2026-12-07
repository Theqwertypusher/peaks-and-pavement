import { defineSite } from '../lib/site';
import breckenridgeVail from './assets/destinations/breckenridge-vail.jpg';
import redRocks from './assets/destinations/red-rocks.jpg';
import rockyMountainNp from './assets/destinations/rocky-mountain-np.jpg';
import telluride from './assets/destinations/telluride.jpg';
import heroBackground from './assets/hero.jpg';
import host from './assets/host.jpg';
import rentalBackdrop from './assets/rental-backdrop.jpg';
import { fleet } from './fleet';
import { siteUrl } from './url';

export const site = defineSite({
  templateDemo: true,
  business: {
    name: 'Peaks & Pavement',
    tagline: 'Denver Mountain 4x4 Fleet',
    serviceArea: 'Denver, Colorado',
    phone: '(303) 555-7626',
  },
  url: siteUrl,
  seo: {
    title: 'Peaks & Pavement | Denver 4x4 & Overland Rentals',
    description:
      'Snow-rated 4x4s, AWD SUVs and overland rigs for the Colorado high country, with pickup at Denver International Airport, RiNo and Boulder.',
  },
  nav: [
    { label: 'Fleet', href: '#fleet' },
    { label: 'Pick up locations', href: '#locations' },
    { label: 'Contact', href: '#contact' },
    { label: 'About', href: '#about' },
  ],
  hero: {
    status: {
      label: 'Live Colorado pass status:',
      value: 'I-70 / Loveland Pass Code 15 enforced • Traction guaranteed',
    },
    headline: 'Built for the Rockies.',
    headlineAccent: 'Ready for Denver.',
    subheadline:
      'Mountain-ready 4×4s, severe-weather rated AWD SUVs, and fully-equipped expedition rigs. Skip generic airport terminal desks with contactless terminal handoff at Denver International (DIA) or our central RiNo Depot.',
    background: heroBackground,
  },
  fleet,
  destinations: {
    eyebrow: 'Field navigation & destination briefs',
    heading: 'Where will your rig take you?',
    intro:
      'Curated waypoints, required elevation clearances, and seasonal pass telemetry mapped directly for our fleet.',
    items: [
      {
        badge: { label: '12,183 ft summit', tone: 'neutral' },
        distance: '68 miles from Denver',
        title: 'Rocky Mountain National Park',
        body: 'Navigate Trail Ridge Road and Old Fall River Road with confidence through high wind gusts, dramatic hairpin switchbacks, and sudden alpine whiteouts.',
        photo: {
          src: rockyMountainNp,
          alt: 'Trail Ridge Road winding past granite cliffs in Rocky Mountain National Park',
        },
      },
      {
        badge: { label: 'CDOT Code 16 active', tone: 'accent' },
        distance: '82 miles from Denver',
        title: 'Breckenridge & Vail Pass',
        body: "Tackle Colorado's premier winter ski corridor via the I-70 Eisenhower Tunnel with full traction compliance for heavy snow and mountain traffic.",
        photo: { src: breckenridgeVail, alt: 'The Tenmile Range above Vail Pass during a heavy winter snowstorm' },
      },
      {
        badge: { label: 'Scenic foothills', tone: 'neutral' },
        distance: '18 miles from RiNo',
        title: 'Red Rocks & Morrison',
        body: 'Explore the historic sandstone amphitheater and scenic gravel loop trails of the Denver foothills on an effortless Front Range day trip.',
        photo: { src: redRocks, alt: 'Red sandstone monoliths at Red Rocks Park in Morrison at sunrise' },
      },
      {
        badge: { label: 'Extreme high clearance', tone: 'brand' },
        distance: '360 miles expedition',
        title: 'Telluride & San Juans',
        body: 'Conquer the Alpine Loop, Imogene Pass, and Black Bear Pass with true low-range 4×4 capability built for technical high-altitude rock crawling.',
        photo: { src: telluride, alt: 'Jagged San Juan peaks above a turquoise high-altitude lake near Telluride' },
      },
    ],
  },
  comparison: {
    eyebrow: 'The high-country difference',
    heading: 'Why Denver travelers avoid standard airport rental desks',
    intro:
      'Generic corporate rental fleets frequently send visitors up I-70 with bald all-season tires, voided off-pavement insurance clauses, and zero winter recovery gear. We build rigs specifically to conquer Colorado winter laws.',
    columns: {
      topic: 'Expedition standard',
      us: 'Peaks & Pavement',
      them: 'Generic airport desks (Hertz/Avis/Enterprise)',
    },
    rows: [
      {
        topic: 'Tire compound & winter rating',
        us: 'Guaranteed 3PMSF severe snow tires (Wildpeak / KO2)',
        them: 'Worn highway all-seasons (risking $650 CDOT fines)',
      },
      {
        topic: 'Denver Airport (DIA) pickup',
        us: 'Direct curbside terminal handoff or private remote lockbox',
        them: '45-60 min crowded shuttle ride + 1-hour terminal line',
      },
      {
        topic: 'Unpaved trail / off-pavement use',
        us: 'Fully permitted & insured on all BLM, USFS, & alpine trails',
        them: 'Strictly prohibited (violates rental agreement entirely)',
      },
      {
        topic: 'Alpine safety & emergency gear',
        us: 'Garmin inReach SOS, Maxtrax boards, 12V air compressor included',
        them: 'None. Spare tire often missing or space-saver donut',
      },
      {
        topic: 'Ski racks & cargo boxes',
        us: 'Pre-mounted Yakima / Thule boxes ready at pickup',
        them: '$35/day extra fee (if available in stock)',
      },
    ],
  },
  locations: {
    eyebrow: 'Front Range launchpads',
    heading: '3 strategic Denver pick-up locations',
    intro:
      'Whether landing late into DIA or staying in downtown Denver, pick up your rig in minutes and head straight into the high country.',
    hubs: [
      {
        name: 'Denver International Airport (DIA)',
        badge: '24/7 curbside',
        body: 'Terminal West & East garage direct delivery. Scan your phone, unlock the vehicle, and merge onto Pena Blvd in 3 minutes.',
        icon: 'plane',
      },
      {
        name: 'Downtown RiNo Depot',
        badge: 'Gear outpost',
        body: '28th & Walnut St. Full gear fitting warehouse, cooler staging, and trailer hookups prior to your mountain ascent.',
        icon: 'city',
      },
      {
        name: 'Boulder Alpine Station',
        badge: 'Trailside',
        body: 'Pearl Street East Hub. Ideal for Nederland, Brainard Lake, and Rocky Mountain NP backcountry departures.',
        icon: 'mountain',
      },
    ],
    map: { query: 'Denver International Airport, Colorado', title: 'Map of Denver International Airport' },
  },
  contact: {
    eyebrow: 'Never compromise on alpine safety',
    heading: 'Submit your rental request',
    intro:
      'Lock in your winter or backcountry dates today. No upfront payment required to hold your reservation, and free cancellation up to 48 hours before departure.',
    highlights: [
      { icon: 'verified', text: 'Guaranteed 3PMSF severe snow tires & CDOT Code 15/16 compliance' },
      { icon: 'aid', text: 'Garmin inReach SOS & full recovery kit included with every rig' },
    ],
    phonePrompt: 'Need immediate dispatch? Call',
    successMessage:
      'Rental request received! Our Front Range dispatch team will confirm your rig availability shortly.',
    turnstileSiteKey: '1x00000000000000000000AA',
    backdrop: rentalBackdrop,
  },
  about: {
    eyebrow: 'About me',
    heading: 'Meet your host, Scott McGarrigle.',
    paragraphs: [
      "Scott started Peaks & Pavement to give Denver visitors the kind of rig he'd want for his own mountain weekends: properly equipped, winter-ready and handed over without a rental counter queue.",
      "He preps every vehicle in the fleet before it leaves the lot, and he's always happy to talk routes, gear and road conditions before you head up into the high country.",
    ],
    photo: { src: host, alt: 'Scott McGarrigle smiling on a mountain trail at sunset' },
  },
  footer: {
    note: 'Denver, Colorado.',
  },
});
