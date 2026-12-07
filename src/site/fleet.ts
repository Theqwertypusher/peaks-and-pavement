import type { SiteInput } from '../lib/site';
import fourRunner from './assets/fleet/4runner-trd-pro.jpg';
import bronco from './assets/fleet/bronco-badlands.jpg';
import landCruiser from './assets/fleet/land-cruiser.jpg';
import outback from './assets/fleet/outback-wilderness.jpg';
import rivian from './assets/fleet/rivian-r1t.jpg';
import wrangler from './assets/fleet/wrangler-rubicon.jpg';

export const fleet: SiteInput['fleet'] = {
  eyebrow: 'Purpose-engineered specs',
  heading: 'The high-altitude fleet',
  intro:
    'Every vehicle in our Colorado garage is hand-tuned with suspension lifts, winter-compound AT tires, recovery boards, and roof-mounted hardware.',
  vehicles: [
    {
      id: '4runner-trd-pro',
      name: '2024 4Runner TRD Pro',
      series: 'Toyota overlanding series',
      badges: [
        { label: 'True 4x4 lock', tone: 'brand' },
        { label: 'RTT ready', tone: 'neutral' },
      ],
      pricePerDay: 145,
      rating: { score: 4.98, reviews: 114 },
      description:
        'Equipped with 33" Falken Wildpeak AT tires, factory rear differential locker, full underbody skid plates, and optional rooftop tent.',
      photo: {
        src: fourRunner,
        alt: 'Army green 2024 Toyota 4Runner TRD Pro with a roof rack on a snowy mountain pass',
      },
      specs: [
        { label: 'Clearance', value: '9.6 in' },
        { label: 'Drive', value: '4WD Lo' },
        { label: 'Capacity', value: '5 Seats' },
        { label: 'Winter', value: '3PMSF', tone: 'brand' },
      ],
      features: {
        groups: [
          {
            title: 'Safety',
            items: [
              'Adaptive cruise control',
              'All-wheel drive',
              'Backup camera',
              'Blind spot warning',
              'Brake assist',
              'Lane departure warning',
              'Lane keeping assist',
            ],
          },
          { title: 'Convenience', items: ['Keyless entry', 'Toll pass'] },
          {
            title: 'Device connectivity',
            items: ['Android Auto', 'Apple CarPlay', 'AUX input', 'Bluetooth', 'USB charger', 'USB input'],
          },
          {
            title: 'Additional features',
            items: [
              'Must be 21+ to book',
              'Child seat',
              'Heated seats',
              'Ski rack',
              'Sunroof',
              'Mud and snow rated tires',
            ],
          },
        ],
        note: 'Includes CDOT Code 15/16 winter traction compliance & Garmin inReach SOS.',
      },
    },
    {
      id: 'bronco-badlands',
      name: '2024 Bronco Badlands',
      series: 'Rock & trail champion',
      badges: [
        { label: 'Sasquatch 35"', tone: 'accent' },
        { label: 'Dual lockers', tone: 'neutral' },
      ],
      pricePerDay: 160,
      rating: { score: 5, reviews: 92 },
      description:
        'High-clearance Bilstein position-sensitive dampers, electronic sway-bar disconnect, heated seats, and heavy-duty Thule ski racks.',
      photo: { src: bronco, alt: 'Orange 2024 Ford Bronco Badlands on 35-inch mud-terrain tires on a red-dirt trail' },
      specs: [
        { label: 'Clearance', value: '11.5 in' },
        { label: 'G.O.A.T.', value: '7 Modes' },
        { label: 'Capacity', value: '5 Seats' },
        { label: 'Winter', value: 'Studless', tone: 'brand' },
      ],
    },
    {
      id: 'outback-wilderness',
      name: '2024 Outback Wilderness',
      series: 'Colorado mountain native',
      badges: [
        { label: 'Best ski cruiser', tone: 'brand' },
        { label: '26 MPG hwy', tone: 'neutral' },
      ],
      pricePerDay: 98,
      rating: { score: 4.95, reviews: 180 },
      description:
        'Symmetrical All-Wheel Drive with dual-function X-MODE, Yokohama Geolandar A/T tires, and locking aero Yakima ski box.',
      photo: {
        src: outback,
        alt: 'Blue 2024 Subaru Outback Wilderness with a roof cargo box on a snowy mountain road',
      },
      specs: [
        { label: 'Clearance', value: '9.5 in' },
        { label: 'Drivetrain', value: 'Symm AWD' },
        { label: 'Capacity', value: '5 Skis' },
        { label: 'Winter', value: 'Severe AWD', tone: 'brand' },
      ],
    },
    {
      id: 'wrangler-rubicon',
      name: '2024 Wrangler Rubicon',
      series: 'Trail rated icon',
      badges: [
        { label: 'Warn winch', tone: 'brand' },
        { label: 'Tru-Lok', tone: 'neutral' },
      ],
      pricePerDay: 155,
      rating: { score: 4.92, reviews: 88 },
      description:
        'Equipped with 4:1 Rock-Trac HD Full-Time 4WD, Dana 44 axles, front/rear e-lockers, integrated offline trail maps, and cold weather pack.',
      photo: { src: wrangler, alt: '2024 Jeep Wrangler Rubicon parked on a high mountain ridge near Telluride' },
      specs: [
        { label: 'Clearance', value: '10.8 in' },
        { label: 'Crawl', value: '77.2:1' },
        { label: 'Capacity', value: '5 Seats' },
        { label: 'Recovery', value: '10k Winch', tone: 'accent' },
      ],
    },
    {
      id: 'land-cruiser',
      name: '2024 Land Cruiser 1st Ed',
      series: 'Flagship mountain luxury',
      badges: [
        { label: 'Luxury overland', tone: 'accent' },
        { label: 'Full 7-seater', tone: 'neutral' },
      ],
      pricePerDay: 195,
      rating: { score: 5, reviews: 43 },
      description:
        'Multi-Terrain Select, heated & ventilated leather seating, front stabilizer disconnect, heavy-duty roof platform, and 465 lb-ft i-FORCE MAX hybrid torque.',
      photo: { src: landCruiser, alt: 'Two-tone tan 2024 Toyota Land Cruiser First Edition in front of rugged peaks' },
      specs: [
        { label: 'Torque', value: '465 lb-ft' },
        { label: 'Seating', value: '7 Seats' },
        { label: 'Cargo', value: '82 cu ft' },
        { label: 'Safety', value: 'TSS 3.0', tone: 'brand' },
      ],
    },
    {
      id: 'rivian-r1t',
      name: '2024 Rivian R1T Dual AWD',
      series: 'All-electric adventure',
      badges: [
        { label: 'Dual-motor AWD', tone: 'brand' },
        { label: '320 mi range', tone: 'neutral' },
      ],
      pricePerDay: 180,
      rating: { score: 4.97, reviews: 62 },
      description:
        'Air suspension with up to 14.9" ground clearance, weatherproof Gear Tunnel, factory camp kitchen ready, and free RAN supercharging access across I-70.',
      photo: { src: rivian, alt: 'Green 2024 Rivian R1T with its gear tunnel open beside an alpine lake' },
      specs: [
        { label: 'Max lift', value: '14.9 in' },
        { label: 'Range', value: '320 mi' },
        { label: 'Tunnel', value: '11 cu ft' },
        { label: '0-60', value: '3.4 sec', tone: 'accent' },
      ],
    },
  ],
};
