import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';

const COLORS = {
  primary: '#8A2BE2',    // Purple standard
  darkPurple: '#6A0DAD', // Deep Purple
  lightPurple: '#E6E6FA', // Light Lilac
  bgLilacCard: '#E0C3FC', // Lighter purple for KYC Card
  white: '#FFFFFF',
  orange: '#FFA500', // Yellow/Orange for stars and progress
  mutedGold: '#EAA94E', // Muted gold for KYC Banner
  textDark: '#333333',
  bubble: 'rgba(138, 43, 226, 0.15)',
  bubbleLilac: 'rgba(216, 191, 248, 0.5)', 
  bgGray: '#f5f5f5',
  navBg: '#A569FD',
  grayButton: '#E0E0E0',
  grayButtonBorder: '#333333',
  grayText: '#999999',
  successGreen: '#4CAF50', 
  errorRed: '#D32F2F',
  // Marketplace Palette
  mpDarkPurple: '#3B0270',
  mpBrightViolet: '#6F00FF',
  mpSoftLavender: '#E9B3FB',
  mpReddishWhite: '#FFF1F1',
};

const COIN_IMAGE_URL = 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/CoinKu-img.png?updatedAt=1761394533363';
const MASCOT_URL = 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/unnamed__1_-removebg-preview.png'; 

// --- Icons (SVGs) ---
const IconWallet = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4" />
    <path d="M4 6v12a2 2 0 0 0 2 2h14v-4" />
    <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z" />
  </svg>
);

const IconHeadset = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2-2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const IconChart = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const IconHome = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color === '#fff' ? 'none' : color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" stroke={color === '#000' ? '#fff' : color} />
  </svg>
);

const IconCard = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <line x1="7" y1="10" x2="10" y2="10" />
    <line x1="7" y1="14" x2="17" y2="14" />
    <line x1="7" y1="18" x2="17" y2="18" />
  </svg>
);

const IconMarketplace = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l2-4h14l2 4" />
    <path d="M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9" />
    <path d="M3 9h18" />
    <path d="M12 12h.01" />
  </svg>
);

const IconInfo = ({ size = 20, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const IconInfoCircle = ({ size = 20, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const IconStar = ({ size = 24, color = COLORS.orange, fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const IconCheck = ({ size = 16, color = COLORS.successGreen }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const IconFaceId = ({ size = 48, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M9 10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H10a1 1 0 0 1-1-1v-1z" />
    <path d="M15 15l-1 1h-4l-1-1" />
  </svg>
);

const IconPaperclip = ({ size = 16, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

const IconImage = ({ size = 16, color = '#5D00B8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const IconLogOut = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

// --- New Icons for E-Wallet Page ---
const IconArrowLeft = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const IconEye = ({ size = 20, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const IconEyeOff = ({ size = 20, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const IconQris = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const IconTransfer = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const IconTopUp = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

const IconHistory = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconMenuGrid = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const IconCopy = ({ size = 14, color = '#333' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const IconArrowUp = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);

// --- New Icons for Marketplace ---

const IconSearch = ({ size = 18, color = '#999' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const IconHeart = ({ size = 24, color = '#fff', fill = 'none' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
  </svg>
);

const IconBell = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
  </svg>
);

const IconMessage = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const IconFeed = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
     <rect x="3" y="3" width="7" height="7"></rect>
     <rect x="14" y="3" width="7" height="7"></rect>
     <rect x="14" y="14" width="7" height="7"></rect>
     <rect x="3" y="14" width="7" height="7"></rect>
  </svg>
);

const IconCart = ({ size = 24, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1"></circle>
    <circle cx="20" cy="21" r="1"></circle>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
  </svg>
);

const IconPlus = ({ size = 16, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const IconMinus = ({ size = 16, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

const IconTrash = ({ size = 20, color = '#D32F2F' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
  </svg>
);

const IconPin = ({ size = 20, color = '#D32F2F' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const IconQrCode = ({ size = 20, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"></rect>
    <rect x="14" y="3" width="7" height="7"></rect>
    <rect x="14" y="14" width="7" height="7"></rect>
    <path d="M3 14h7v7H3z"></path>
  </svg>
);

const IconBank = ({ size = 20, color = '#000' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18"></path>
    <path d="M5 21v-7"></path>
    <path d="M19 21v-7"></path>
    <path d="M9 10a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4z"></path>
    <path d="M12 2l10 5v2H2V7l10-5z"></path>
  </svg>
);

const IconMapPin = ({ size = 32, color = '#D32F2F' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const IconCrosshair = ({ size = 24, color = '#333' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="22" y1="12" x2="18" y2="12" />
    <line x1="6" y1="12" x2="2" y2="12" />
    <line x1="12" y1="6" x2="12" y2="2" />
    <line x1="12" y1="22" x2="12" y2="18" />
  </svg>
);

const IconMap = ({ size = 24, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
    <line x1="8" y1="2" x2="8" y2="18"></line>
    <line x1="16" y1="6" x2="16" y2="22"></line>
  </svg>
);

// Initial Data
const INITIAL_MISSIONS = [
  { id: 1, xp: 10, multiplier: 2, status: 'claimable' },
  { id: 2, xp: 14, multiplier: 4, status: 'claimable' },
  { id: 3, xp: 18, multiplier: 6, status: 'claimable' },
  { id: 4, xp: 22, multiplier: 8, status: 'claimable' },
  { id: 5, xp: 10, multiplier: 2, status: 'claimable' },
  { id: 6, xp: 14, multiplier: 4, status: 'claimable' },
  { id: 7, xp: 18, multiplier: 6, status: 'claimable' },
  { id: 8, xp: 22, multiplier: 8, status: 'claimable' },
  { id: 9, xp: 10, multiplier: 2, status: 'claimable' },
  { id: 10, xp: 14, multiplier: 4, status: 'claimable' },
  { id: 11, xp: 18, multiplier: 6, status: 'claimable' },
  { id: 12, xp: 22, multiplier: 8, status: 'claimable' },
];

const COIN_PER_100_RP = 0.00005000;
const WITHDRAWAL_OPTIONS = [100, 500, 12000, 30000, 50000, 100000];

// Marketplace Data
const MARKETPLACE_PRODUCTS = [
  { 
    id: 1, 
    title: '7artisans 55mm f/1.4 for Sony E-Mount', 
    price: 1740000, 
    img: 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/lens.png?updatedAt=1761394533363', 
    cashback: false,
    description: 'Lensa potret manual yang sangat baik untuk kamera mirrorless Sony E-mount. Memberikan efek bokeh yang halus dengan bukaan f/1.4. Cocok untuk fotografi portrait dan low-light.'
  },
  { 
    id: 2, 
    title: 'PRINTER EPSON L3210 All-in-One', 
    price: 1990000, 
    img: 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/printer.png?updatedAt=1761394533363', 
    cashback: false,
    description: 'Printer multifungsi (Print, Scan, Copy) dengan sistem tangki tinta (EcoTank) yang hemat biaya. Kecepatan cetak tinggi dan kualitas hasil cetak yang tajam.'
  },
  { 
    id: 3, 
    title: 'REXUS K9SE - Rexus Battlefire', 
    price: 155000, 
    img: 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/keyboard.png?updatedAt=1761394533363', 
    cashback: true,
    description: 'Keyboard gaming semi-mekanikal dengan fitur anti-ghosting dan 19 tombol rollover. Dilengkapi dengan lampu LED RGB yang dapat diatur modenya.'
  },
  { 
    id: 4, 
    title: 'Logitech G102 Lightsync Gaming Mouse', 
    price: 250000, 
    img: 'https://ik.imagekit.io/tqu6gzwh8/File%20Image/mouse.png?updatedAt=1761394533363', 
    cashback: false,
    description: 'Mouse gaming entry-level terbaik dengan sensor presisi 8000 DPI. Dilengkapi fitur LIGHTSYNC RGB yang dapat dikustomisasi melalui software G HUB.'
  },
];

const BANK_OPTIONS = [
  { id: 'bca', name: 'Bank BCA', color: '#00529C' },
  { id: 'bni', name: 'Bank BNI', color: '#F15A23' },
  { id: 'bsi', name: 'Bank BSI', color: '#00A39D' },
];

const App = () => {
  // State
  const [isMining, setIsMining] = useState(false);
  const [balance, setBalance] = useState(0.0000000); // Mining Balance
  const [ewalletBalance, setEwalletBalance] = useState(0); // Real E-Wallet Balance (Rp)
  const [showBalance, setShowBalance] = useState(true); 
  const [miningSpeed, setMiningSpeed] = useState(0.5); 
  const [totalMinedToday, setTotalMinedToday] = useState(0.0000000);
  const [lastMinedDate, setLastMinedDate] = useState(new Date().getDate());
  
  // Navigation State
  const [activeTab, setActiveTab] = useState('Home'); // 'XP Booster', 'Home', 'Profile', 'Logout'
  const [viewMode, setViewMode] = useState('menu'); // 'menu' | 'dashboard' | 'kyc_form' | 'ewallet' | 'marketplace' | 'wishlist' | 'cart' | 'product_detail' | 'checkout'
  
  // KYC & User State
  const [kycStatus, setKycStatus] = useState('locked'); // 'locked' | 'eligible' | 'completed'
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState(''); // New State for dynamic message
  const [userProfile, setUserProfile] = useState(null); 
  
  // New KYC Flow States
  const [kycStep, setKycStep] = useState(1); // 1: Upload, 2: PIN, 3: Biometric
  const [kycFiles, setKycFiles] = useState({ ktp: null, selfie: null });
  const [uploadError, setUploadError] = useState('');
  const [kycFullName, setKycFullName] = useState('');
  
  // PIN Setup State
  const [pinSetup, setPinSetup] = useState({ pin: '', confirm: '' });
  const [pinError, setPinError] = useState('');

  // Biometric State
  const [bioState, setBioState] = useState('prep'); // 'prep', 'scanning', 'timeout', 'review'
  const [bioTimer, setBioTimer] = useState(10);
  const bioIntervalRef = useRef(null);
  const videoRef = useRef(null); // Ref for video element
  const streamRef = useRef(null);
  const timerIntervalRef = useRef(null);
  const autoDetectTimeoutRef = useRef(null);

  // Success Modal State
  const [showSuccessKycModal, setShowSuccessKycModal] = useState(false);

  // Verification (Login) State
  const [userPin, setUserPin] = useState(null); // Stores the created PIN
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false); 
  const [showAccessDeniedModal, setShowAccessDeniedModal] = useState(false);
  const [verificationPurpose, setVerificationPurpose] = useState('access_check'); // Only for access check now
  const [inputPin, setInputPin] = useState('');

  // XP Missions State
  const [xpMissions, setXpMissions] = useState(INITIAL_MISSIONS);

  // Modal State
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showXpInfoModal, setShowXpInfoModal] = useState(false);
  const [showDashInfoModal, setShowDashInfoModal] = useState(false);
  const [showProfileInfoModal, setShowProfileInfoModal] = useState(false); // NEW Profile Info Modal State

  // Marketplace State
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutItems, setCheckoutItems] = useState([]); // Array of products for checkout
  const [checkoutSource, setCheckoutSource] = useState('cart'); // 'cart' or 'direct'

  // Payment State
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('ewallet'); // 'ewallet' | 'qris' | 'va'
  const [selectedBank, setSelectedBank] = useState(null);
  const [paymentProcessState, setPaymentProcessState] = useState({ 
      status: 'idle', // 'idle' | 'waiting' | 'success'
      method: null, 
      timer: 0,
      code: '',
      totalAmount: 0
  });

  // Map Picker State
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapCenter, setMapCenter] = useState({ lat: -6.2088, lng: 106.8456 }); // Jakarta
  const [mapDragStart, setMapDragStart] = useState(null);

  // Checkout Form State
  const [checkoutForm, setCheckoutForm] = useState({
      recipientName: '',
      phoneNumber: '',
      address: '',
      coordinates: '-6.2088, 106.8456' // Dummy default
  });

  // Refs for file inputs
  const ktpInputRef = useRef(null);
  const selfieInputRef = useRef(null);

  // --- Logic: Mining & Daily Reset & KYC Check ---
  useEffect(() => {
    let interval = null;

    if (isMining) {
      interval = setInterval(() => {
        const now = new Date();
        const currentDate = now.getDate();

        if (currentDate !== lastMinedDate) {
          setTotalMinedToday(0);
          setLastMinedDate(currentDate);
        }

        const baseIncrement = 0.0000001;
        const speedMultiplier = miningSpeed / 0.5; 
        const actualIncrement = baseIncrement * speedMultiplier;

        setTotalMinedToday(prev => prev + actualIncrement);
        setBalance(prev => {
            const newBalance = prev + actualIncrement;
            // Check KYC Threshold: 0.00005000
            if (newBalance >= 0.00005000 && kycStatus === 'locked') {
                setKycStatus('eligible');
                showToast("Saldo mencukupi! KYC Aktif.");
            }
            return newBalance;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isMining, lastMinedDate, miningSpeed, kycStatus]);

  // Handle Camera Stream Logic based on Bio State
  useEffect(() => {
      let autoDetectTimeout; // Variable for auto-detect timer

      if (bioState === 'scanning') {
          // Attempt to access camera
          const startCamera = async () => {
              try {
                  const stream = await navigator.mediaDevices.getUserMedia({ 
                      video: { facingMode: 'user' } 
                  });
                  if (videoRef.current) {
                      videoRef.current.srcObject = stream;
                  }

                  // --- AUTO-DETECT SIMULATION ---
                  // Automatically trigger success after 3 seconds
                  autoDetectTimeout = setTimeout(() => {
                      clearInterval(bioIntervalRef.current);
                      stopCamera();
                      setBioState('review');
                  }, 3000);

              } catch (err) {
                  console.error("Camera Access Error:", err);
                  alert("Gagal mengakses kamera. Pastikan izin kamera aktif.");
                  setBioState('prep');
              }
          };
          startCamera();

          // Start Timer (Visual & Fallback)
          bioIntervalRef.current = setInterval(() => {
              setBioTimer(prev => {
                  if (prev <= 1) {
                      clearInterval(bioIntervalRef.current);
                      stopCamera();
                      setBioState('timeout');
                      return 0;
                  }
                  return prev - 1;
              });
          }, 1000);

      } else {
          // Cleanup if not scanning
          stopCamera();
          if (bioIntervalRef.current) clearInterval(bioIntervalRef.current);
      }

      return () => {
          stopCamera();
          if (bioIntervalRef.current) clearInterval(bioIntervalRef.current);
          if (autoDetectTimeout) clearTimeout(autoDetectTimeout);
      };
  }, [bioState]);

  // --- Payment Simulation Timer Logic ---
  useEffect(() => {
      let interval;
      if (paymentProcessState.status === 'waiting' && paymentProcessState.timer > 0) {
          interval = setInterval(() => {
              setPaymentProcessState(prev => ({...prev, timer: prev.timer - 1}));
          }, 1000);
      }
      return () => clearInterval(interval);
  }, [paymentProcessState.status, paymentProcessState.timer]);

  // --- Auto-Pay Simulation Logic ---
  useEffect(() => {
      let timeout;
      if (paymentProcessState.status === 'waiting') {
          // 5 Seconds delay then success
          timeout = setTimeout(() => {
              setPaymentProcessState(prev => ({...prev, status: 'success'}));
              showToast("Pembayaran Berhasil!");
              
              // Clean up and redirect after showing success
              setTimeout(() => {
                  if (checkoutSource === 'cart') {
                      setCartItems([]);
                  }
                  setPaymentProcessState({ status: 'idle', method: null, timer: 0, code: '', totalAmount: 0 });
                  setViewMode('marketplace');
              }, 2000); // Wait 2s on success screen
          }, 5000);
      }
      return () => clearTimeout(timeout);
  }, [paymentProcessState.status]);


    const stopCamera = () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    };



  const cleanupTimers = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (autoDetectTimeoutRef.current) {
      clearTimeout(autoDetectTimeoutRef.current);
      autoDetectTimeoutRef.current = null;
    }
  };


  const showToast = (message) => {
      setNotificationMsg(message);
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2000);
  };

  const handleMining = () => {
    setIsMining(true);
  };

  const handleLogout = () => {
      // Direct navigation without confirmation
      setActiveTab('Home');
      setViewMode('menu');
  };

  const handleTabChange = (tabName) => {
    if (tabName === 'Logout') {
        handleLogout();
        return;
    }
    setActiveTab(tabName);
    if (tabName === 'Home') {
      setViewMode('menu'); 
    }
  };

  const handleDashboardClick = () => {
    setViewMode('dashboard');
  };
  
  const handleMarketplaceClick = () => {
    setViewMode('marketplace');
  }

  const handleEWalletClick = () => {
    if (kycStatus !== 'completed') {
        setShowAccessDeniedModal(true);
        return;
    }
    setVerificationPurpose('access_check');
    setInputPin('');
    setShowVerificationModal(true);
  };

  const handleBackToHome = () => {
    setViewMode('menu');
  };

  const handleBackToMarketplace = () => {
    setViewMode('marketplace');
  };

  // --- Logic: KYC Flow ---
  const handleKycClick = () => {
    if (kycStatus === 'eligible') {
        setKycStep(1); // Reset to step 1
        setKycFiles({ ktp: null, selfie: null });
        setKycFullName('');
        setPinSetup({ pin: '', confirm: '' });
        setBioState('prep');
        setViewMode('kyc_form');
    }
  };

  // Step 1: File Upload Logic
  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validation: Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      setUploadError(`File ${type === 'ktp' ? 'KTP' : 'Selfie'} melebihi 5MB`);
      return;
    }

    // Validation: Type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setUploadError('Format file tidak didukung (Gunakan JPG/PNG/PDF)');
      return;
    }

    setUploadError('');
    setKycFiles(prev => ({ ...prev, [type]: file }));
  };

  const handleStep1Submit = () => {
    if (!kycFullName) return alert("Isi nama lengkap");
    if (!kycFiles.ktp || !kycFiles.selfie) return alert("Upload kedua dokumen");
    setKycStep(2);
  };

  // Step 2: PIN Setup Logic
  const handlePinChange = (val, field) => {
    const newState = { ...pinSetup, [field]: val };
    setPinSetup(newState);

    if (field === 'confirm' || (field === 'pin' && newState.confirm)) {
       if (newState.pin !== newState.confirm && newState.confirm.length === 6) {
         setPinError('PIN Konfirmasi tidak sesuai');
       } else {
         setPinError('');
       }
    }
  };

  const handleStep2Submit = () => {
    if (pinSetup.pin.length !== 6) return alert("PIN harus 6 digit");
    if (pinSetup.pin !== pinSetup.confirm) return setPinError("PIN tidak sama");
    setUserPin(pinSetup.pin); // Save the PIN
    setKycStep(3); // Go to Biometric
  };

  // Step 3: Biometric Logic
  const startBioScan = () => {
      setBioState('scanning');
      setBioTimer(10);
  };

  const simulateFaceDetect = () => {
      if (bioState !== 'scanning') return;
      clearInterval(bioIntervalRef.current);
      stopCamera(); // Stop camera to freeze or just proceed
      setBioState('review');
  };

  const handleBioSuccess = () => {
      setKycStatus('completed');
      setUserProfile({
          name: kycFullName,
          id: "ID-" + Math.floor(Math.random() * 900000 + 100000),
          joinDate: new Date().toLocaleDateString('id-ID'),
          kycDate: new Date().toLocaleDateString('id-ID'),
          status: "Terverifikasi"
      });
      setShowSuccessKycModal(true);
      
      // Auto close success modal after 5s
      setTimeout(() => {
          setShowSuccessKycModal(false);
          setViewMode('dashboard');
      }, 5000);
  };

  // --- Logic: E-Wallet Access Check ---
  const handlePinSubmit = () => {
      if (inputPin === userPin) {
          setShowVerificationModal(false);
          setViewMode('ewallet');
      } else {
          alert("PIN Salah! Silahkan coba lagi.");
          setInputPin('');
      }
  };

  const handleWithdrawalRequest = () => {
      setShowWithdrawModal(true);
  };

  const executeWithdrawal = (amountRp) => {
      const requiredCoin = (amountRp / 100) * COIN_PER_100_RP;
      if (balance >= requiredCoin) {
          setBalance(prev => prev - requiredCoin);
          setEwalletBalance(prev => prev + amountRp);
          alert(`Berhasil menarik Rp ${amountRp.toLocaleString('id-ID')} ke E-Wallet!`);
          setShowWithdrawModal(false);
      } else {
          alert("Saldo Coin tidak mencukupi untuk penarikan ini.");
      }
  };

  const handleClaim = (id, multiplier) => {
    setXpMissions(prevMissions => 
      prevMissions.map(mission => 
        mission.id === id ? { ...mission, status: 'done' } : mission
      )
    );
    const speedIncrease = 0.5 * multiplier;
    setMiningSpeed(prevSpeed => {
      const newSpeed = prevSpeed + speedIncrease;
      return parseFloat(newSpeed.toFixed(1)); 
    });
  };

  // Marketplace Logic
  const handleAddToCart = (product) => {
      setCartItems(prev => {
          const existingItem = prev.find(item => item.id === product.id);
          if (existingItem) {
              return prev.map(item => 
                  item.id === product.id 
                  ? { ...item, quantity: item.quantity + 1 } 
                  : item
              );
          } else {
              return [...prev, { ...product, quantity: 1 }];
          }
      });
      showToast("Berhasil masuk keranjang");
  };

  const handleUpdateCartQty = (id, delta) => {
      setCartItems(prev => prev.map(item => {
          if (item.id === id) {
              const newQty = item.quantity + delta;
              if (newQty < 1) return item; // Don't reduce below 1 here, use delete for that
              return { ...item, quantity: newQty };
          }
          return item;
      }));
  };

  const handleRemoveFromCart = (id) => {
      setCartItems(prev => prev.filter(item => item.id !== id));
      showToast("Barang dihapus dari keranjang");
  };

  const handleToggleWishlist = (id) => {
      let isAdded = false;
      setWishlist(prev => {
          if (prev.includes(id)) {
              isAdded = false;
              return prev.filter(itemId => itemId !== id);
          } else {
              isAdded = true;
              return [...prev, id];
          }
      });
      const currentlyInWishlist = wishlist.includes(id);
      if (!currentlyInWishlist) {
          showToast("Berhasil disukai");
      } else {
          showToast("Dihapus dari disukai");
      }
  };

  const handleViewDetail = (product) => {
      setSelectedProduct(product);
      setViewMode('product_detail');
  };

  const handleBuyNowFromWishlist = (product) => {
      setCheckoutSource('direct');
      setCheckoutItems([{...product, quantity: 1}]);
      setViewMode('checkout');
  };
  
  const handleCartCheckout = () => {
      setCheckoutSource('cart');
      setCheckoutItems(cartItems);
      setViewMode('checkout');
  };
  
  const handleAddToCartFromDetail = (product) => {
      handleAddToCart(product);
  }

  // --- Map Picker Logic ---
  const handleMapDragStart = (e) => {
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      setMapDragStart({ x: clientX, y: clientY, originalLat: mapCenter.lat, originalLng: mapCenter.lng });
  };

  const handleMapDrag = (e) => {
      if (!mapDragStart) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      
      const deltaX = clientX - mapDragStart.x;
      const deltaY = clientY - mapDragStart.y;
      
      // Scale factor: 100px = approx 0.01 degree
      const scale = 0.0001;
      
      setMapCenter({
          lat: mapDragStart.originalLat + (deltaY * scale),
          lng: mapDragStart.originalLng - (deltaX * scale)
      });
  };

  const handleMapDragEnd = () => {
      setMapDragStart(null);
  };

  const handleGetCurrentLocation = () => {
      if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition((position) => {
              setMapCenter({
                  lat: position.coords.latitude,
                  lng: position.coords.longitude
              });
          }, (error) => {
              alert("Gagal mendapatkan lokasi: " + error.message);
          });
      } else {
          alert("Geolocation tidak didukung browser ini.");
      }
  };

  const handleConfirmLocation = () => {
      const coordString = `${mapCenter.lat.toFixed(6)}, ${mapCenter.lng.toFixed(6)}`;
      handleCheckoutFormChange('coordinates', coordString);
      setShowMapPicker(false);
  };

  // --- Checkout Logic ---
  const handleCheckoutFormChange = (key, value) => {
      setCheckoutForm(prev => ({...prev, [key]: value}));
  };

  const formatTimer = (seconds) => {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleProcessPayment = () => {
      const { recipientName, phoneNumber, address } = checkoutForm;
      
      if (!recipientName || !phoneNumber || !address) {
          alert("Mohon lengkapi semua data pengiriman.");
          return;
      }
      
      // Simple phone validation
      if (!/^\d{10,13}$/.test(phoneNumber)) {
          alert("Nomor telepon tidak valid (10-13 digit angka).");
          return;
      }

      const total = checkoutItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

      // Payment Logic based on Method
      if (selectedPaymentMethod === 'ewallet') {
          if (ewalletBalance >= total) {
              if (window.confirm(`Konfirmasi pembayaran sebesar Rp ${total.toLocaleString('id-ID')} menggunakan E-Wallet?`)) {
                  setEwalletBalance(prev => prev - total);
                  showToast("Pembayaran Berhasil!");
                  if (checkoutSource === 'cart') {
                      setCartItems([]);
                  }
                  setViewMode('marketplace');
              }
          } else {
              alert("Saldo E-Wallet tidak mencukupi.");
          }
      } else if (selectedPaymentMethod === 'qris') {
          // QRIS Logic
          setPaymentProcessState({
              status: 'waiting',
              method: 'qris',
              timer: 15 * 60, // 15 minutes
              code: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=CoinKuPayment',
              totalAmount: total
          });
      } else if (selectedPaymentMethod === 'va') {
          // Virtual Account Logic
          if (!selectedBank) return alert("Pilih bank terlebih dahulu.");
          
          setPaymentProcessState({
              status: 'waiting',
              method: 'va',
              timer: 30 * 60, // 30 minutes
              code: `8888${phoneNumber}`, // Dummy VA (Prefix + Phone)
              totalAmount: total
          });
      }
  };

  const calculateProgress = () => {
    const totalMissions = xpMissions.length;
    const claimedMissions = xpMissions.filter(m => m.status === 'done').length;
    if (totalMissions === 0) return 0;
    return (claimedMissions / totalMissions) * 100;
  };

  const calculateWithdrawableRp = () => {
      const rawUnits = Math.floor(balance / COIN_PER_100_RP);
      return rawUnits * 100;
  };

  const progressPercentage = calculateProgress();
  const withdrawableRp = calculateWithdrawableRp();

  const renderMissionButton = (mission) => {
    const { status, id, multiplier } = mission;
    if (status === 'claimable') {
      return (
        <button 
          style={{...styles.missionBtn, backgroundColor: COLORS.primary, color: 'white', border: 'none'}}
          onClick={() => handleClaim(id, multiplier)}
        >
          claim
        </button>
      );
    } else if (status === 'done') {
      return (
        <button 
          disabled
          style={{...styles.missionBtn, backgroundColor: 'white', color: COLORS.grayText, border: `1px solid ${COLORS.grayButton}`, cursor: 'default'}}
        >
          claim
        </button>
      );
    } else {
      return (
        <button 
          disabled
          style={{...styles.missionBtn, backgroundColor: '#D9D9D9', color: 'black', border: 'none', cursor: 'default'}}
        >
          claim
        </button>
      );
    }
  };

  const renderStar = (status) => {
    if (status === 'done') return <IconStar size={32} color="#D3D3D3" fill="#D3D3D3" />;
    return <IconStar size={32} color={COLORS.orange} fill={COLORS.orange} />;
  };

  // --- Render Functions for New KYC Flow ---

  const renderKycUploadStep = () => (
      <div style={styles.kycFormCard}>
          <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Nama Lengkap Sesuai KTP</label>
              <input 
                style={styles.textInput}
                value={kycFullName}
                onChange={(e) => setKycFullName(e.target.value)}
                placeholder="Nama Lengkap"
              />
          </div>

          <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Upload KTP (Max 5MB)</label>
              <input 
                 type="file" accept="image/*,.pdf" 
                 ref={ktpInputRef} style={{display: 'none'}} 
                 onChange={(e) => handleFileChange(e, 'ktp')}
              />
              <div style={styles.fileInputMock} onClick={() => ktpInputRef.current.click()}>
                  <div style={styles.fileInputContent}>
                    <IconImage size={16}/>
                    <span style={styles.fileName}>
                        {kycFiles.ktp ? kycFiles.ktp.name : 'Pilih File KTP...'}
                    </span>
                  </div>
                  <IconPaperclip size={18}/>
              </div>
          </div>

           <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Upload Selfie + KTP (Max 5MB)</label>
              <input 
                 type="file" accept="image/*" 
                 ref={selfieInputRef} style={{display: 'none'}} 
                 onChange={(e) => handleFileChange(e, 'selfie')}
              />
              <div style={styles.fileInputMock} onClick={() => selfieInputRef.current.click()}>
                  <div style={styles.fileInputContent}>
                    <IconImage size={16}/>
                    <span style={styles.fileName}>
                        {kycFiles.selfie ? kycFiles.selfie.name : 'Pilih File Selfie...'}
                    </span>
                  </div>
                  <IconPaperclip size={18}/>
              </div>
          </div>
          
          {uploadError && <p style={styles.errorText}>{uploadError}</p>}
          
          <div style={styles.centeredBtnContainer}>
               <button 
                  style={{
                      ...styles.primaryButton, 
                      opacity: (kycFullName && kycFiles.ktp && kycFiles.selfie) ? 1 : 0.5
                  }}
                  disabled={!kycFullName || !kycFiles.ktp || !kycFiles.selfie}
                  onClick={handleStep1Submit}
               >
                  Lanjut untuk merekam Biometrik Wajah ➔
               </button>
          </div>
      </div>
  );

  const renderKycPinStep = () => (
      <div style={styles.kycFormCard}>
          <h3 style={styles.stepTitle}>Atur PIN Keamanan</h3>
          <p style={styles.stepDesc}>Buat 6 digit PIN untuk keamanan E-Wallet Anda.</p>
          
          <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>PIN Baru (6 Angka)</label>
              <input 
                  type="password" maxLength={6}
                  style={{...styles.textInput, textAlign: 'center', letterSpacing: 5, fontSize: 18}}
                  value={pinSetup.pin}
                  onChange={(e) => handlePinChange(e.target.value, 'pin')}
                  placeholder="••••••"
              />
          </div>
          <div style={styles.inputGroup}>
              <label style={styles.inputLabel}>Konfirmasi PIN</label>
              <input 
                  type="password" maxLength={6}
                  style={{...styles.textInput, textAlign: 'center', letterSpacing: 5, fontSize: 18}}
                  value={pinSetup.confirm}
                  onChange={(e) => handlePinChange(e.target.value, 'confirm')}
                  placeholder="••••••"
              />
          </div>
          
          {pinError && <p style={styles.errorText}>{pinError}</p>}

          <div style={styles.centeredBtnContainer}>
               <button 
                  style={{
                      ...styles.primaryButton, 
                      opacity: (pinSetup.pin.length === 6 && pinSetup.pin === pinSetup.confirm) ? 1 : 0.5
                  }}
                  disabled={pinSetup.pin.length !== 6 || pinSetup.pin !== pinSetup.confirm}
                  onClick={handleStep2Submit}
               >
                  Simpan PIN
               </button>
          </div>
      </div>
  );

  const renderKycBiometricStep = () => (
      <div style={styles.kycBioFormCard}>
          <h3 style={styles.stepTitle}>Rekam Biometrik Wajah</h3>
          
          {bioState === 'prep' && (
              <div style={styles.bioContainer}>
                  <div style={styles.bioIconWrapper}><IconFaceId size={60} color={COLORS.primary}/></div>
                  <p style={styles.stepDesc}>Siapkan wajah Anda dalam pencahayaan yang baik.</p>
                  <p style={styles.stepDesc}>Pastikan wajah tidak tertutup aksesoris.</p>
                  <button 
                    style={{...styles.primaryButton, marginTop: 20}}
                    onClick={startBioScan}
                  >
                    Mulai Rekam
                  </button>
              </div>
          )}

          {bioState === 'scanning' && (
              <div style={styles.bioContainer}>
                   {/* REAL CAMERA FEED */}
                   <div style={styles.cameraView} onClick={simulateFaceDetect}>
                       <video 
                         ref={videoRef} 
                         autoPlay 
                         playsInline 
                         muted 
                         style={{
                             width: '100%', 
                             height: '100%', 
                             objectFit: 'cover', 
                             transform: 'scaleX(-1)', // Mirror effect
                             borderRadius: '20px'
                         }} 
                       />
                       <div style={styles.faceOverlay}></div>
                       <p style={styles.cameraOverlayText}>Mendeteksi Wajah... Tahan posisi</p>
                   </div>
                   <p style={styles.timerText}>Waktu tersisa: {bioTimer} detik</p>
                   <p style={{fontSize: 10, color: '#999', marginTop: 5}}>(Pastikan wajah dalam bingkai)</p>
              </div>
          )}

          {bioState === 'timeout' && (
              <div style={styles.bioContainer}>
                  <p style={{...styles.errorText, fontSize: 16, marginBottom: 10}}>Wajah tidak terdeteksi</p>
                  <p style={styles.stepDesc}>Harap posisikan wajah Anda di area yang ditentukan</p>
                  <button 
                    style={{...styles.primaryButton, marginTop: 20}}
                    onClick={startBioScan}
                  >
                    Coba Lagi
                  </button>
              </div>
          )}

          {bioState === 'review' && (
              <div style={styles.bioContainer}>
                  <div style={styles.cameraView}>
                       <img src={MASCOT_URL} alt="Face Capture" style={{width: '100%', height: '100%', objectFit: 'contain'}} />
                  </div>
                  <p style={{marginTop: 10, fontWeight: 'bold'}}>Rekaman Berhasil</p>
                  <div style={{display: 'flex', gap: 10, width: '100%', marginTop: 20}}>
                      <button style={{...styles.secondaryButton, flex: 1}} onClick={startBioScan}>Rekam Ulang</button>
                      <button style={{...styles.primaryButton, flex: 1}} onClick={handleBioSuccess}>Gunakan Rekaman</button>
                  </div>
              </div>
          )}
      </div>
  );

  const renderKycFormPage = () => {
      const isBioStep = kycStep === 3;
      return (
        <div style={isBioStep ? styles.kycPageContainerNoScroll : styles.kycPageContainer}>
            {!isBioStep && (
                <div style={styles.kycTitleContainer}>
                    <h1 style={styles.kycMainTitle}>KYC</h1>
                    <h2 style={styles.kycSubtitle}>(Know You Customer)</h2>
                </div>
            )}

            {!isBioStep && (
                <div style={styles.mascotContainer}>
                    <img src={MASCOT_URL} alt="Mascot" style={styles.mascotImage} />
                </div>
            )}

            {/* Conditional Rendering based on Step */}
            {kycStep === 1 && renderKycUploadStep()}
            {kycStep === 2 && renderKycPinStep()}
            {kycStep === 3 && renderKycBiometricStep()}
            
            {/* Hide decorative bubbles on Bio step to keep it clean */}
            {!isBioStep && (
                <>
                    <div style={{...styles.bubble, ...styles.bubbleTopLeftLilac, top: '10%'}} />
                    <div style={{...styles.bubble, ...styles.bubbleMiddleRightLilac, top: '70%', right: '-100px'}} />
                </>
            )}
        </div>
      );
  };

  // --- E-Wallet & Menu Renderers (Kept same as before but using new states where needed) ---
  const renderEWalletPage = () => (
    <>
       <div style={styles.ewalletHeader}>
        <div style={styles.headerIconLeft} onClick={handleBackToHome}>
          <IconArrowLeft size={24} color="#fff" />
        </div>
        <div style={styles.logoText}>COINKU</div>
        <div style={{width: 24}}></div> 
      </div>

      <div style={styles.greetingSection}>
        <div style={styles.avatarCircle}>
          {userProfile ? (
            <span style={styles.avatarInitial}>{userProfile.name.charAt(0)}</span>
          ) : (
            <img src={MASCOT_URL} alt="Guest" style={styles.avatarImg} />
          )}
        </div>
        <div style={styles.greetingText}>
          {userProfile ? userProfile.name : "Shafia"}
        </div>
      </div>

      <div style={styles.mainCard}>
        <div style={styles.cardHeader}>
          <div style={styles.cardTitle}>E-Wallet by CoinKu</div>
          <IconArrowUp size={16} color="#333" />
        </div>
        <div style={styles.cardAccountRow}>
          <span style={styles.accountNumber}>7066507364</span>
          <IconCopy size={14} color="#666" />
        </div>
        <div style={styles.cardBalanceRow}>
          <div style={styles.balanceText}>
             <span style={{fontSize: 14, fontWeight: 'bold', marginRight: 4}}>Rp</span> 
             {showBalance ? ewalletBalance.toLocaleString('id-ID') : "••••••••••"}
          </div>
          <div onClick={() => setShowBalance(!showBalance)} style={styles.eyeIconWrapper}>
            {showBalance ? <IconEye size={20} color="#000" /> : <IconEyeOff size={20} color="#000" />}
          </div>
        </div>
        <div style={styles.cardBackgroundCurve}></div>
      </div>

      <div style={styles.actionGrid}>
        <div style={styles.actionItem} onClick={() => alert('Transfer')}>
          <div style={{...styles.actionCircle, backgroundColor: '#E0F7FA'}}>
            <IconTransfer size={24} color={COLORS.primary} />
          </div>
          <span style={styles.actionLabel}>Transfer</span>
        </div>
        <div style={styles.actionItem} onClick={() => alert('Bayar & Beli')}>
          <div style={{...styles.actionCircle, backgroundColor: '#FFF3E0'}}>
             <IconTopUp size={24} color={COLORS.orange} />
          </div>
          <span style={styles.actionLabel}>Bayar & Beli</span>
        </div>
        <div style={styles.actionItem} onClick={() => alert('QRIS')}>
          <div style={{...styles.actionCircle, backgroundColor: '#E8EAF6'}}>
            <IconQris size={24} color="#3F51B5" />
          </div>
          <span style={styles.actionLabel}>QRIS</span>
        </div>
        <div style={styles.actionItem} onClick={() => alert('Berbagi')}>
           <div style={{...styles.actionCircle, backgroundColor: '#FCE4EC'}}>
             <IconHistory size={24} color="#E91E63" />
           </div>
           <span style={styles.actionLabel}>Berbagi</span>
        </div>
        <div style={styles.actionItem}>
           <div style={{...styles.actionCircle, backgroundColor: '#E0F2F1'}}>
             <IconMenuGrid size={24} color="#009688" />
           </div>
           <span style={styles.actionLabel}>Menu</span>
        </div>
      </div>

      <div style={styles.sectionHeader}>
        <div style={styles.sectionTitle}>E-Wallet</div>
        <div style={styles.sectionLink}>Atur</div>
      </div>
      
      <div style={styles.walletScroll}>
        <div style={styles.walletCard}>
          <div style={{...styles.walletIconCircle, backgroundColor: '#FFEBEE'}}>
            <IconWallet size={24} color="#D32F2F" />
          </div>
          <div style={styles.walletInfo}>
            <div style={styles.walletName}>E-Wallet pilihanmu</div>
            <div style={styles.walletBalance}>Rp 486.000</div>
          </div>
        </div>
        <div style={styles.walletCard}>
          <div style={{...styles.walletIconCircle, backgroundColor: '#E3F2FD'}}>
            <IconWallet size={24} color="#1976D2" />
          </div>
          <div style={styles.walletInfo}>
            <div style={styles.walletName}>E-Wallet p...</div>
            <div style={styles.walletBalance}>Rp 142.00</div>
          </div>
        </div>
      </div>

      <div style={styles.sectionHeader}>
        <div style={styles.sectionTitle}>Favorit</div>
        <div style={styles.sectionLink}>Lihat Semua</div>
      </div>
      <div style={styles.favoriteList}>
         <div style={styles.favoriteItem}>
            <div style={styles.favAvatar}>FN</div>
            <span style={styles.favName}>Fitria Nuraini</span>
         </div>
      </div>
      <div style={{margin: '20px 20px 0'}}>
        <button 
          style={{...styles.miningButton, width: '100%', backgroundColor: isMining ? '#ccc' : COLORS.primary, transform: isMining ? 'scale(0.98)' : 'scale(1)', fontSize: '14px', padding: '12px'}}
          onClick={handleMining}
          disabled={isMining}
        >
          {isMining ? 'Mining Berjalan...' : 'Start Mining'}
        </button>
      </div>
    </>
  );

  const renderWishlistPage = () => {
      const likedProducts = MARKETPLACE_PRODUCTS.filter(p => wishlist.includes(p.id));
      return (
          <div style={styles.mpContainer}>
              <div style={{...styles.mpHeader, paddingBottom: 20}}>
                  <div style={styles.headerIconLeft} onClick={handleBackToMarketplace}>
                      <IconArrowLeft size={24} color="#fff" />
                  </div>
                  <div style={{color: 'white', fontWeight: 'bold', fontSize: 18}}>Disukai ({likedProducts.length})</div>
                  <div style={{width: 24}}></div>
              </div>
              <div style={{padding: 20}}>
                  {likedProducts.length > 0 ? (
                      <div style={styles.mpProductGrid}>
                          {likedProducts.map((prod) => (
                              <div key={prod.id} style={styles.mpProductCard}>
                                  <div style={{...styles.mpProductImgWrapper, cursor: 'pointer'}} onClick={() => handleViewDetail(prod)}>
                                      <img src={prod.img} alt={prod.title} style={styles.mpProductImg} />
                                      <div 
                                        style={styles.mpLoveIconOverlay}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleToggleWishlist(prod.id);
                                        }}
                                      >
                                          <IconHeart size={16} color={COLORS.errorRed} fill={COLORS.errorRed} />
                                      </div>
                                  </div>
                                  <div style={styles.mpProductInfo}>
                                      <div style={styles.mpProductTitle}>{prod.title}</div>
                                      <div style={styles.mpProductPrice}>Rp {prod.price.toLocaleString('id-ID')}</div>
                                      
                                      {/* Action Buttons for Wishlist */}
                                      <div style={{display: 'flex', gap: 8, marginTop: 10}}>
                                          <button 
                                            style={styles.wishlistBuyBtn}
                                            onClick={() => handleBuyNowFromWishlist(prod)}
                                          >
                                            Beli Sekarang
                                          </button>
                                          <button 
                                            style={styles.wishlistDetailBtn}
                                            onClick={() => handleViewDetail(prod)}
                                          >
                                            Detail
                                          </button>
                                      </div>
                                  </div>
                              </div>
                          ))}
                      </div>
                  ) : (
                      <div style={{textAlign: 'center', marginTop: 50, color: '#999'}}>
                          <p>Belum ada produk yang disukai.</p>
                      </div>
                  )}
              </div>
          </div>
      );
  };

  const renderCartPage = () => {
      const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      return (
          <div style={styles.mpContainer}>
              <div style={{...styles.mpHeader, paddingBottom: 20}}>
                  <div style={styles.headerIconLeft} onClick={handleBackToMarketplace}>
                      <IconArrowLeft size={24} color="#fff" />
                  </div>
                  <div style={{color: 'white', fontWeight: 'bold', fontSize: 18}}>Keranjang ({cartItems.length})</div>
                  <div style={{width: 24}}></div>
              </div>
              <div style={{padding: 20}}>
                  {cartItems.length > 0 ? (
                      <div style={{display: 'flex', flexDirection: 'column', gap: 15, paddingBottom: 100}}>
                          {cartItems.map((prod, index) => (
                              <div key={index} style={{backgroundColor: 'white', padding: 15, borderRadius: 10, display: 'flex', gap: 15, alignItems: 'center', position: 'relative'}}>
                                  <img src={prod.img} style={{width: 60, height: 60, objectFit: 'cover', borderRadius: 8, backgroundColor: '#f0f0f0'}} />
                                  <div style={{flex: 1}}>
                                      <div style={{fontWeight: 'bold', fontSize: 14}}>{prod.title}</div>
                                      <div style={{color: COLORS.primary, fontWeight: 'bold', marginTop: 5}}>Rp {prod.price.toLocaleString('id-ID')}</div>
                                      
                                      {/* Quantity Controls */}
                                      <div style={styles.cartQtyRow}>
                                          <div style={styles.qtyBtn} onClick={() => handleUpdateCartQty(prod.id, -1)}>
                                              <IconMinus size={12} color="#000" />
                                          </div>
                                          <span style={{fontWeight: 'bold', fontSize: 14}}>{prod.quantity}</span>
                                          <div style={styles.qtyBtn} onClick={() => handleUpdateCartQty(prod.id, 1)}>
                                              <IconPlus size={12} color="#000" />
                                          </div>
                                      </div>
                                  </div>
                                  {/* Delete Button */}
                                  <div style={styles.cartRemoveBtn} onClick={() => handleRemoveFromCart(prod.id)}>
                                      <IconTrash size={18} color="#D32F2F" />
                                  </div>
                              </div>
                          ))}
                          <div style={{marginTop: 20, padding: 15, backgroundColor: 'white', borderRadius: 10}}>
                              <div style={{display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: 16}}>
                                  <span>Total</span>
                                  <span>Rp {cartTotal.toLocaleString('id-ID')}</span>
                              </div>
                              <button 
                                style={{...styles.primaryButton, marginTop: 15}}
                                onClick={handleCartCheckout}
                              >
                                Checkout
                              </button>
                          </div>
                      </div>
                  ) : (
                      <div style={{textAlign: 'center', marginTop: 50, color: '#999'}}>
                          <p>Keranjang masih kosong.</p>
                      </div>
                  )}
              </div>
          </div>
      );
  };

  const renderPaymentProcessingModal = () => {
      if (paymentProcessState.status === 'idle') return null;

      const isSuccess = paymentProcessState.status === 'success';
      const isQRIS = paymentProcessState.method === 'qris';

      return (
          <div style={styles.modalOverlay}>
              <div style={{...styles.modalContent, width: '90%', maxWidth: '380px', alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
                  
                  {isSuccess ? (
                      <>
                          <div style={{marginBottom: 15, backgroundColor: COLORS.successGreen, borderRadius: '50%', padding: 15}}>
                              <IconCheck size={50} color="white" />
                          </div>
                          <h3 style={{...styles.modalTitle, color: COLORS.successGreen}}>Pembayaran Berhasil!</h3>
                          <p style={{textAlign: 'center', color: '#666', fontSize: 14}}>
                              Transaksi Anda telah berhasil diproses.
                          </p>
                      </>
                  ) : (
                      <>
                          <h3 style={styles.modalTitle}>{isQRIS ? 'Scan QRIS' : 'Transfer Virtual Account'}</h3>
                          
                          {/* Timer */}
                          <div style={{backgroundColor: '#FFF3E0', padding: '8px 15px', borderRadius: 20, marginBottom: 20}}>
                              <span style={{color: COLORS.orange, fontWeight: 'bold', fontSize: 14}}>
                                  Selesaikan dalam {formatTimer(paymentProcessState.timer)}
                              </span>
                          </div>

                          <div style={{width: '100%', backgroundColor: '#f9f9f9', padding: 20, borderRadius: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20}}>
                              <div style={{marginBottom: 10, fontWeight: 'bold', fontSize: 18}}>
                                  Rp {paymentProcessState.totalAmount.toLocaleString('id-ID')}
                              </div>
                              
                              {isQRIS ? (
                                  <div style={{backgroundColor: 'white', padding: 10, borderRadius: 8}}>
                                      <img src={paymentProcessState.code} alt="QRIS Code" style={{width: 180, height: 180}} />
                                  </div>
                              ) : (
                                  <div style={{textAlign: 'center', width: '100%'}}>
                                      <div style={{fontSize: 12, color: '#666', marginBottom: 5}}>Nomor Virtual Account</div>
                                      <div style={{fontSize: 24, fontWeight: 'bold', letterSpacing: 2, color: COLORS.primary, marginBottom: 10}}>
                                          {paymentProcessState.code}
                                      </div>
                                      <div style={{fontSize: 12, color: '#999'}}>
                                          {selectedBank ? BANK_OPTIONS.find(b => b.id === selectedBank)?.name : 'Bank Transfer'}
                                      </div>
                                  </div>
                              )}
                          </div>

                          <p style={{textAlign: 'center', fontSize: 12, color: '#999'}}>
                              Menunggu pembayaran Anda...<br/>(Simulasi: Otomatis sukses dalam 5 detik)
                          </p>
                      </>
                  )}
              </div>
          </div>
      );
  };

  const renderMapPickerModal = () => {
      if (!showMapPicker) return null;

      return (
          <div style={styles.modalOverlay}>
              <div style={{...styles.modalContent, width: '100%', height: '100%', maxWidth: 'none', padding: 0, borderRadius: 0, display: 'flex', flexDirection: 'column'}}>
                  <div style={styles.productDetailHeader}>
                      <div style={styles.headerIconLeft} onClick={() => setShowMapPicker(false)}>
                          <IconArrowLeft size={24} color="#000" />
                      </div>
                      <div style={{fontWeight: 'bold', fontSize: 16}}>Pilih Lokasi</div>
                      <div style={{width: 24}}></div>
                  </div>
                  
                  <div 
                    style={styles.mapContainer}
                    onMouseDown={handleMapDragStart}
                    onMouseMove={handleMapDrag}
                    onMouseUp={handleMapDragEnd}
                    onMouseLeave={handleMapDragEnd}
                    onTouchStart={handleMapDragStart}
                    onTouchMove={handleMapDrag}
                    onTouchEnd={handleMapDragEnd}
                  >
                      {/* Simulated Map Background */}
                      <div style={{
                          ...styles.mapBackground,
                          backgroundPosition: `${(mapCenter.lng % 1) * 1000}px ${(mapCenter.lat % 1) * 1000}px`
                      }}></div>
                      
                      {/* Center Pin */}
                      <div style={styles.mapPin}>
                          <IconMapPin size={40} color={COLORS.errorRed} />
                      </div>

                      {/* Controls */}
                      <div style={styles.mapControls}>
                          <div style={styles.mapCoordBox}>
                              <div style={{fontSize: 10, color: '#666'}}>Koordinat Terpilih</div>
                              <div style={{fontWeight: 'bold', fontSize: 12}}>{mapCenter.lat.toFixed(6)}, {mapCenter.lng.toFixed(6)}</div>
                          </div>
                          
                          <div style={styles.mapBtnGroup}>
                              <button style={styles.mapLocateBtn} onClick={handleGetCurrentLocation}>
                                  <IconCrosshair size={20} />
                                  <span style={{marginLeft: 5}}>Lokasi Saya</span>
                              </button>
                              <button style={styles.mapConfirmBtn} onClick={handleConfirmLocation}>
                                  Pilih Lokasi Ini
                              </button>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      );
  };

  const renderCheckoutPage = () => {
      const isKycVerified = kycStatus === 'completed';
      const totalAmount = checkoutItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

      return (
          <div style={{...styles.mpContainer, backgroundColor: '#f9f9f9', paddingBottom: 0}}>
               {/* Checkout Header */}
              <div style={styles.productDetailHeader}>
                  <div style={styles.headerIconLeft} onClick={() => setViewMode(checkoutSource === 'direct' ? 'product_detail' : 'cart')}>
                      <IconArrowLeft size={24} color="#000" />
                  </div>
                  <div style={{fontWeight: 'bold', fontSize: 16}}>Checkout</div>
                  <div style={{width: 24}}></div>
              </div>

              <div className="hide-scrollbar" style={{padding: 20, overflowY: 'auto', height: 'calc(100vh - 60px)'}}>
                  
                  {/* Address Section */}
                  <div style={styles.checkoutSection}>
                      <h3 style={styles.checkoutTitle}>Alamat Pengiriman</h3>
                      <div style={styles.inputGroup}>
                          <label style={styles.inputLabel}>Nama Penerima</label>
                          <input 
                            style={styles.textInput} 
                            placeholder="Nama Lengkap" 
                            value={checkoutForm.recipientName}
                            onChange={(e) => handleCheckoutFormChange('recipientName', e.target.value)}
                          />
                      </div>
                      <div style={styles.inputGroup}>
                          <label style={styles.inputLabel}>Nomor Telepon</label>
                          <input 
                            style={styles.textInput} 
                            placeholder="08xxxxxxxxxx" 
                            type="tel"
                            value={checkoutForm.phoneNumber}
                            onChange={(e) => handleCheckoutFormChange('phoneNumber', e.target.value)}
                          />
                      </div>
                      <div style={styles.inputGroup}>
                          <label style={styles.inputLabel}>Alamat Lengkap</label>
                          <textarea 
                             style={{...styles.textInput, height: 80, resize: 'none'}} 
                             placeholder="Jalan, Nomor Rumah, RT/RW, Kelurahan, Kecamatan"
                             value={checkoutForm.address}
                             onChange={(e) => handleCheckoutFormChange('address', e.target.value)}
                          />
                      </div>
                      
                      {/* Maps Integration */}
                      <div style={styles.inputGroup}>
                          <div style={{display: 'flex', alignItems: 'center', gap: 5, marginBottom: 6}}>
                              <label style={{...styles.inputLabel, marginBottom: 0}}>Titik Lokasi (Maps)</label>
                              <div onClick={() => alert("Fitur Maps akan menampilkan lokasi terkini user untuk akurasi pengiriman.")} style={{cursor: 'pointer'}}>
                                  <IconInfoCircle size={14} color="#999" />
                              </div>
                          </div>
                          
                          <div style={styles.mapsContainer}>
                              <div style={{display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10}}>
                                  <IconMapPin size={24} color={COLORS.errorRed} />
                                  <div style={{flex: 1}}>
                                      <div style={{fontSize: 12, fontWeight: 'bold', color: '#333'}}>Koordinat Terpilih</div>
                                      <div style={{fontSize: 11, color: '#666'}}>{checkoutForm.coordinates}</div>
                                  </div>
                                  <a 
                                    href={`https://www.google.com/maps/search/?api=1&query=${checkoutForm.coordinates}`} 
                                    target="_blank" 
                                    rel="noreferrer"
                                    style={{textDecoration: 'none'}}
                                  >
                                      <div style={{backgroundColor: '#E3F2FD', padding: 6, borderRadius: 6}}>
                                          <IconMap size={18} color="#1976D2" />
                                      </div>
                                  </a>
                              </div>
                              <button 
                                style={styles.openMapBtn}
                                onClick={() => setShowMapPicker(true)}
                              >
                                  Pilih Lokasi di Peta
                              </button>
                          </div>
                      </div>
                  </div>

                  {/* Items Summary */}
                  <div style={styles.checkoutSection}>
                      <h3 style={styles.checkoutTitle}>Ringkasan Pesanan</h3>
                      {checkoutItems.map((item, idx) => (
                          <div key={idx} style={{display: 'flex', gap: 10, marginBottom: 10, borderBottom: '1px solid #eee', paddingBottom: 10}}>
                              <img src={item.img} style={{width: 50, height: 50, borderRadius: 5, objectFit: 'cover'}} />
                              <div style={{flex: 1}}>
                                  <div style={{fontSize: 12, fontWeight: 'bold'}}>{item.title}</div>
                                  <div style={{fontSize: 11, color: '#666'}}>{item.quantity} x Rp {item.price.toLocaleString('id-ID')}</div>
                              </div>
                              <div style={{fontSize: 12, fontWeight: 'bold'}}>Rp {(item.price * item.quantity).toLocaleString('id-ID')}</div>
                          </div>
                      ))}
                      <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontWeight: 'bold'}}>
                          <span>Total Tagihan</span>
                          <span style={{color: COLORS.primary}}>Rp {totalAmount.toLocaleString('id-ID')}</span>
                      </div>
                  </div>

                  {/* Payment Method */}
                  <div style={styles.checkoutSection}>
                      <h3 style={styles.checkoutTitle}>Metode Pembayaran</h3>
                      
                      {/* E-Wallet Option */}
                      <div 
                        style={{
                            ...styles.paymentOption, 
                            borderColor: selectedPaymentMethod === 'ewallet' ? COLORS.primary : '#eee',
                            backgroundColor: selectedPaymentMethod === 'ewallet' ? '#F3E5F5' : '#fff',
                            opacity: isKycVerified ? 1 : 0.6
                        }}
                        onClick={() => isKycVerified && setSelectedPaymentMethod('ewallet')}
                      >
                          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                              <div style={{width: 16, height: 16, borderRadius: '50%', border: `4px solid ${selectedPaymentMethod === 'ewallet' ? COLORS.primary : '#ccc'}`}}></div>
                              <div>
                                  <div style={{fontWeight: 'bold', fontSize: 14}}>Saldo E-Wallet</div>
                                  <div style={{fontSize: 11, color: '#666'}}>Saldo: Rp {ewalletBalance.toLocaleString('id-ID')}</div>
                              </div>
                          </div>
                          <div onClick={(e) => { e.stopPropagation(); alert("Gunakan saldo E-Wallet Anda untuk pembayaran instan. Pastikan KYC Anda sudah Terverifikasi."); }} style={{cursor: 'pointer', padding: 5}}>
                              <IconInfoCircle size={16} color="#666" />
                          </div>
                      </div>
                      {!isKycVerified && (
                          <div style={{fontSize: 10, color: COLORS.errorRed, marginTop: 5, fontStyle: 'italic', marginBottom: 10}}>
                              *Verifikasi KYC diperlukan untuk menggunakan metode pembayaran ini.
                          </div>
                      )}

                      {/* QRIS Option */}
                      <div 
                        style={{
                            ...styles.paymentOption, 
                            marginTop: 10,
                            borderColor: selectedPaymentMethod === 'qris' ? COLORS.primary : '#eee',
                            backgroundColor: selectedPaymentMethod === 'qris' ? '#F3E5F5' : '#fff',
                        }}
                        onClick={() => setSelectedPaymentMethod('qris')}
                      >
                          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                              <div style={{width: 16, height: 16, borderRadius: '50%', border: `4px solid ${selectedPaymentMethod === 'qris' ? COLORS.primary : '#ccc'}`}}></div>
                              <div>
                                  <div style={{fontWeight: 'bold', fontSize: 14}}>QRIS</div>
                                  <div style={{fontSize: 11, color: '#666'}}>Scan QR Code untuk pembayaran instan</div>
                              </div>
                          </div>
                          <IconQrCode size={20} color="#333"/>
                      </div>

                      {/* Bank Transfer (VA) Option */}
                      <div 
                        style={{
                            ...styles.paymentOption, 
                            marginTop: 10,
                            borderColor: selectedPaymentMethod === 'va' ? COLORS.primary : '#eee',
                            backgroundColor: selectedPaymentMethod === 'va' ? '#F3E5F5' : '#fff',
                            flexDirection: 'column',
                            alignItems: 'flex-start'
                        }}
                        onClick={() => setSelectedPaymentMethod('va')}
                      >
                          <div style={{display: 'flex', alignItems: 'center', gap: 10, width: '100%', marginBottom: selectedPaymentMethod === 'va' ? 10 : 0}}>
                              <div style={{width: 16, height: 16, borderRadius: '50%', border: `4px solid ${selectedPaymentMethod === 'va' ? COLORS.primary : '#ccc'}`}}></div>
                              <div style={{flex: 1}}>
                                  <div style={{fontWeight: 'bold', fontSize: 14}}>Transfer Bank (Virtual Account)</div>
                                  <div style={{fontSize: 11, color: '#666'}}>Pilih bank untuk mendapatkan nomor VA</div>
                              </div>
                              <IconBank size={20} color="#333"/>
                          </div>
                          
                          {/* Bank Selection Dropdown (Visible only if VA selected) */}
                          {selectedPaymentMethod === 'va' && (
                              <div style={{width: '100%', display: 'flex', gap: 10, marginTop: 5}}>
                                  {BANK_OPTIONS.map(bank => (
                                      <div 
                                        key={bank.id}
                                        style={{
                                            flex: 1, 
                                            padding: 8, 
                                            borderRadius: 6, 
                                            border: `1px solid ${selectedBank === bank.id ? bank.color : '#ccc'}`,
                                            backgroundColor: selectedBank === bank.id ? 'white' : '#f9f9f9',
                                            textAlign: 'center',
                                            fontSize: 12,
                                            fontWeight: 'bold',
                                            color: selectedBank === bank.id ? bank.color : '#666',
                                            cursor: 'pointer'
                                        }}
                                        onClick={(e) => { e.stopPropagation(); setSelectedBank(bank.id); }}
                                      >
                                          {bank.name}
                                      </div>
                                  ))}
                              </div>
                          )}
                      </div>

                  </div>
                  
                  <button 
                      style={{
                          ...styles.primaryButton, 
                          marginTop: 20, 
                          backgroundColor: COLORS.primary,
                          cursor: 'pointer',
                          opacity: (selectedPaymentMethod === 'ewallet' && !isKycVerified) || (selectedPaymentMethod === 'va' && !selectedBank) ? 0.5 : 1
                      }}
                      onClick={handleProcessPayment}
                      disabled={(selectedPaymentMethod === 'ewallet' && !isKycVerified) || (selectedPaymentMethod === 'va' && !selectedBank)}
                  >
                      Bayar Sekarang
                  </button>
                  <div style={{height: 50}}></div>
              </div>
              
              {/* Render Payment Processing Modal Over Everything if Active */}
              {renderPaymentProcessingModal()}
              {/* Render Map Picker Modal */}
              {renderMapPickerModal()}
          </div>
      );
  };

  const renderProductDetailPage = () => {
      if (!selectedProduct) return null;
      return (
          <div style={{
              ...styles.mpContainer, 
              backgroundColor: 'white', 
              height: '100vh', 
              display: 'flex', 
              flexDirection: 'column',
              paddingBottom: 0 // Override default padding
          }}>
              {/* Header - Fixed */}
              <div style={styles.productDetailHeader}>
                  <div style={styles.headerIconLeft} onClick={() => setViewMode('marketplace')}>
                      <IconArrowLeft size={24} color="#000" />
                  </div>
                  <div style={{fontWeight: 'bold', fontSize: 16}}>Detail Produk</div>
                  <div style={{width: 24}}></div>
              </div>

              {/* Scrollable Content */}
              <div className="hide-scrollbar" style={{flex: 1, overflowY: 'auto', paddingBottom: 80}}>
                  <div style={styles.productDetailImageContainer}>
                      <img src={selectedProduct.img} alt={selectedProduct.title} style={styles.productDetailImage} />
                  </div>
                  <div style={{padding: 20}}>
                      <div style={{fontSize: 22, fontWeight: 'bold', color: COLORS.primary, marginBottom: 10}}>
                          Rp {selectedProduct.price.toLocaleString('id-ID')}
                      </div>
                      <h1 style={{fontSize: 18, fontWeight: 'bold', marginBottom: 15, lineHeight: 1.4}}>
                          {selectedProduct.title}
                      </h1>
                      <div style={{height: 1, backgroundColor: '#eee', marginBottom: 20}}></div>
                      <h3 style={{fontSize: 14, fontWeight: 'bold', marginBottom: 8}}>Deskripsi Produk</h3>
                      <p style={{fontSize: 14, color: '#555', lineHeight: 1.6}}>
                          {selectedProduct.description}
                      </p>
                  </div>
              </div>

              {/* Footer - Fixed */}
              <div style={styles.productDetailFooter}>
                  <button 
                      style={{...styles.detailAddToCartBtn, backgroundColor: 'white', color: COLORS.primary, border: `1px solid ${COLORS.primary}`, marginRight: 10}}
                      onClick={() => handleBuyNowFromWishlist(selectedProduct)}
                  >
                      Beli Langsung
                  </button>
                  <button 
                      style={styles.detailAddToCartBtn}
                      onClick={() => handleAddToCartFromDetail(selectedProduct)}
                  >
                      + Keranjang
                  </button>
              </div>
          </div>
      );
  };

  const renderMarketplacePage = () => (
      <div style={styles.mpContainer}>
          {/* Top Header */}
          <div style={styles.mpHeader}>
             <div style={styles.mpSearchBar}>
                 <IconSearch size={18} color="#999"/>
                 <span style={styles.mpSearchText}>Cari di CoinKu</span>
             </div>
             <div style={styles.mpHeaderIcons}>
                 <div onClick={() => setViewMode('wishlist')} style={{cursor: 'pointer'}}>
                    <IconHeart size={22} color="#fff" />
                 </div>
                 <IconBell size={22} color="#fff" />
                 <IconMessage size={22} color="#fff" />
             </div>
          </div>

          <div style={styles.mpContentScroll}>
              {/* Wallet Card */}
              <div style={styles.mpWalletCard}>
                  <div style={styles.mpWalletHeader}>
                      <span style={styles.mpWalletTitle}>Saldo E-Wallet</span>
                      <span style={styles.mpWalletLink}>Lihat Semua</span>
                  </div>
                  <div style={styles.mpBalance}>
                      Rp {ewalletBalance.toLocaleString('id-ID')}
                  </div>
                  <div style={styles.mpBalanceSub}>
                      Balance: Rp {balance.toFixed(5)} Coin
                  </div>
                  <div style={styles.mpPointsRow}>
                       <div style={styles.mpPointItem}>
                          <div style={{fontWeight: 'bold'}}>Rp 700</div>
                          <div style={{fontSize: 10, opacity: 0.8}}>Points 7.538</div>
                       </div>
                       <div style={styles.mpPointDivider}></div>
                       <div style={styles.mpPointItem}>
                          <div style={{fontWeight: 'bold'}}>18.149 Points</div>
                          <div style={{fontSize: 10, opacity: 0.8}}>6 Kupon</div>
                       </div>
                  </div>
              </div>

              {/* Menu Grid Shortcuts (Scan Removed) */}
              <div style={styles.mpMenuGrid}>
                  {['Belanja', 'Top-Up & Tagihan', 'Travel & Ent.', 'Keuangan', 'Semua Kategori'].map((item, idx) => (
                      <div key={idx} style={styles.mpMenuItem}>
                          <div style={{
                              ...styles.mpMenuIcon, 
                              backgroundColor: idx % 2 === 0 ? '#E1BEE7' : '#F8BBD0'
                          }}>
                              {/* Simple Colored Square as Icon Placeholder */}
                              <div style={{width: 15, height: 15, borderRadius: 3, backgroundColor: '#fff', opacity: 0.5}}></div>
                          </div>
                          <span style={styles.mpMenuText}>{item}</span>
                      </div>
                  ))}
              </div>

              {/* Promo Banner */}
              <div style={styles.mpPromoBanner}>
                  <div style={{flex: 1}}>
                    <div style={styles.mpPromoTitle}>Elektronik Hemat</div>
                    <div style={styles.mpPromoSub}>Cashback Hingga 150rb</div>
                  </div>
                  <div style={styles.mpPromoBtn}>Cek Sekarang</div>
              </div>

              {/* Product Grid */}
              <div style={styles.mpProductGrid}>
                  {MARKETPLACE_PRODUCTS.map((prod) => (
                      <div 
                        key={prod.id} 
                        style={{...styles.mpProductCard, cursor: 'pointer'}}
                        onClick={() => handleViewDetail(prod)}
                      >
                          <div style={styles.mpProductImgWrapper}>
                              <img src={prod.img} alt={prod.title} style={styles.mpProductImg} />
                              {/* Love Icon Overlay */}
                              <div 
                                style={styles.mpLoveIconOverlay}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleWishlist(prod.id);
                                }}
                              >
                                  <IconHeart 
                                    size={16} 
                                    color={wishlist.includes(prod.id) ? COLORS.errorRed : '#999'} 
                                    fill={wishlist.includes(prod.id) ? COLORS.errorRed : 'none'}
                                  />
                              </div>
                          </div>
                          <div style={styles.mpProductInfo}>
                              <div style={styles.mpProductTitle}>{prod.title}</div>
                              <div style={styles.mpProductPrice}>Rp {prod.price.toLocaleString('id-ID')}</div>
                              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                  {prod.cashback ? (
                                      <div style={styles.mpCashbackTag}>
                                          <IconTransfer size={10} color={COLORS.mpBrightViolet} />
                                          <span>Cashback</span>
                                      </div>
                                  ) : <div></div>}
                                  
                                  {/* Add to Cart Button */}
                                  <div 
                                    style={styles.mpAddCartBtn}
                                    onClick={(e) => {
                                        e.stopPropagation(); // Prevent navigating to detail
                                        handleAddToCart(prod);
                                    }}
                                  >
                                      <IconPlus size={14} color="#fff" />
                                  </div>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
              <div style={{height: 100}}></div>
          </div>
          
          {/* Custom Bottom Nav for Marketplace */}
          <div style={styles.mpBottomNav}>
               <div style={styles.mpNavItem} onClick={() => setViewMode('marketplace')}>
                   <IconHome size={24} color={COLORS.mpDarkPurple} />
                   <span style={styles.mpNavLabel}>Home</span>
               </div>
               <div style={styles.mpNavItem} onClick={() => alert("Feed Feature Coming Soon")}>
                   <IconFeed size={24} color="#999" />
                   <span style={{...styles.mpNavLabel, color: '#999'}}>Feed</span>
               </div>
               <div style={styles.mpNavItem} onClick={() => setViewMode('cart')}>
                   <div style={{position: 'relative'}}>
                       <IconCart size={24} color="#999" />
                       {cartItems.length > 0 && (
                           <div style={styles.cartBadge}>{cartItems.length}</div>
                       )}
                   </div>
                   <span style={{...styles.mpNavLabel, color: '#999'}}>Keranjang</span>
               </div>
               {/* Logout Button in Marketplace Nav */}
               <div style={styles.mpNavItem} onClick={handleLogout}>
                   <IconLogOut size={24} color="#D32F2F" />
                   <span style={{...styles.mpNavLabel, color: '#D32F2F'}}>Log Out</span>
               </div>
          </div>
      </div>
  );

  const renderMenuGrid = () => (
    <>
      <div style={{ height: 20 }}></div>
      <div style={styles.headerCard}>
        <div style={styles.infoIconWrapper} onClick={() => setShowInfoModal(true)}>
          <IconInfo size={24} color="#fff" />
        </div>
        <div style={styles.headerContent}>
          <img src={COIN_IMAGE_URL} alt="Coin" style={styles.headerCoinLogo} />
          <div style={styles.headerTextContainer}>
            <div style={styles.headerLabel}>COINKU Saat ini</div>
            <div style={styles.headerBalance}>{balance.toFixed(7).replace('.', ',')}</div>
          </div>
        </div>
      </div>
      <div style={styles.kycBar}>
        <span style={styles.kycText}>
           {kycStatus === 'locked' ? 'Status KYC: Saldo belum mencukupi' : 'KYC Aktif (Cek Dashboard)'}
        </span>
      </div>
      <div style={styles.menuContainer}>
        <div style={styles.menuRow}>
          <div style={styles.menuBox} onClick={handleEWalletClick}>
            <div style={styles.iconCircle}>
              <IconWallet size={28} color={COLORS.orange} />
            </div>
            <div style={styles.menuPrice}>Rp {ewalletBalance.toLocaleString('id-ID')}</div>
            <div style={styles.menuLabel}>E-Wallet</div>
          </div>
          <div style={styles.menuBox}>
            <div style={styles.iconCircle}>
              <IconHeadset size={28} color={COLORS.orange} />
            </div>
            <div style={styles.menuTitle}>Tentang Kami</div>
            <div style={styles.menuSubtitle}>Kenyamanan Anda adalah prioritas</div>
          </div>
        </div>
        <div style={styles.menuRow}>
          <div style={styles.menuBox} onClick={handleDashboardClick}>
            <img src={COIN_IMAGE_URL} alt="Dashboard" style={styles.dashboardIcon} />
            <div style={styles.menuTitleLarge}>Dashboard</div>
          </div>
            <div style={styles.menuBox} onClick={handleMarketplaceClick}>
            <div style={styles.iconCircle}>
              <IconMarketplace size={28} color={COLORS.orange} />
            </div>
            <div style={styles.menuTitleLarge}>Marketplace</div>
          </div>
        </div>
      </div>
      <div style={styles.statsContainer}>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>{miningSpeed}</div>
          <div style={styles.statLabel}>CoinKu/Jam</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statNumber}>{totalMinedToday.toFixed(1).replace('.', ',')}</div>
          <div style={styles.statLabel}>Total di tambang<br/>hari ini</div>
        </div>
      </div>
      <div style={styles.miningContainer}>
        <button 
          style={{...styles.miningButton, backgroundColor: isMining ? '#ccc' : '#8A4AF3', transform: isMining ? 'scale(0.98)' : 'scale(1)'}}
          onClick={handleMining}
          disabled={isMining}
        >
          {isMining ? 'Mining Berjalan...' : 'Start Mining'}
        </button>
      </div>
    </>
  );

  const renderDetailedDashboard = () => (
    <>
      <div style={styles.titleContainer}>
        <h1 style={styles.pageTitle}>Dashboard</h1>
      </div>
      <div style={styles.dashHeaderCard}>
        <div style={styles.infoIconWrapper} onClick={() => setShowDashInfoModal(true)}>
          <IconInfo size={24} color="#fff" />
        </div>
        <div style={styles.dashHeaderContent}>
          <img src={COIN_IMAGE_URL} alt="Coin" style={styles.headerCoinLogo} />
          <div style={styles.headerTextContainer}>
            <div style={styles.headerLabel}>COINKU Saat ini</div>
            <div style={styles.headerBalance}>{balance.toFixed(8).replace('.', ',')}</div>
          </div>
        </div>
      </div>
      <div style={{
          ...styles.dashKycBar,
          backgroundColor: kycStatus === 'completed' ? 'rgba(138, 43, 226, 0.2)' : kycStatus === 'eligible' ? COLORS.successGreen : COLORS.mutedGold,
          color: kycStatus === 'completed' ? COLORS.primary : 'white',
          border: kycStatus === 'completed' ? `1px solid ${COLORS.primary}` : 'none'
      }}>
        <span style={styles.kycText}>
            {kycStatus === 'locked' 
                ? 'Status KYC: Saldo belum mencukupi' 
                : kycStatus === 'eligible' 
                ? 'Status KYC: telah aktif silahkan melakukan proses Verifikasi.'
                : 'Status KYC: telah TerVerifikasi'}
        </span>
      </div>
      <div style={styles.dashMainStatsCard}>
        <div style={styles.dashStatRow}>
          <div style={styles.dashStatLabel}>Total Coin</div>
          <div style={styles.dashStatValueLarge}>
             {totalMinedToday.toFixed(1).replace('.', ',')} <span style={styles.dashUnitText}>CoinKu</span>
          </div>
        </div>
        <div style={styles.dashStatRow}>
          <div style={styles.dashStatLabel}>Saldo yang dapat di cairkan</div>
          <div style={styles.dashStatValueBold}>Rp. {withdrawableRp.toLocaleString('id-ID')}</div>
          <div style={{fontSize: 9, color: '#ddd'}}>*Update per kelipatan Rp 100</div>
        </div>
        <div style={styles.dashStatRow}>
          <div style={styles.dashStatLabel}>Kecepatan Mining</div>
          <div style={styles.dashStatValueBold}>
            {miningSpeed} <span style={styles.dashUnitText}>CoinKu/jam</span>
          </div>
        </div>
        <div style={styles.dashStatRow}>
          <div style={styles.dashStatLabel}>Total Waktu Mining</div>
          <div style={styles.dashStatValueBold}>
            24 <span style={styles.dashUnitText}>jam</span>
          </div>
        </div>
      </div>
      <div style={styles.dashButtonContainer}>
        <button 
            style={{
                ...styles.dashActionButton,
                ...(kycStatus === 'eligible' ? styles.btnActive : {}),
                ...(kycStatus === 'completed' ? styles.btnCompleted : {}),
                cursor: kycStatus === 'eligible' ? 'pointer' : 'default',
            }}
            disabled={kycStatus === 'locked' || kycStatus === 'completed'}
            onClick={handleKycClick}
        >
            {kycStatus === 'completed' ? (
                <div style={styles.btnContentCompleted}>
                    Undangan KYC <span style={{marginLeft: 5}}><IconCheck color="#fff"/></span>
                </div>
            ) : (
                'Undangan KYC'
            )}
        </button>
        <button 
            style={{
                ...styles.dashActionButton,
                ...(kycStatus === 'completed' ? styles.btnActive : {}),
                cursor: kycStatus === 'completed' ? 'pointer' : 'default',
            }}
            disabled={kycStatus !== 'completed'}
            onClick={handleWithdrawalRequest}
        >
          Penarikan Coin<br/>E-Wallet
        </button>
      </div>
      <div style={{height: '40px'}}></div>
    </>
  );

  const renderProfileContent = () => (
      <div style={styles.profileWrapper}>
          <div style={styles.profileHeader}>
             <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                 <h2 style={styles.xpTitle}>Profile Pengguna</h2>
                 <div onClick={() => setShowProfileInfoModal(true)} style={{cursor: 'pointer', padding: 5}}>
                     <IconInfoCircle size={24} color={COLORS.primary} />
                 </div>
             </div>
          </div>
          <div style={styles.profileCard}>
            {userProfile ? (
                <>
                    <div style={styles.profileAvatarPlaceholder}>
                        <div style={styles.profileInitials}>{userProfile.name.charAt(0)}</div>
                    </div>
                    <h3 style={styles.profileName}>{userProfile.name}</h3>
                    <div style={styles.profileDivider}></div>
                    <div style={styles.profileRow}>
                        <span style={styles.profileLabel}>User ID</span>
                        <span style={styles.profileValue}>{userProfile.id}</span>
                    </div>
                    <div style={styles.profileRow}>
                        <span style={styles.profileLabel}>Bergabung</span>
                        <span style={styles.profileValue}>{userProfile.joinDate}</span>
                    </div>
                    <div style={styles.profileRow}>
                        <span style={styles.profileLabel}>Tanggal KYC</span>
                        <span style={styles.profileValue}>{userProfile.kycDate}</span>
                    </div>
                    <div style={styles.profileRow}>
                        <span style={styles.profileLabel}>Status Akun</span>
                        <span style={{...styles.profileValue, color: COLORS.successGreen, fontWeight: 'bold'}}>
                            {userProfile.status} <IconCheck size={14} />
                        </span>
                    </div>
                </>
            ) : (
                <div style={styles.emptyState}>
                    <IconCard size={48} color={COLORS.grayText} />
                    <p style={styles.emptyText}>Data Profile belum tersedia.<br/>Silahkan selesaikan proses KYC terlebih dahulu.</p>
                </div>
            )}
          </div>
      </div>
  );

  const renderHomeContent = () => {
    if (viewMode === 'dashboard') {
      return renderDetailedDashboard();
    } else if (viewMode === 'kyc_form') {
      return renderKycFormPage();
    } else if (viewMode === 'ewallet') {
      return renderEWalletPage();
    } else if (viewMode === 'marketplace') {
      return renderMarketplacePage();
    } else if (viewMode === 'wishlist') {
      return renderWishlistPage();
    } else if (viewMode === 'cart') {
      return renderCartPage();
    } else if (viewMode === 'product_detail') {
      return renderProductDetailPage();
    } else if (viewMode === 'checkout') {
      return renderCheckoutPage();
    }
    return renderMenuGrid();
  };

  const renderXPBoosterContent = () => (
    <div style={styles.xpWrapper}>
      <div style={styles.xpHeader}>
        <div style={styles.xpTitleRow}>
          <h2 style={styles.xpTitle}>Tingkatkan XP</h2>
          <div style={styles.xpInfoIcon} onClick={() => setShowXpInfoModal(true)}>
            <IconInfoCircle size={20} color={COLORS.primary} />
          </div>
        </div>
        <p style={styles.xpSubtitle}>dan raih kecepatan Bootser</p>
      </div>
      <div style={styles.progressSection}>
        <div style={styles.progressLabelRow}>
          <span style={styles.progressLabel}>Progress Harian Klaim XP</span>
        </div>
        <div style={styles.progressBarContainer}>
          <div style={{...styles.progressBarFill, width: `${progressPercentage}%`}}></div>
          <span style={styles.progressText}>{progressPercentage.toFixed(1).replace('.', ',')}% / 100%</span>
        </div>
      </div>
      <div style={styles.missionSection}>
        <h3 style={styles.missionHeader}>Misi Harian</h3>
        <div style={styles.missionGrid}>
          {xpMissions.map((mission) => (
            <div key={mission.id} style={styles.missionCard}>
              <div style={styles.starWrapper}>{renderStar(mission.status)}</div>
              <div style={styles.xpValue}>{mission.xp}XP</div>
              {renderMissionButton(mission)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      
      {showNotification && (
          <div style={styles.notificationToast}>
              <IconInfo size={18} color="#fff" />
              <span style={{marginLeft: 8}}>{notificationMsg}</span>
          </div>
      )}

      {/* KYC Success Modal */}
      {showSuccessKycModal && (
          <div style={styles.modalOverlay}>
              <div style={{...styles.modalContent, alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
                  <div style={{marginBottom: 15, backgroundColor: COLORS.successGreen, borderRadius: '50%', padding: 10}}>
                      <IconCheck size={40} color="white" />
                  </div>
                  <h3 style={styles.modalTitle}>Selamat!</h3>
                  <p style={{textAlign: 'center', fontSize: 14, lineHeight: '1.5', color: '#333'}}>
                      Proses KYC Anda telah berhasil diselesaikan.<br/>
                      Sekarang Anda dapat menikmati semua fitur E-Wallet.
                  </p>
                  <button style={{...styles.closeButton, marginTop: 20}} onClick={() => setShowSuccessKycModal(false)}>
                      Tutup
                  </button>
              </div>
          </div>
      )}

      {/* Access Denied Modal */}
      {showAccessDeniedModal && (
          <div style={styles.modalOverlay}>
              <div style={styles.modalContent}>
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 15}}>
                      <div style={{
                          width: 50, height: 50, borderRadius: '50%', backgroundColor: '#FFEBEE',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10
                      }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#D32F2F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                          </svg>
                      </div>
                      <h3 style={{...styles.modalTitle, marginBottom: 5, color: '#D32F2F'}}>Fitur Belum Aktif</h3>
                  </div>
                  <p style={{textAlign: 'center', fontSize: 14, color: '#333', lineHeight: '1.5', marginBottom: 20}}>
                      Fitur E-Wallet masih belum Aktif, lengkapi Syarat dan ketentuan Coin mining Anda dan selesaikan Lakukan pengisian data.
                  </p>
                  <button style={styles.closeButton} onClick={() => setShowAccessDeniedModal(false)}>
                      Mengerti
                  </button>
              </div>
          </div>
      )}

      {/* Login / Access Check PIN Modal */}
      {showVerificationModal && (
          <div style={styles.modalOverlay}>
              <div style={styles.modalContent}>
                  <h3 style={styles.modalTitle}>Masukkan PIN Anda</h3>
                  <div style={styles.verificationContainer}>
                      <p style={{textAlign: 'center', marginBottom: 20, fontSize: 13}}>
                         Masukkan PIN yang telah Anda buat saat proses KYC
                      </p>
                      <input 
                        type="password" maxLength={6} 
                        value={inputPin}
                        onChange={(e) => setInputPin(e.target.value)}
                        style={styles.pinInput}
                        placeholder="••••••"
                      />
                      <button style={styles.primaryButton} onClick={handlePinSubmit}>Masuk</button>
                      <button style={styles.textButton} onClick={() => {setShowVerificationModal(false); setInputPin('');}}>Batal</button>
                  </div>
              </div>
          </div>
      )}

      {/* Withdrawal Modal */}
      {showWithdrawModal && (
          <div style={styles.modalOverlay}>
              <div style={styles.modalContent}>
                  <h3 style={styles.modalTitle}>Penarikan Coin</h3>
                  <p style={{textAlign: 'center', fontSize: 13, marginBottom: 20, color: '#666'}}>
                      Pilih nominal penarikan ke E-Wallet.<br/>
                      Rate: 0.00005 Coin = Rp 100
                  </p>
                  <div style={styles.withdrawalGrid}>
                      {WITHDRAWAL_OPTIONS.map((amt) => {
                          const cost = (amt / 100) * COIN_PER_100_RP;
                          const affordable = balance >= cost;
                          return (
                              <div 
                                key={amt}
                                style={{...styles.withdrawOption, opacity: affordable ? 1 : 0.5, borderColor: affordable ? COLORS.primary : '#ccc'}}
                                onClick={() => affordable ? executeWithdrawal(amt) : null}
                              >
                                  <span style={styles.withdrawAmt}>Rp {amt.toLocaleString('id-ID')}</span>
                              </div>
                          );
                      })}
                  </div>
                  <button style={styles.closeButton} onClick={() => setShowWithdrawModal(false)}>Batal</button>
              </div>
          </div>
      )}

      {/* Info Modals */}
      {showInfoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Informasi Aplikasi</h3>
            <div style={styles.modalSection}><strong>Tentang Pendiri:</strong><p>Didirikan oleh Mahasiswa Universitas Merdeka Malang.</p></div>
            <div style={styles.modalSection}><strong>Fitur Mining:</strong><p>Mining di aplikasi ini adalah simulasi cloud mining.</p></div>
            <button style={styles.closeButton} onClick={() => setShowInfoModal(false)}>Tutup</button>
          </div>
        </div>
      )}
      {showDashInfoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Panduan Dashboard</h3>
            <div style={styles.modalSection}><strong>Undangan KYC:</strong><p>Tombol aktivasi verifikasi identitas.</p></div>
            <button style={styles.closeButton} onClick={() => setShowDashInfoModal(false)}>Tutup</button>
          </div>
        </div>
      )}
      {showXpInfoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Informasi XP Booster</h3>
            <div style={styles.modalSection}><p>Selesaikan misi harian.</p></div>
            <button style={styles.closeButton} onClick={() => setShowXpInfoModal(false)}>Mengerti</button>
          </div>
        </div>
      )}

      {/* Profile Info Modal (ADDED FEATURE) */}
      {showProfileInfoModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Info Fitur Profil</h3>
            <div style={styles.modalSection}>
                <p style={{textAlign: 'center', lineHeight: '1.5', fontSize: '14px', color: '#333'}}>
                    <strong>Mengapa tidak ada fitur Edit?</strong><br/><br/>
                    Fitur edit tidak tersedia karena data profil dikunci otomatis setelah verifikasi KYC demi menjaga keamanan dan validitas identitas pengguna.
                </p>
            </div>
            <button style={styles.closeButton} onClick={() => setShowProfileInfoModal(false)}>Mengerti</button>
          </div>
        </div>
      )}

      {/* Background Bubbles */}
      {activeTab === 'Home' && !['kyc_form', 'marketplace', 'wishlist', 'cart', 'product_detail', 'checkout'].includes(viewMode) && (
        <div style={styles.backgroundContainer}>
          {viewMode === 'dashboard' ? (
            <>
              <div style={{...styles.bubble, ...styles.bubbleTopLeftLilac}} />
              <div style={{...styles.bubble, ...styles.bubbleMiddleRightLilac}} />
            </>
          ) : viewMode === 'ewallet' ? (
             <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: '300px', background: `linear-gradient(180deg, ${COLORS.primary} 0%, rgba(255,255,255,0) 100%)`, zIndex: -1}}></div>
          ) : (
            <>
              <div style={{...styles.bubble, ...styles.bubbleTopLeft}} />
              <div style={{...styles.bubble, ...styles.bubbleMiddleRight}} />
              <div style={{...styles.bubble, ...styles.bubbleBottomLeft}} />
            </>
          )}
        </div>
      )}

      <div style={styles.scrollView}>
        {activeTab === 'Home' && renderHomeContent()}
        {activeTab === 'XP Booster' && renderXPBoosterContent()}
        {activeTab === 'Profile' && renderProfileContent()}
        {/* Padding bottom for nav */}
        {!['marketplace', 'wishlist', 'cart', 'product_detail', 'checkout'].includes(viewMode) && <div style={{ height: 100 }}></div>}
      </div>

      {!['marketplace', 'wishlist', 'cart', 'product_detail', 'checkout'].includes(viewMode) && (
          <div style={styles.bottomNavWrapper}>
            <div style={styles.bottomNav}>
              <div style={{...styles.navButton, backgroundColor: activeTab === 'XP Booster' ? '#5D00B8' : COLORS.white, color: activeTab === 'XP Booster' ? '#fff' : '#000'}} onClick={() => handleTabChange('XP Booster')}>
                <IconChart size={24} color={activeTab === 'XP Booster' ? '#fff' : '#000'} />
                <span style={styles.navLabel}>XP Booster</span>
              </div>
              <div style={{...styles.navButton, backgroundColor: activeTab === 'Home' ? '#5D00B8' : COLORS.white, color: activeTab === 'Home' ? '#fff' : '#000'}} onClick={() => handleTabChange('Home')}>
                <IconHome size={24} color={activeTab === 'Home' ? '#fff' : '#000'} />
                <span style={styles.navLabel}>Home</span>
              </div>
              <div style={{...styles.navButton, backgroundColor: activeTab === 'Profile' ? '#5D00B8' : COLORS.white, color: activeTab === 'Profile' ? '#fff' : '#000'}} onClick={() => handleTabChange('Profile')}>
                <IconCard size={24} color={activeTab === 'Profile' ? '#fff' : '#000'} />
                <span style={styles.navLabel}>Profile</span>
              </div>
            </div>
          </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: COLORS.white,
    height: '100vh',
    width: '100%',
    maxWidth: '480px', 
    margin: '0 auto',
    position: 'relative',
    overflow: 'hidden',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
  },
  backgroundContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
    pointerEvents: 'none',
  },
  bubble: {
    position: 'absolute',
    backgroundColor: COLORS.bubble,
    borderRadius: '50%',
  },
  bubbleTopLeft: {
    width: '200px',
    height: '200px',
    top: '-50px',
    left: '-50px',
  },
  bubbleMiddleRight: {
    width: '250px',
    height: '250px',
    top: '300px',
    right: '-80px',
  },
  bubbleBottomLeft: {
    width: '150px',
    height: '150px',
    bottom: '100px',
    left: '-40px',
  },
  bubbleTopLeftLilac: {
    backgroundColor: COLORS.bubbleLilac,
    width: '280px',
    height: '280px',
    top: '-80px',
    left: '-80px',
  },
  bubbleMiddleRightLilac: {
    backgroundColor: COLORS.bubbleLilac,
    width: '300px',
    height: '300px',
    top: '25%',
    right: '-140px',
  },
  scrollView: {
    height: '100%',
    overflowY: 'auto',
    position: 'relative',
    zIndex: 1,
    paddingBottom: '0px',
    scrollbarWidth: 'none', // Firefox
    msOverflowStyle: 'none', // IE 10+
  },
  headerCard: {
    margin: '10px 20px 0 20px',
    padding: '25px 20px',
    borderRadius: '15px',
    background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.darkPurple})`,
    boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
    color: 'white',
    position: 'relative', 
  },
  infoIconWrapper: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    cursor: 'pointer',
    padding: '5px',
  },
  headerContent: {
    display: 'flex',
    alignItems: 'center',
  },
  headerCoinLogo: {
    width: '60px',
    height: '60px',
    marginRight: '15px',
    objectFit: 'contain',
  },
  headerTextContainer: {
    flex: 1,
  },
  headerLabel: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '5px',
    opacity: 0.9,
  },
  headerBalance: {
    fontSize: '22px',
    fontWeight: 'bold',
  },
  kycBar: {
    backgroundColor: COLORS.orange,
    margin: '15px 30px 0 30px',
    padding: '8px 0',
    borderRadius: '5px',
    textAlign: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '13px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  kycText: {
    display: 'block',
  },
  menuContainer: {
    padding: '0 20px',
    marginTop: '25px',
  },
  menuRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
  },
  menuBox: {
    backgroundColor: '#7B2FDD',
    width: 'calc(50% - 10px)',
    padding: '15px',
    borderRadius: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '120px',
    boxSizing: 'border-box',
    boxShadow: '0 4px 6px rgba(0,0,0,0.15)',
    color: 'white',
    cursor: 'pointer',
    transition: 'transform 0.1s',
  },
  iconCircle: {
    marginBottom: '10px',
  },
  menuPrice: {
    fontSize: '16px',
    fontWeight: 'bold',
    marginBottom: '2px',
  },
  menuLabel: {
    fontSize: '12px',
    opacity: 0.9,
  },
  menuTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    marginBottom: '5px',
    textAlign: 'center',
  },
  menuSubtitle: {
    fontSize: '10px',
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: '1.2',
  },
  dashboardIcon: {
    width: '60px',
    height: '60px',
    marginBottom: '2px',
    objectFit: 'contain',
  },
  menuTitleLarge: {
    fontSize: '16px',
    fontWeight: 'bold',
  },
  statsContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    margin: '30px 30px 0 30px',
  },
  statBox: {
    backgroundColor: COLORS.white,
    width: 'calc(50% - 10px)',
    padding: '20px',
    borderRadius: '10px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
    border: '1px solid #eee',
  },
  statNumber: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#000',
    marginBottom: '5px',
  },
  statLabel: {
    fontSize: '11px',
    color: '#666',
    textAlign: 'center',
    lineHeight: '1.4',
  },
  miningContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '25px', 
  },
  miningButton: {
    backgroundColor: '#8A4AF3',
    color: 'white',
    border: 'none',
    padding: '15px 60px',
    borderRadius: '50px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 4px 10px rgba(138, 74, 243, 0.4)',
    transition: 'all 0.2s',
  },
  // --- Detailed Dashboard Styles ---
  titleContainer: {
    textAlign: 'center',
    paddingTop: '30px',
    paddingBottom: '10px',
  },
  pageTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    margin: 0,
    color: '#000',
  },
  dashHeaderCard: {
    margin: '10px 20px 0 20px',
    padding: '20px',
    borderRadius: '20px', 
    background: `linear-gradient(90deg, #7B2FDD 0%, #9F5AFD 100%)`, 
    boxShadow: '0 4px 12px rgba(123, 47, 221, 0.3)',
    color: 'white',
    border: '1px solid rgba(255,255,255,0.1)',
    position: 'relative', 
  },
  dashHeaderContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashKycBar: {
    backgroundColor: COLORS.mutedGold,
    margin: '10px 30px', 
    padding: '10px 15px',
    borderRadius: '4px', 
    textAlign: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: '12px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  dashMainStatsCard: {
    background: `linear-gradient(180deg, #8238E8 0%, #5E17B8 100%)`, 
    margin: '15px 20px',
    borderRadius: '25px',
    padding: '25px',
    color: 'white',
    boxShadow: '0 10px 20px rgba(94, 23, 184, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  dashStatRow: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  dashStatLabel: {
    fontSize: '13px',
    fontWeight: '400',
    opacity: 0.9,
    marginBottom: '4px',
  },
  dashStatValueLarge: {
    fontSize: '20px', 
    fontWeight: '800',
  },
  dashStatValueBold: {
    fontSize: '18px',
    fontWeight: '700',
  },
  dashUnitText: {
    fontSize: '14px',
    fontWeight: '400',
    opacity: 0.9,
  },
  dashButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    margin: '10px 20px',
  },
  dashActionButton: {
    flex: 1,
    backgroundColor: '#E0E0E0', 
    border: '1px solid #333', 
    borderRadius: '15px',
    padding: '12px 10px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#999',
    cursor: 'default',
    textAlign: 'center',
    lineHeight: '1.4',
    transition: 'all 0.3s ease',
  },
  btnActive: {
    backgroundColor: 'rgba(138, 43, 226, 0.2)', // Transparent Purple
    color: COLORS.primary,
    borderColor: COLORS.primary,
    boxShadow: '0 4px 10px rgba(138, 43, 226, 0.2)',
  },
  btnCompleted: {
    backgroundColor: '#000',
    color: '#fff',
    borderColor: '#000',
  },
  btnContentCompleted: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // --- Navbar Styles ---
  bottomNavWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '90px', 
    backgroundColor: '#A569FD',
    borderTopLeftRadius: '20px',
    borderTopRightRadius: '20px',
    display: 'flex',
    justifyContent: 'center',
    zIndex: 10,
    boxShadow: '0 -4px 10px rgba(0,0,0,0.1)',
  },
  bottomNav: {
    display: 'flex',
    justifyContent: 'space-evenly', 
    width: '100%',
    alignItems: 'center',
    paddingBottom: '0px',
  },
  navButton: {
    width: '75px', 
    height: '65px', 
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    transition: 'all 0.2s ease',
  },
  navLabel: {
    fontSize: '9px',
    fontWeight: 'bold',
    marginTop: '4px',
    textAlign: 'center',
    lineHeight: '1',
  },
  // --- XP Booster & Mission Styles ---
  xpWrapper: {
    padding: '20px 25px',
    backgroundColor: COLORS.white,
    minHeight: '100%',
  },
  xpHeader: {
    marginBottom: '20px',
    paddingTop: '10px',
  },
  xpTitleRow: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '5px',
  },
  xpTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: '0 10px 0 0',
    color: '#000',
  },
  xpInfoIcon: {
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
  },
  xpSubtitle: {
    fontSize: '16px',
    color: '#333',
    margin: 0,
  },
  progressSection: {
    marginBottom: '30px',
  },
  progressLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '5px',
  },
  progressLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#333',
  },
  progressBarContainer: {
    position: 'relative',
    height: '14px',
    backgroundColor: 'white',
    borderRadius: '10px',
    border: '1px solid #777',
    display: 'flex',
    alignItems: 'center',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: COLORS.orange,
    borderRadius: '8px', 
    transition: 'width 0.3s ease-in-out', 
  },
  progressText: {
    position: 'absolute',
    left: '0', 
    right: '0',
    textAlign: 'center',
    fontSize: '9px',
    fontWeight: 'bold',
    color: '#333',
    lineHeight: '14px',
  },
  missionSection: {
    marginTop: '10px',
  },
  missionHeader: {
    fontSize: '16px',
    fontWeight: '600',
    marginBottom: '20px',
  },
  missionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)', 
    gap: '15px 10px', 
    justifyItems: 'center',
  },
  missionCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
  starWrapper: {
    marginBottom: '2px',
    position: 'relative',
  },
  xpValue: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '8px',
    color: '#000',
  },
  missionBtn: {
    borderRadius: '12px',
    padding: '4px 0',
    width: '100%',
    maxWidth: '60px',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
    textAlign: 'center',
    boxSizing: 'border-box',
    outline: 'none',
  },
  // --- Profile Styles ---
  profileWrapper: {
    padding: '20px 25px',
    backgroundColor: COLORS.white,
    minHeight: '100%',
  },
  profileHeader: {
      marginBottom: '20px',
      paddingTop: '10px',
  },
  profileCard: {
      backgroundColor: '#fff',
      borderRadius: '15px',
      padding: '25px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
      border: '1px solid #f0f0f0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
  },
  profileAvatarPlaceholder: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      backgroundColor: COLORS.navBg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '15px',
  },
  profileInitials: {
      fontSize: '32px',
      color: 'white',
      fontWeight: 'bold',
  },
  profileName: {
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '20px',
  },
  profileDivider: {
      width: '100%',
      height: '1px',
      backgroundColor: '#eee',
      marginBottom: '20px',
  },
  profileRow: {
      display: 'flex',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: '15px',
      fontSize: '14px',
  },
  profileLabel: {
      color: '#666',
  },
  profileValue: {
      fontWeight: '600',
      color: '#000',
      display: 'flex',
      alignItems: 'center',
      gap: '5px',
  },
  emptyState: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 0',
      textAlign: 'center',
  },
  emptyText: {
      marginTop: '15px',
      color: '#999',
      fontSize: '14px',
      lineHeight: '1.5',
  },
  // --- Modal Styles ---
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '15px',
    width: '80%',
    maxWidth: '350px',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
  },
  modalTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '15px',
    textAlign: 'center',
    color: COLORS.darkPurple,
  },
  modalSection: {
    marginBottom: '15px',
    fontSize: '14px',
    lineHeight: '1.4',
  },
  closeButton: {
    backgroundColor: COLORS.primary,
    color: 'white',
    border: 'none',
    padding: '10px 0',
    width: '100%',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px',
  },
  // --- Verification Styles ---
  verificationContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
  },
  pinInput: {
      width: '200px', // Wider for 6 digits
      padding: '10px',
      fontSize: '24px',
      textAlign: 'center',
      letterSpacing: '8px',
      border: `2px solid ${COLORS.primary}`,
      borderRadius: '10px',
      marginBottom: '20px',
      outline: 'none',
  },
  primaryButton: {
      backgroundColor: COLORS.primary,
      color: 'white',
      border: 'none',
      padding: '12px 0',
      width: '100%',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      marginBottom: '10px',
  },
  secondaryButton: {
      backgroundColor: 'white',
      color: COLORS.primary,
      border: `1px solid ${COLORS.primary}`,
      padding: '12px 0',
      width: '100%',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: 'bold',
      marginBottom: '10px',
  },
  textButton: {
      backgroundColor: 'transparent',
      color: '#666',
      border: 'none',
      padding: '10px',
      cursor: 'pointer',
  },
  faceScanArea: {
      width: '180px',
      height: '180px',
      border: `2px dashed ${COLORS.primary}`,
      borderRadius: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      marginBottom: '20px',
      backgroundColor: '#f9f9f9',
  },
  scanText: {
      marginTop: '10px',
      fontSize: '12px',
      color: '#666',
  },
  notificationToast: {
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '12px 20px',
      borderRadius: '30px',
      zIndex: 200,
      display: 'flex',
      alignItems: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      fontSize: '14px',
  },

  // --- NEW: KYC Form Page Styles ---
  kycPageContainer: {
    padding: '20px',
    textAlign: 'center',
    position: 'relative',
    height: '100%',
  },
  kycPageContainerNoScroll: {
    padding: '20px',
    textAlign: 'center',
    position: 'relative',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center', // Vertically center for Bio step
    overflow: 'hidden',
  },
  kycTitleContainer: {
    marginTop: '30px',
    marginBottom: '20px',
  },
  kycMainTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: 0,
    color: '#000',
  },
  kycSubtitle: {
    fontSize: '16px',
    fontWeight: '600',
    margin: '5px 0 0 0',
    color: '#000',
  },
  mascotContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '-30px', // Overlap effect
    position: 'relative',
    zIndex: 2,
  },
  mascotImage: {
    width: '140px',
    height: '140px',
    objectFit: 'contain',
  },
  kycFormCard: {
    backgroundColor: COLORS.bgLilacCard, // E0C3FC
    borderRadius: '25px',
    padding: '40px 20px 20px 20px', // Extra top padding for mascot overlap
    position: 'relative',
    zIndex: 1,
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    minHeight: '300px',
  },
  // Special lighter card style for Bio step to fit camera
  kycBioFormCard: {
    backgroundColor: COLORS.bgLilacCard,
    borderRadius: '25px',
    padding: '20px', 
    position: 'relative',
    zIndex: 1,
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    height: '90%', // Take most of screen
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  inputGroup: {
    marginBottom: '15px',
    textAlign: 'left',
  },
  inputLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#000',
    marginBottom: '6px',
    display: 'block',
  },
  textInput: {
    width: '100%',
    padding: '12px 15px',
    borderRadius: '25px', // Fully rounded
    border: '1px solid #000',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  fileInputMock: {
    width: '100%',
    padding: '10px 15px',
    borderRadius: '25px',
    border: '1px solid #000',
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    boxSizing: 'border-box',
  },
  fileInputContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    overflow: 'hidden',
  },
  fileName: {
    fontSize: '12px',
    color: '#333',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    maxWidth: '150px',
  },
  centeredBtnContainer: {
    marginTop: '25px',
    display: 'flex',
    justifyContent: 'center',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: '12px',
    marginTop: '5px',
    textAlign: 'center',
  },
  stepTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '10px',
      textAlign: 'center',
  },
  stepDesc: {
      fontSize: '14px',
      color: '#333',
      textAlign: 'center',
      marginBottom: '20px',
  },
  bioContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '10px 0',
      flex: 1, // Fill available space
      justifyContent: 'center',
  },
  bioIconWrapper: {
      marginBottom: 20,
      padding: 20,
      backgroundColor: 'white',
      borderRadius: '50%',
  },
  cameraView: {
      width: '100%',
      maxWidth: '300px',
      height: '350px', // Larger for better view
      backgroundColor: '#333',
      borderRadius: '20px',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 10,
      cursor: 'pointer',
      boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
  },
  faceOverlay: {
      position: 'absolute',
      width: '200px', // Wider oval
      height: '260px',
      border: '2px solid rgba(255,255,255,0.7)',
      borderRadius: '50%',
      boxShadow: '0 0 0 999px rgba(0,0,0,0.5)', 
      pointerEvents: 'none',
  },
  cameraOverlayText: {
      position: 'absolute',
      bottom: '30px',
      color: 'white',
      fontSize: '14px',
      fontWeight: 'bold',
      textShadow: '0 2px 4px rgba(0,0,0,0.5)',
      zIndex: 10,
  },
  timerText: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#D32F2F',
      marginTop: 10,
  },
  
  // --- New E-Wallet Page Styles (BYOND Layout) ---
  ewalletHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 20px 10px 20px',
    color: 'white',
  },
  logoText: {
    fontSize: '24px',
    fontWeight: '900',
    letterSpacing: '1px',
    color: '#fff',
  },
  headerIconLeft: {
    padding: '5px',
    cursor: 'pointer',
  },
  greetingSection: {
    display: 'flex',
    alignItems: 'center',
    padding: '0 20px 20px 20px',
  },
  avatarCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#fff',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '10px',
    border: '2px solid rgba(255,255,255,0.5)',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  avatarInitial: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  greetingText: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#fff',
  },
  
  // Main E-Wallet Card
  mainCard: {
    margin: '0 20px',
    backgroundColor: '#fff',
    borderRadius: '20px',
    padding: '20px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '140px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '5px',
  },
  cardTitle: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#333',
  },
  cardAccountRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px',
  },
  accountNumber: {
    fontSize: '12px',
    color: '#666',
    letterSpacing: '0.5px',
  },
  cardBalanceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceText: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#000',
    display: 'flex',
    alignItems: 'center',
  },
  eyeIconWrapper: {
    cursor: 'pointer',
    padding: '5px',
  },
  cardBackgroundCurve: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '150px',
    height: '100%',
    background: `linear-gradient(135deg, transparent 50%, ${COLORS.lightPurple} 100%)`,
    opacity: 0.5,
    borderTopRightRadius: '20px',
    borderBottomRightRadius: '20px',
    pointerEvents: 'none',
  },

  // Action Grid
  actionGrid: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '25px 20px',
  },
  actionItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    width: '18%', // Distribute evenly
  },
  actionCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
  },
  actionLabel: {
    fontSize: '11px',
    color: '#333',
    textAlign: 'center',
  },

  // Sections
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#000',
  },
  sectionLink: {
    fontSize: '12px',
    fontWeight: '600',
    color: COLORS.orange, 
    cursor: 'pointer',
  },
  
  // Wallet Scroll List
  walletScroll: {
    display: 'flex',
    overflowX: 'auto',
    padding: '0 20px 20px 20px',
    gap: '15px',
    scrollbarWidth: 'none',
  },
  walletCard: {
    minWidth: '200px',
    backgroundColor: '#fff',
    borderRadius: '15px',
    padding: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    border: '1px solid #f0f0f0',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  walletIconCircle: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  walletName: {
    fontSize: '12px',
    color: '#666',
    marginBottom: '4px',
  },
  walletBalance: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#000',
  },
  
  // Favorite List
  favoriteList: {
    padding: '0 20px 20px 20px',
  },
  favoriteItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '10px',
  },
  favAvatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#FFCC80', // Light Orange
    color: '#E65100',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '14px',
  },
  favName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
  },
  // --- Withdrawal Modal Styles ---
  withdrawalGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '15px',
      marginBottom: '20px',
  },
  withdrawOption: {
      padding: '15px',
      borderRadius: '10px',
      border: '2px solid #eee',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      backgroundColor: '#f9f9f9',
      transition: 'all 0.2s',
  },
  withdrawAmt: {
      fontSize: '14px',
      fontWeight: 'bold',
      color: '#333',
  },
  // --- Marketplace Styles ---
  mpContainer: {
    backgroundColor: COLORS.mpReddishWhite,
    minHeight: '100vh',
    position: 'relative',
    paddingBottom: 80, // for bottom nav
  },
  mpHeader: {
    background: `linear-gradient(180deg, ${COLORS.mpDarkPurple} 0%, ${COLORS.mpBrightViolet} 100%)`,
    padding: '40px 20px 85px 20px', // INCREASED PADDING to prevent overlap
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  mpSearchBar: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 8,
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  mpSearchText: {
    fontSize: 14,
    color: '#999',
  },
  mpHeaderIcons: {
    display: 'flex',
    gap: 15,
  },
  mpContentScroll: {
    marginTop: -50,
    padding: '0 20px',
  },
  mpWalletCard: {
    background: `linear-gradient(135deg, ${COLORS.mpBrightViolet} 0%, ${COLORS.mpDarkPurple} 100%)`,
    borderRadius: 15,
    padding: 15,
    color: 'white',
    boxShadow: '0 5px 15px rgba(111, 0, 255, 0.3)',
    marginBottom: 20,
  },
  mpWalletHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  mpWalletTitle: {
    fontSize: 12,
    opacity: 0.8,
  },
  mpWalletLink: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.mpSoftLavender,
  },
  mpBalance: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  mpBalanceSub: {
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 15,
  },
  mpPointsRow: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    padding: 10,
    display: 'flex',
    alignItems: 'center',
  },
  mpPointItem: {
    flex: 1,
  },
  mpPointDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    margin: '0 10px',
  },
  mpMenuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)', // 5 columns
    gap: 10,
    marginBottom: 20,
  },
  mpMenuItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 5,
  },
  mpMenuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mpMenuText: {
    fontSize: 9,
    textAlign: 'center',
    color: '#555',
    lineHeight: 1.2,
  },
  mpPromoBanner: {
    backgroundColor: COLORS.mpDarkPurple,
    borderRadius: 15,
    padding: 15,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    color: 'white',
  },
  mpPromoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  mpPromoSub: {
    fontSize: 12,
    opacity: 0.9,
  },
  mpPromoBtn: {
    backgroundColor: COLORS.mpBrightViolet,
    padding: '8px 15px',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold',
    border: `1px solid ${COLORS.mpSoftLavender}`,
  },
  mpProductGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 15,
  },
  mpProductCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    position: 'relative', // Context for absolute items
  },
  mpProductImgWrapper: {
    height: 120,
    backgroundColor: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  mpProductImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  mpLoveIconOverlay: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: '50%',
    width: 24,
    height: 24,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 10,
  },
  mpProductInfo: {
    padding: 10,
  },
  mpProductTitle: {
    fontSize: 12,
    marginBottom: 5,
    lineHeight: 1.4,
    height: 34,
    overflow: 'hidden',
  },
  mpProductPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.mpDarkPurple,
    marginBottom: 5,
  },
  mpCashbackTag: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 10,
    color: COLORS.mpBrightViolet,
    backgroundColor: COLORS.mpReddishWhite,
    padding: '2px 5px',
    borderRadius: 4,
    width: 'fit-content',
  },
  mpAddCartBtn: {
    backgroundColor: COLORS.mpBrightViolet,
    width: 24,
    height: 24,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
  },
  mpBottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    height: 70,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    boxShadow: '0 -5px 15px rgba(0,0,0,0.05)',
  },
  mpNavItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    cursor: 'pointer',
  },
  mpNavLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.mpDarkPurple,
  },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: COLORS.errorRed,
    color: 'white',
    fontSize: 10,
    width: 16,
    height: 16,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  // --- New Styles for Cart Features ---
  cartQtyRow: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 8,
  },
  qtyBtn: {
      width: 24,
      height: 24,
      backgroundColor: '#f0f0f0',
      borderRadius: 4,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
  },
  cartRemoveBtn: {
      padding: 5,
      cursor: 'pointer',
  },
  // --- Styles for Wishlist Actions ---
  wishlistBuyBtn: {
      flex: 1,
      backgroundColor: COLORS.primary,
      color: 'white',
      border: 'none',
      borderRadius: 6,
      padding: '6px 0',
      fontSize: 11,
      fontWeight: 'bold',
      cursor: 'pointer',
  },
  wishlistDetailBtn: {
      flex: 1,
      backgroundColor: 'white',
      color: COLORS.primary,
      border: `1px solid ${COLORS.primary}`,
      borderRadius: 6,
      padding: '6px 0',
      fontSize: 11,
      fontWeight: 'bold',
      cursor: 'pointer',
  },
  // --- Styles for Product Detail Page ---
  productDetailHeader: {
      padding: '20px 20px 10px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #f0f0f0',
      flexShrink: 0, // Ensure header doesn't shrink
  },
  productDetailScroll: {
      overflowY: 'auto',
      // height: 'calc(100vh - 140px)', // REMOVED as per request for full viewport control in Flexbox
  },
  productDetailImageContainer: {
      width: '100%',
      height: '300px',
      backgroundColor: '#f9f9f9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
  },
  productDetailImage: {
      maxWidth: '100%',
      maxHeight: '100%',
      objectFit: 'contain',
  },
  productDetailFooter: {
      // position: 'absolute', // REMOVED for flex layout
      // bottom: 0,
      padding: 15,
      backgroundColor: 'white',
      boxShadow: '0 -2px 10px rgba(0,0,0,0.05)',
      display: 'flex',
      justifyContent: 'center',
      flexShrink: 0, // Ensure footer doesn't shrink
  },
  detailAddToCartBtn: {
      backgroundColor: COLORS.mpBrightViolet,
      color: 'white',
      border: 'none',
      padding: '15px 0',
      width: '100%',
      borderRadius: 12,
      fontWeight: 'bold',
      fontSize: 16,
      cursor: 'pointer',
  },
  // --- Checkout Styles ---
  checkoutSection: {
      backgroundColor: 'white',
      padding: 15,
      borderRadius: 10,
      marginBottom: 15,
      boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
  },
  checkoutTitle: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 10,
      color: '#333',
  },
  mapsMockup: {
      height: 100,
      backgroundColor: '#f0f0f0',
      borderRadius: 8,
      border: '1px dashed #999',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
  },
  paymentOption: {
      border: '1px solid #eee',
      borderRadius: 8,
      padding: 12,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      cursor: 'pointer',
  },
  // --- Map Picker Styles ---
  mapContainer: {
      flex: 1,
      position: 'relative',
      overflow: 'hidden',
      cursor: 'grab',
      backgroundColor: '#e5e3df',
  },
  mapBackground: {
      position: 'absolute',
      top: -1000, 
      left: -1000,
      width: '300%',
      height: '300%',
      // Simple grid pattern to simulate a map
      backgroundImage: `linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)`,
      backgroundSize: '50px 50px',
      backgroundColor: '#f4f3f0',
  },
  mapPin: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -100%)', // Center the tip of the pin
      zIndex: 10,
      pointerEvents: 'none',
  },
  mapControls: {
      position: 'absolute',
      bottom: 20,
      left: 20,
      right: 20,
      backgroundColor: 'white',
      padding: 15,
      borderRadius: 15,
      boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
      zIndex: 20,
  },
  mapCoordBox: {
      marginBottom: 10,
      borderBottom: '1px solid #eee',
      paddingBottom: 10,
  },
  mapBtnGroup: {
      display: 'flex',
      gap: 10,
  },
  mapLocateBtn: {
      flex: 1,
      backgroundColor: 'white',
      border: '1px solid #ccc',
      borderRadius: 8,
      padding: '10px 0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 'bold',
      color: '#333',
  },
  mapConfirmBtn: {
      flex: 2,
      backgroundColor: COLORS.primary,
      border: 'none',
      borderRadius: 8,
      padding: '10px 0',
      color: 'white',
      fontWeight: 'bold',
      fontSize: 14,
      cursor: 'pointer',
  },
  mapsContainer: {
      backgroundColor: '#f0f0f0',
      borderRadius: 10,
      padding: 10,
      border: '1px dashed #999',
  },
  openMapBtn: {
      width: '100%',
      padding: '8px',
      backgroundColor: 'white',
      border: '1px solid #ccc',
      borderRadius: 6,
      cursor: 'pointer',
      fontSize: 12,
      fontWeight: 'bold',
      color: '#333',
  }
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);