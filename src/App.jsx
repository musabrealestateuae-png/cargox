import { useState, useEffect } from "react";

// ═══════════════════════════════════════════
// ICONS (ALL original icons kept + new ones added)
// ═══════════════════════════════════════════
const Icon = ({ d, size = 18, stroke = "currentColor", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{typeof d === "string" ? <path d={d} /> : d}</svg>
);
const ChevDown = ({ s = 14 }) => <Icon size={s} d="M6 9l6 6 6-6" />;
const HomeIcon = () => <Icon d={<><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><polyline points="9 22 9 12 15 12 15 22" /></>} />;
const ShipIcon = () => <Icon d={<><path d="M2 21l.4-2a2 2 0 012-1.6h15.2a2 2 0 012 1.6l.4 2" /><path d="M4 17V8l8-5 8 5v9" /><path d="M12 3v7" /><path d="M4 8l8 5 8-5" /></>} />;
const PlaneIcon = () => <Icon d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />;
const ClockIcon = () => <Icon d={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>} />;
const MapPin = () => <Icon d={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></>} />;
const CalIcon = () => <Icon d={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>} />;
const SearchIcon = () => <Icon d={<><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></>} />;
const BellIcon = () => <Icon d={<><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></>} />;
const PlusCircle = () => <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2563EB" /><path d="M12 7v10M7 12h10" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>;
const BoxIcon = () => <Icon d={<><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></>} />;
const TruckIcon = () => <Icon d={<><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>} />;
const GlobeIcon = () => <Icon d={<><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>} />;
const AlertTriangle = () => <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 2L1 21h22L12 2z" fill="#f59e0b" /><path d="M12 9v5M12 17v.5" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>;
const ArrowRight = () => <Icon d="M5 12h14M12 5l7 7-7 7" />;
const ListIcon = () => <Icon d={<><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></>} />;
const GridIcon = () => <Icon d={<><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>} />;
const LinkIcon = () => <Icon d={<><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" /></>} />;
const ChevLeft = () => <Icon d="M15 18l-6-6 6-6" />;
const ChevRight = () => <Icon d="M9 18l6-6-6-6" />;
const BarChart = () => <Icon d={<><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></>} />;
const ShieldIcon = () => <Icon d={<><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>} />;
const BookIcon = () => <Icon d={<><path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" /></>} />;
// NEW ICONS
const XIcon = () => <Icon d="M18 6L6 18M6 6l12 12" />;
const SendIcon = () => <Icon d={<><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></>} />;
const PhoneIcon = () => <Icon d={<><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></>} />;
const MailIcon = () => <Icon d={<><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>} />;
const MapPinIcon = () => <Icon d={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></>} />;
const HelpIcon = () => <Icon d={<><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></>} />;
const MessageIcon = () => <Icon d={<><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></>} />;

// ═══════════════════════════════════════════
// STYLES (unchanged from your code)
// ═══════════════════════════════════════════
const C = {
  dark: "#0F172A", navy: "#1E293B", green: "#2563EB", greenDark: "#1D4ED8",
  gray100: "#F1F5F9", gray200: "#E2E8F0", gray300: "#CBD5E1", gray400: "#94A3B8",
  gray500: "#64748B", gray600: "#475569", gray700: "#334155", white: "#FFFFFF",
  red: "#EF4444", orange: "#F59E0B", teal: "#06B6D4",
};

const baseBtn = { border: "none", cursor: "pointer", fontWeight: 600, fontSize: "13px", borderRadius: "6px", transition: "all .2s" };
const pill = { ...baseBtn, borderRadius: "24px", padding: "10px 22px", color: C.white };
const input = { border: `1px solid ${C.gray200}`, borderRadius: "6px", padding: "10px 14px", fontSize: "13px", outline: "none", color: C.gray700, background: C.white, width: "100%" };
const card = { background: C.white, borderRadius: "10px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", padding: "24px" };
const label = { fontSize: "12px", color: C.gray500, marginBottom: "6px", display: "block", fontWeight: 500 };
const sectionTitle = { fontSize: "28px", fontWeight: 800, color: C.dark, letterSpacing: "-0.5px" };

const Toggle = ({ on, onClick }) => (
  <div onClick={onClick} style={{ width: "42px", height: "22px", borderRadius: "11px", background: on ? C.green : C.gray300, position: "relative", cursor: "pointer", transition: "background .2s", flexShrink: 0 }}>
    <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: C.white, position: "absolute", top: "2px", left: on ? "22px" : "2px", transition: "left .2s", boxShadow: "0 1px 3px rgba(0,0,0,.2)" }} />
  </div>
);

const StatusCard = ({ label: l, value, color }) => (
  <div style={{ flex: 1, padding: "16px 20px", borderLeft: `3px solid ${color}`, background: C.white, borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,.04)" }}>
    <div style={{ fontSize: "12px", color: C.gray500 }}>{l}</div>
    <div style={{ fontSize: "24px", fontWeight: 700, color: C.dark }}>{value}</div>
  </div>
);

const DropdownField = ({ icon, text, width }) => (
  <div style={{ display: "flex", alignItems: "center", gap: "6px", padding: "10px 12px", background: C.gray100, border: `1px solid ${C.gray200}`, borderRadius: "6px", fontSize: "13px", color: C.gray700, cursor: "pointer", minWidth: width || "auto" }}>
    {icon}{text}<ChevDown />
  </div>
);

const Sparkline = ({ data, color = C.green, w = 80, h = 30 }) => {
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h}><polyline points={pts} fill="none" stroke={color} strokeWidth="2" /></svg>;
};

// Full port select with flags (from your code)
const PortSelectFull = ({ labelText }) => (
  <div>
    {labelText && <div style={label}>{labelText}</div>}
    <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
      <div style={{ padding: "0 10px", color: C.gray400, flexShrink: 0 }}><MapPin /></div>
      <select style={{ ...input, border: "none", flex: 1, cursor: "pointer", height: "40px" }}>
        <option value="">Select Port</option>
        <optgroup label="📍 Popular Middle East & Pakistan">
          <option>🇵🇰 Karachi Port (KPT)</option>
          <option>🇵🇰 Port Qasim, Karachi</option>
          <option>🇵🇰 Gwadar Port</option>
          <option>🇵🇰 Lahore Dry Port</option>
          <option>🇦🇪 Jebel Ali, Dubai</option>
          <option>🇦🇪 Khalifa Port, Abu Dhabi</option>
          <option>🇸🇦 Jeddah Port, Saudi Arabia</option>
          <option>🇴🇲 Salalah Port, Oman</option>
        </optgroup>
        <optgroup label="🇪🇺 Europe Top Hubs">
          <option>🇳🇱 Rotterdam, Netherlands</option>
          <option>🇧🇪 Antwerp, Belgium</option>
          <option>🇩🇪 Hamburg, Germany</option>
          <option>🇪🇸 Valencia, Spain</option>
          <option>🇬🇧 Felixstowe, UK</option>
          <option>🇮🇹 Genoa, Italy</option>
        </optgroup>
        <optgroup label="🇺🇸 North & South America">
          <option>🇺🇸 Los Angeles, USA</option>
          <option>🇺🇸 Long Beach, USA</option>
          <option>🇺🇸 New York / New Jersey, USA</option>
          <option>🇺🇸 Savannah, USA</option>
          <option>🇨🇦 Vancouver, Canada</option>
          <option>🇧🇷 Santos, Brazil</option>
        </optgroup>
        <optgroup label="🇨🇳 Asia Pacific (Major)">
          <option>🇨🇳 Shanghai, China</option>
          <option>🇨🇳 Ningbo-Zhoushan, China</option>
          <option>🇨🇳 Shenzhen, China</option>
          <option>🇸🇬 Singapore Port</option>
          <option>🇮🇳 Mundra, India</option>
          <option>🇮🇳 Nhava Sheva (JNPT), India</option>
        </optgroup>
        <optgroup label="🇷🇺 Russia & CIS">
          <option>🇷🇺 St. Petersburg, Russia</option>
          <option>🇷🇺 Novorossiysk, Russia</option>
          <option>🇷🇺 Vladivostok, Russia</option>
        </optgroup>
        <optgroup label="🇿🇦 Africa Hubs">
          <option>🇿🇦 Durban, South Africa</option>
          <option>🇿🇦 Cape Town, South Africa</option>
          <option>🇪🇬 Port Said, Egypt</option>
          <option>🇲🇦 Tanger Med, Morocco</option>
        </optgroup>
      </select>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// DATA (Pakistan routes ADDED, all original kept)
// ═══════════════════════════════════════════
const containerData = {
  "20' Dry": { length: "5.895", width: "2.350", height: "2.392", lengthFt: "19.34", widthFt: "7.709", heightFt: "7.847", doorW: "2.340", doorWFt: "29.061", doorH: "2.292", doorHFt: "7.519", capacity: "33", tare: "2,350", tareLb: "5,181", maxCargo: "28,130", maxCargoLb: "62,017", color: "#3b9ecf" },
  "40' Dry": { length: "12.029", width: "2.350", height: "2.392", lengthFt: "39.465", widthFt: "7.709", heightFt: "7.847", doorW: "2.340", doorWFt: "29.061", doorH: "2.292", doorHFt: "7.519", capacity: "67", tare: "3,780", tareLb: "8,333", maxCargo: "26,700", maxCargoLb: "58,863", color: "#c0392b" },
  "40' Dry High Cube": { length: "12.024", width: "2.350", height: "2.697", lengthFt: "39.448", widthFt: "7.709", heightFt: "8.848", doorW: "2.340", doorWFt: "29.061", doorH: "2.597", doorHFt: "8.520", capacity: "76", tare: "4,020", tareLb: "8,863", maxCargo: "26,460", maxCargoLb: "58,334", color: "#1a5276" },
  "45' Dry High Cube": { length: "13.556", width: "2.352", height: "2.700", lengthFt: "44.475", widthFt: "7.716", heightFt: "8.858", doorW: "2.340", doorWFt: "29.061", doorH: "2.597", doorHFt: "8.520", capacity: "86", tare: "4,800", tareLb: "10,582", maxCargo: "27,700", maxCargoLb: "61,068", color: "#1e8449" },
  "20' Open Top": { length: "5.888", width: "2.345", height: "2.315", lengthFt: "19.317", widthFt: "7.693", heightFt: "7.595", doorW: "2.286", doorWFt: "7.5", doorH: "2.184", doorHFt: "7.165", capacity: "32", tare: "2,250", tareLb: "5,622", maxCargo: "30,480", maxCargoLb: "67,197", color: "#2980b9" },
  "40' Open Top": { length: "12.029", width: "2.342", height: "2.326", lengthFt: "39.465", widthFt: "7.683", heightFt: "7.595", doorW: "2.341", doorWFt: "7.68", doorH: "2.274", doorHFt: "7.46", capacity: "65", tare: "3,810", tareLb: "8,400", maxCargo: "26,670", maxCargoLb: "58,797", color: "#c0392b" },
  "20' Flat Rack": { length: "5.638", width: "2.194", height: "2.233", lengthFt: "18.497", widthFt: "7.198", heightFt: "7.326", doorW: "0.00", doorWFt: "0", doorH: "0.00", doorHFt: "0", capacity: "0", tare: "2,900", tareLb: "6,393", maxCargo: "42,100", maxCargoLb: "92,815", color: "#2e86c1" },
  "40' Flat Rack": { length: "11.652", width: "2.245", height: "2.265", lengthFt: "38.228", widthFt: "7.365", heightFt: "7.431", doorW: "0.00", doorWFt: "0", doorH: "2.274", doorHFt: "7.46", capacity: "0", tare: "5,900", tareLb: "13,007", maxCargo: "49,100", maxCargoLb: "108,247", color: "#c0392b" },
  "20' Reefer": { length: "5.450", width: "2.280", height: "2.159", lengthFt: "17.881", widthFt: "7.5", heightFt: "7.083", doorW: "2.290", doorWFt: "7.5", doorH: "2.264", doorHFt: "7.428", capacity: "28", tare: "2,860", tareLb: "6,305", maxCargo: "29,140", maxCargoLb: "64,242", color: "#2e86c1" },
  "40' Reefer": { length: "11.599", width: "2.290", height: "2.425", lengthFt: "38.054", widthFt: "7.513", heightFt: "7.956", doorW: "2.290", doorWFt: "7.513", doorH: "2.557", doorHFt: "8.389", capacity: "67", tare: "4,420", tareLb: "9,746", maxCargo: "29,580", maxCargoLb: "65,223", color: "#1e8449" },
};

// Pakistan routes first, then all original international routes
const freightRoutes = [
  { from: "Karachi", to: "Jebel Ali, Dubai", price: 485.00, change: -5.20, spark: [520, 510, 505, 500, 495, 490, 485] },
  { from: "Karachi", to: "Shanghai", price: 1125.00, change: 8.75, spark: [980, 1020, 1050, 1080, 1100, 1110, 1125] },
  { from: "Karachi", to: "Rotterdam", price: 1890.50, change: -12.30, spark: [2200, 2150, 2080, 2010, 1950, 1920, 1890] },
  { from: "China", to: "Karachi", price: 950.00, change: -18.40, spark: [1200, 1150, 1100, 1050, 1000, 975, 950] },
  { from: "Lahore (ICD)", to: "Karachi Port", price: 320.00, change: 2.10, spark: [310, 312, 315, 316, 318, 319, 320] },
  { from: "Gwadar", to: "Salalah, Oman", price: 410.00, change: -3.50, spark: [430, 425, 422, 418, 415, 412, 410] },
  { from: "Gwadar", to: "Jebel Ali, Dubai", price: 375.00, change: 1.20, spark: [365, 368, 370, 371, 373, 374, 375] },
  { from: "China", to: "Spain", price: 1543.75, change: -23.15, spark: [2100, 2300, 2600, 2100, 1800, 1600, 1543] },
  { from: "China", to: "France", price: 2965.00, change: 26.17, spark: [2200, 2400, 2500, 2700, 2800, 2965, 2965] },
  { from: "China", to: "Turkey", price: 2132.50, change: -14.27, spark: [2500, 2400, 2300, 2200, 2100, 2132, 2132] },
  { from: "China", to: "Italy", price: 1776.67, change: -40.03, spark: [3000, 2800, 2500, 2200, 1900, 1776, 1776] },
  { from: "China", to: "Romania", price: 2933.75, change: 44.88, spark: [2000, 2100, 2300, 2500, 2700, 2933, 2933] },
  { from: "China", to: "Bulgaria", price: 2137.50, change: 1.79, spark: [2100, 2130, 2120, 2140, 2130, 2137, 2137] },
  { from: "China", to: "Greece", price: 2025.00, change: -7.95, spark: [2200, 2150, 2100, 2080, 2050, 2025, 2025] },
  { from: "China", to: "Israel", price: 2869.71, change: 25.56, spark: [2200, 2300, 2500, 2600, 2700, 2869, 2869] },
  { from: "China", to: "Slovenia", price: 1953.75, change: -22.67, spark: [2500, 2400, 2200, 2100, 2000, 1953, 1953] },
  { from: "China", to: "USA", price: 716.25, change: -77.61, spark: [3200, 2800, 2200, 1500, 900, 716, 716] },
  { from: "India", to: "Turkey", price: 3867.50, change: 0, spark: [3867, 3867, 3867, 3867, 3867, 3867, 3867] },
  { from: "India", to: "USA", price: 1687.50, change: 0, spark: [1687, 1687, 1687, 1687, 1687, 1687, 1687] },
];

const incoterms = [
  { code: "EXW", name: "Ex Works", risk: "Agreed Place", sellerWidth: "12%", buyerStart: "12%" },
  { code: "FCA", name: "Free Carrier", risk: "Agreed Place", sellerWidth: "22%", buyerStart: "22%" },
  { code: "FAS", name: "Free Along Side Ship", risk: "Port of Shipment", sellerWidth: "30%", buyerStart: "30%" },
  { code: "FOB", name: "Free On Board", risk: "Port of Shipment", sellerWidth: "40%", buyerStart: "40%" },
  { code: "CFR", name: "Cost And Freight", risk: "Port of Destination", sellerWidth: "50%", buyerStart: "50%" },
  { code: "CIF", name: "Cost Insurance And Freight", risk: "Port of Destination", sellerWidth: "50%", buyerStart: "50%" },
  { code: "CPT", name: "Cost Paid To", risk: "Port of Destination", sellerWidth: "65%", buyerStart: "65%" },
  { code: "CIP", name: "Carrier & Insurance Paid To", risk: "Port of Destination", sellerWidth: "65%", buyerStart: "65%" },
  { code: "DAP", name: "Delivery At Terminal", risk: "Port of Destination", sellerWidth: "80%", buyerStart: "80%" },
  { code: "DPU", name: "Delivery At Place", risk: "Place of Destination", sellerWidth: "88%", buyerStart: "88%" },
  { code: "DDP", name: "Delivery Duty Paid", risk: "Destination", sellerWidth: "95%", buyerStart: "95%" },
];

const incoLocations = ["Factory", "First Carrier", "Alongside Ship", "On Board", "Air/Ocean Carrier", "On Arrival", "Alongside Ship", "Last Carrier", "Destination Place", "Buyers Warehouse"];

const faqData = [
  { q: "What is CargoX?", a: "CargoX is a tech-powered freight forwarding platform based in Lahore, Pakistan. We help businesses ship cargo globally via ocean, air, and land with instant quotes, real-time tracking, and customs clearance support." },
  { q: "What shipping services do you offer?", a: "We offer Ocean Freight (FCL & LCL), Air Freight, Customs Clearance, Warehousing & Storage, Door-to-Door Delivery, and real-time shipment tracking across 25+ countries." },
  { q: "How do I get a freight quote?", a: "Go to the Search A Quote page, select Ocean or Air, choose your origin and destination ports, enter your cargo details, and click SEARCH. You can also WhatsApp us directly for personalized quotes." },
  { q: "Which countries do you ship to?", a: "We currently serve routes across Pakistan, UAE, China, Europe, USA, India, and Southeast Asia. We are expanding to 25+ countries by end of 2026." },
  { q: "How can I track my shipment?", a: "Use the Global Tracking Hub page. Enter your MBL number, Container ID, or Booking number to get real-time status updates." },
  { q: "What are your payment methods?", a: "We accept bank transfers, JazzCash, EasyPaisa, and international wire transfers. Credit terms available for verified businesses." },
  { q: "Do you handle customs clearance?", a: "Yes! Full customs brokerage including import/export documentation, duty calculations, and clearance at all major Pakistan ports." },
  { q: "What is an Incoterm?", a: "Incoterms are international commercial terms defining buyer and seller responsibilities. Visit our Incoterms page for a complete visual guide." },
  { q: "How do I contact CargoX?", a: "WhatsApp: +92 300 8661639 (PK) or +971 567490093 (UAE). Email: info@cargox.pk. Or visit our Contact page." },
  { q: "Is CargoX available for small businesses?", a: "Absolutely! We serve businesses of all sizes with competitive rates and the same level of service." },
];

// ═══════════════════════════════════════════
// NEW: FLOATING WHATSAPP (both PK + UAE)
// ═══════════════════════════════════════════
const WhatsAppFloat = () => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 999 }}>
      {open && (
        <div style={{ background: C.white, borderRadius: "16px", boxShadow: "0 8px 40px rgba(0,0,0,.15)", width: "300px", marginBottom: "12px", overflow: "hidden" }}>
          <div style={{ background: "#25D366", padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ color: C.white, fontWeight: 700, fontSize: "15px" }}>Chat with CargoX</div><div style={{ color: "rgba(255,255,255,.8)", fontSize: "12px" }}>We reply within minutes</div></div>
            <div onClick={() => setOpen(false)} style={{ cursor: "pointer", color: C.white }}><XIcon /></div>
          </div>
          <div style={{ padding: "16px" }}>
            <div style={{ background: "#f0f0f0", borderRadius: "12px", padding: "12px 16px", fontSize: "13px", color: "#333", marginBottom: "16px", lineHeight: 1.5 }}>Assalam o Alaikum! Welcome to CargoX. How can we help you today?</div>
            <div style={{ fontSize: "12px", fontWeight: 600, color: C.gray500, marginBottom: "10px" }}>Choose your region:</div>
            <a href="https://wa.me/923008661639?text=Assalam%20o%20Alaikum!%20I%20need%20a%20shipping%20quote%20from%20CargoX." target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", border: `1px solid ${C.gray200}`, borderRadius: "10px", textDecoration: "none", color: C.dark, marginBottom: "8px", cursor: "pointer" }}>
              <span style={{ fontSize: "20px" }}>🇵🇰</span><div><div style={{ fontSize: "13px", fontWeight: 600 }}>Pakistan Office</div><div style={{ fontSize: "11px", color: C.gray500 }}>+92 300 8661639</div></div>
            </a>
            <a href="https://wa.me/971567490093?text=Hello!%20I%20need%20a%20shipping%20quote%20from%20CargoX." target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", border: `1px solid ${C.gray200}`, borderRadius: "10px", textDecoration: "none", color: C.dark, cursor: "pointer" }}>
              <span style={{ fontSize: "20px" }}>🇦🇪</span><div><div style={{ fontSize: "13px", fontWeight: 600 }}>UAE Office</div><div style={{ fontSize: "11px", color: C.gray500 }}>+971 567 490 093</div></div>
            </a>
          </div>
        </div>
      )}
      <div onClick={() => setOpen(!open)} style={{ width: "60px", height: "60px", borderRadius: "50%", background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 4px 16px rgba(37,211,102,.4)" }}>
        {open ? <span style={{color:"#fff",fontSize:"24px"}}>✕</span> : <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// NEW: CHATBOT
// ═══════════════════════════════════════════
const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Assalam o Alaikum! I'm CargoX Assistant. How can I help?" }]);
  const [inputVal, setInputVal] = useState("");
  const quickReplies = ["Get a quote", "Track shipment", "Container sizes", "Contact info", "Services offered"];
  const getResponse = (q) => {
    const ql = q.toLowerCase();
    if (ql.includes("quote")||ql.includes("price")||ql.includes("rate")) return "Go to 'Search A Quote' page for instant rates. Or WhatsApp us at +92 300 8661639!";
    if (ql.includes("track")||ql.includes("shipment")||ql.includes("status")) return "Use the 'Global Tracking Hub' — enter your MBL, Container, or Booking number. Or WhatsApp us your reference.";
    if (ql.includes("container")||ql.includes("dimension")||ql.includes("size")) return "We support all types: 20'/40' Dry, High Cube, Open Top, Flat Rack, Reefer. See our Container Dimensions page.";
    if (ql.includes("contact")||ql.includes("phone")||ql.includes("email")) return "Pakistan: +92 300 8661639\nUAE: +971 567 490 093\nEmail: info@cargox.pk\nOffice: Lahore, Pakistan";
    if (ql.includes("service")||ql.includes("offer")) return "Ocean Freight (FCL/LCL), Air Freight, Customs Clearance, Warehousing, Door-to-Door, Live Tracking. 25+ countries!";
    if (ql.includes("incoterm")) return "Visit our Incoterms page for a complete visual guide from EXW to DDP.";
    if (ql.includes("pakistan")||ql.includes("karachi")||ql.includes("lahore")) return "HQ in Lahore, Pakistan. We serve KPT, Port Qasim, Gwadar + UAE office.";
    return "For detailed help, WhatsApp us at +92 300 8661639 or visit our Contact page!";
  };
  const handleSend = (text) => {
    const q = text || inputVal;
    if (!q.trim()) return;
    const newMsgs = [...msgs, { from: "user", text: q }];
    setMsgs(newMsgs);
    setInputVal("");
    setTimeout(() => setMsgs([...newMsgs, { from: "bot", text: getResponse(q) }]), 600);
  };
  if (!open) return (
    <div onClick={() => setOpen(true)} style={{ position: "fixed", bottom: "24px", left: "24px", zIndex: 999, width: "56px", height: "56px", borderRadius: "50%", background: C.green, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: `0 4px 16px ${C.green}66`, color: C.white }}>
      <MessageIcon />
    </div>
  );
  return (
    <div style={{ position: "fixed", bottom: "24px", left: "24px", zIndex: 999, width: "360px", borderRadius: "16px", boxShadow: "0 8px 40px rgba(0,0,0,.15)", overflow: "hidden", background: C.white }}>
      <div style={{ background: C.dark, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><div style={{ color: C.white, fontWeight: 700, fontSize: "15px" }}>CargoX Assistant</div><div style={{ color: C.gray400, fontSize: "11px" }}>Ask me anything about shipping</div></div>
        <div onClick={() => setOpen(false)} style={{ cursor: "pointer", color: C.white }}><XIcon /></div>
      </div>
      <div style={{ height: "300px", overflowY: "auto", padding: "16px" }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: "flex", justifyContent: m.from === "user" ? "flex-end" : "flex-start", marginBottom: "10px" }}>
            <div style={{ maxWidth: "80%", padding: "10px 14px", borderRadius: m.from === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: m.from === "user" ? C.green : C.gray100, color: m.from === "user" ? C.white : C.dark, fontSize: "13px", lineHeight: 1.5, whiteSpace: "pre-line" }}>{m.text}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "8px 12px", borderTop: `1px solid ${C.gray200}` }}>
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "8px" }}>
          {quickReplies.map(r => <button key={r} onClick={() => handleSend(r)} style={{ ...baseBtn, padding: "4px 10px", fontSize: "11px", background: C.gray100, color: C.gray600, border: `1px solid ${C.gray200}`, borderRadius: "12px" }}>{r}</button>)}
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <input value={inputVal} onChange={e => setInputVal(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSend()} placeholder="Type a message..." style={{ ...input, flex: 1 }} />
          <button onClick={() => handleSend()} style={{ ...baseBtn, padding: "8px 12px", background: C.green, color: C.white, borderRadius: "8px" }}><SendIcon /></button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// NAVBAR (FIXED: CargoX branding, AR initials, Contact+FAQ added to Tools)
// ═══════════════════════════════════════════
const Navbar = ({ page, setPage }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const quoteBookItems = [
    { label: "Book Now", desc: "Access real-time rates and secure your bookings instantly", page: "quote" },
    { label: "My Quotes", desc: "Track and manage every stage of your quote requests", page: "myquotes" },
  ];
  const shipmentsItems = [
    { label: "Shipment Map", desc: "Track every shipment's status at a glance", page: "tracking" },
    { label: "Shipment Tracker", desc: "Track shipments, identify delays, and view risk levels", page: "tracking" },
    { label: "Shipment Calendar", desc: "Track departures and arrivals on a calendar view", page: "calendar" },
    { label: "Search & Ship", desc: "Search existing shipments and initiate new ones", page: "tracking" },
  ];
  const toolsItems = [
    { label: "Schedule", desc: "Optimize planning with multiple carrier options", page: "schedule" },
    { label: "Freight Dictionary", desc: "Explore key terms in shipping and forwarding", page: "blacklist" },
    { label: "Payment Overview", desc: "View all your invoices and their current status", page: "myquotes" },
    { label: "Blog", desc: "Dive deep into shipping and industry trends", page: "freight" },
    { label: "Ocean Rate Index", desc: "Daily updated ocean rates index", page: "freight" },
    { label: "Container Dimensions", desc: "Container Specs, Weight & Capacities", page: "containers" },
    { label: "Incoterms", desc: "Incoterms Responsibility Overview", page: "incoterms" },
    { label: "Help Center", desc: "FAQs, guides and support", page: "faq" },
    { label: "Contact Us", desc: "Get in touch with our team", page: "contact" },
  ];

  const NavMenu = ({ items, title, desc }) => (
    <div style={{ position: "absolute", top: "100%", left: 0, background: C.white, borderRadius: "10px", boxShadow: "0 8px 32px rgba(0,0,0,.12)", padding: "0", zIndex: 100, display: "flex", minWidth: "600px", overflow: "hidden" }} onMouseLeave={() => setOpenMenu(null)}>
      <div style={{ flex: 1, padding: "20px" }}>
        {items.map((item, i) => (
          <div key={i} onClick={() => { setPage(item.page); setOpenMenu(null); }} style={{ padding: "12px 16px", borderRadius: "8px", cursor: "pointer", transition: "background .15s" }} onMouseEnter={e => e.currentTarget.style.background = C.gray100} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <div style={{ fontSize: "14px", fontWeight: 600, color: C.dark }}>{item.label}</div>
            <div style={{ fontSize: "12px", color: C.gray500, marginTop: "2px" }}>{item.desc}</div>
          </div>
        ))}
      </div>
      <div style={{ width: "260px", background: C.dark, padding: "28px", color: C.white }}>
        <div style={{ fontSize: "15px", fontWeight: 700, marginBottom: "8px" }}>{title}</div>
        <div style={{ fontSize: "13px", color: C.gray400, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );

  return (
    <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", height: "64px", background: C.white, borderBottom: `1px solid ${C.gray200}`, position: "sticky", top: 0, zIndex: 50 }}>
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        <div onClick={() => setPage("quote")} style={{ fontWeight: 900, fontSize: "24px", cursor: "pointer", letterSpacing: "-1px", color: C.dark, fontFamily: "'Trebuchet MS', sans-serif" }}>
          CARGO<span style={{ color: C.green, fontWeight: 900 }}>X</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <div onClick={() => setPage("quote")} style={{ padding: "8px 10px", cursor: "pointer", color: C.gray500 }}><HomeIcon /></div>
          {[["QUOTE & BOOK", quoteBookItems, "QUOTE & BOOK", "Discover competitive rates and streamline your bookings."],
            ["MY SHIPMENTS", shipmentsItems, "MY SHIPMENTS", "Easily manage and track shipments for simplified logistics"],
            ["TOOLS", toolsItems, "TOOLS", "Equipping you with the vital resources for success"]
          ].map(([lbl, items, title, desc], i) => (
            <div key={i} style={{ position: "relative" }} onMouseEnter={() => setOpenMenu(lbl)} onMouseLeave={() => setOpenMenu(null)}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "8px 12px", cursor: "pointer", fontSize: "13px", fontWeight: 600, color: C.dark, borderRadius: "6px", transition: "background .15s" }}>
                {lbl} <ChevDown />
              </div>
              {openMenu === lbl && <NavMenu items={items} title={title} desc={desc} />}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button onClick={() => setPage("tracking")} style={{ ...pill, background: C.navy }}>Track Shipments</button>
        <button onClick={() => setPage("quote")} style={{ ...pill, background: C.green }}>Instant Quote</button>
        <div style={{ position: "relative", cursor: "pointer", marginLeft: "4px" }}><BellIcon /></div>
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700 }}>AR</div>
      </div>
    </nav>
  );
};

// ═══════════════════════════════════════════
// PAGE: SEARCH A QUOTE (FULL — your original with WhatsApp + port dropdowns + "Why CargoX" section added below)
// ═══════════════════════════════════════════
const QuotePage = () => {
  const [tab, setTab] = useState("ocean");
  const [searchTotal, setSearchTotal] = useState(false);
  const [insurance, setInsurance] = useState(false);
  const [customs, setCustoms] = useState(false);
  const [dangerous, setDangerous] = useState(false);
  const [units, setUnits] = useState(1);
  const [weight, setWeight] = useState("0");
  const [dimL, setDimL] = useState(""); const [dimW, setDimW] = useState(""); const [dimH, setDimH] = useState("");
  const [rows, setRows] = useState([0]);

  const isOcean = tab === "ocean";
  const vol = ((parseFloat(dimL || 0) * parseFloat(dimW || 0) * parseFloat(dimH || 0)) / 1000000).toFixed(2);

  const handleWhatsAppSearch = () => {
    const phoneNumber = "923008661639";
    const message = `*New CargoX Inquiry*%0A*Service:* ${tab.toUpperCase()}%0A*Weight:* ${weight} KG%0A*Units:* ${units}%0A*Dimensions:* ${dimL}x${dimW}x${dimH}%0A*Customs:* ${customs ? 'Yes' : 'No'}%0A*Insurance:* ${insurance ? 'Yes' : 'No'}%0APlease provide a quote!`;
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${C.dark} 0%, #1e3a8a 50%, #2563eb 100%)`, padding: "44px 0 0", position: "relative", overflow: "hidden" }}>
        <h1 style={{ textAlign: "center", color: C.white, fontSize: "34px", fontWeight: 700, fontStyle: "italic", marginBottom: "28px" }}>Search A Quote</h1>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {[["ocean", <ShipIcon />, "Ocean"], ["air", <PlaneIcon />, "Air"]].map(([k, icon, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "13px 30px", fontSize: "15px", fontWeight: 600, border: "none", cursor: "pointer", background: tab === k ? C.white : "rgba(255,255,255,.12)", color: tab === k ? C.dark : C.white, borderRadius: "8px 8px 0 0", transition: "all .2s" }}>{icon}{lbl}</button>
          ))}
          <button style={{ display: "flex", alignItems: "center", gap: "8px", padding: "13px 30px", fontSize: "15px", fontWeight: 600, border: "none", cursor: "pointer", background: "rgba(255,255,255,.12)", color: C.white, borderRadius: "8px 8px 0 0" }}><ClockIcon /> HISTORY <ChevDown /></button>
        </div>

        <div style={{ background: C.white, maxWidth: "1200px", margin: "0 auto", borderRadius: "0 8px 8px 8px", padding: "28px 32px", boxShadow: "0 6px 30px rgba(0,0,0,.1)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "20px", marginBottom: "16px" }}>
            <PortSelectFull labelText="Origin Port" />
            <PortSelectFull labelText="Destination Port" />
            <div>
              <div style={label}>Ready Date</div>
              <input type="date" defaultValue="2026-03-28" style={{ ...input, cursor: "pointer", color: C.dark, fontSize: "13px", height: "42px" }} />
            </div>
          </div>

          {isOcean && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", padding: "14px 0", borderTop: `1px solid ${C.gray100}` }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: C.dark }}>Search By Total Shipment</span>
              <Toggle on={searchTotal} onClick={() => setSearchTotal(!searchTotal)} />
            </div>
          )}

          {rows.map((_, idx) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: isOcean ? "180px 180px 1fr 140px 140px" : "170px 200px 1fr 140px", gap: "12px", alignItems: "end", marginBottom: "8px" }}>
              <div>
                {idx === 0 && <div style={label}>Package Type</div>}
                <select style={input}><option>Pallets</option><option>Boxes / Cartons</option><option>Crates (Wooden)</option><option>Drums / Barrels</option><option>Loose Cargo (LCL)</option></select>
              </div>
              <div>
                {idx === 0 && <div style={label}>Type / Spec</div>}
                <select style={input}><option>Euro Pallet (120x80)</option><option>Standard (120x100)</option><option>US Pallet (48"x40")</option><option>Custom Size</option></select>
              </div>
              <div>
                {idx === 0 && <div style={label}>Dimension (LxWxH)</div>}
                <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                  <input placeholder="L" value={dimL} onChange={e => setDimL(e.target.value)} style={{ ...input, border: "none", width: "33%", textAlign: "center" }} />
                  <input placeholder="W" value={dimW} onChange={e => setDimW(e.target.value)} style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, width: "33%", textAlign: "center" }} />
                  <input placeholder="H" value={dimH} onChange={e => setDimH(e.target.value)} style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, width: "34%", textAlign: "center" }} />
                </div>
              </div>
              <div>
                {idx === 0 && <div style={label}>Total Weight</div>}
                <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px" }}>
                  <input placeholder="0" value={weight} onChange={e => setWeight(e.target.value)} style={{ ...input, border: "none", flex: 1 }} />
                  <select style={{ background: C.gray100, border: "none", borderLeft: `1px solid ${C.gray200}`, fontSize: "11px", padding: "0 5px" }}><option>KG</option><option>LBS</option></select>
                </div>
              </div>
              <div>
                {idx === 0 && <div style={label}>Quantity</div>}
                <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.gray200}`, borderRadius: "6px" }}>
                  <button onClick={() => setUnits(Math.max(1, units - 1))} style={{ width: "36px", height: "40px", border: "none", background: "none", cursor: "pointer", fontSize: "18px", color: C.gray500 }}>−</button>
                  <span style={{ flex: 1, textAlign: "center", fontSize: "13px", fontWeight: 600, color: C.dark }}>{units}</span>
                  <button onClick={() => setUnits(units + 1)} style={{ width: "36px", height: "40px", border: "none", background: "none", cursor: "pointer", fontSize: "18px", color: C.green }}>+</button>
                </div>
              </div>
            </div>
          ))}

          {isOcean && (
            <div style={{ display: "flex", gap: "20px", padding: "10px 0", fontSize: "13px", color: C.gray500, borderBottom: `1px solid ${C.gray100}` }}>
              <strong style={{ color: C.dark }}>Total Shipment</strong>
              <span>Volume <strong style={{ color: C.dark }}>{vol} CBM</strong></span>
              <span>Weight <strong style={{ color: C.dark }}>{parseFloat(weight || 0) * units} KG</strong></span>
              <span>Units <strong style={{ color: C.dark }}>{units}</strong></span>
            </div>
          )}

          <div onClick={() => setRows([...rows, rows.length])} style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "8px", padding: "14px", cursor: "pointer", fontWeight: 600, fontSize: "14px", color: C.dark }}><PlusCircle /> Add A Row</div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 0", borderTop: `1px solid ${C.gray100}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "15px", fontWeight: 700, color: C.dark }}>Customs & Insurance</span>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ fontSize: "13px", color: C.gray500 }}>Insurance</span><Toggle on={insurance} onClick={() => setInsurance(!insurance)} /></div>
              {!isOcean && <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: C.gray500, cursor: "pointer" }}><input type="checkbox" style={{ accentColor: C.green }} /> Only Local Charges</label>}
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: C.gray500, cursor: "pointer" }}><input type="checkbox" checked={customs} onChange={e => setCustoms(e.target.checked)} style={{ accentColor: C.green }} /> I Need Customs Clearance</label>
              <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: C.gray500, cursor: "pointer" }}><input type="checkbox" checked={dangerous} onChange={e => setDangerous(e.target.checked)} style={{ accentColor: C.green }} /> My Shipment Is Dangerous <AlertTriangle /></label>
            </div>
            <button onClick={handleWhatsAppSearch} style={{ ...pill, background: C.dark, padding: "14px 48px", fontSize: "15px", letterSpacing: "1px" }}>SEARCH</button>
          </div>
        </div>
        <div style={{ height: "40px" }} />
      </div>

      {/* Why CargoX Section (NEW) */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "48px 28px" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "3px", color: C.green, textTransform: "uppercase", marginBottom: "8px" }}>Why choose us</div>
          <h2 style={{ fontSize: "32px", fontWeight: 800, color: C.dark }}>Pakistan's Smartest Freight Platform</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "40px" }}>
          {[
            ["🚢", "Ocean Freight", "FCL & LCL shipping from Pakistan to 25+ countries with competitive rates."],
            ["✈️", "Air Freight", "Express and standard air cargo. Fast, reliable, and fully tracked."],
            ["📦", "Customs Clearance", "Complete customs brokerage at KPT, Port Qasim, and Gwadar."],
            ["🏭", "Warehousing", "Secure storage facilities with inventory management across Pakistan."],
            ["🚛", "Door-to-Door", "End-to-end delivery from supplier to your warehouse, worldwide."],
            ["📍", "Live Tracking", "Real-time GPS tracking with instant WhatsApp notifications."],
          ].map(([icon, title, desc], i) => (
            <div key={i} style={{ background: C.white, borderRadius: "12px", padding: "24px", border: `1px solid ${C.gray200}`, transition: "box-shadow .2s" }} onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,.08)"} onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>{icon}</div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: C.dark, marginBottom: "6px" }}>{title}</div>
              <div style={{ fontSize: "13px", color: C.gray500, lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", padding: "36px 0", borderTop: `1px solid ${C.gray200}`, borderBottom: `1px solid ${C.gray200}` }}>
          {[["150+", "Freight Partners"], ["25+", "Countries Served"], ["5,000+", "Shipments Tracked"], ["99.2%", "On-Time Delivery"]].map(([num, lbl], i) => (
            <div key={i}>
              <div style={{ fontSize: "36px", fontWeight: 900, color: C.green }}>{num}</div>
              <div style={{ fontSize: "13px", color: C.gray500, marginTop: "4px" }}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: OCEAN FREIGHT INDEX (FIXED: CargoX branding, Pakistan routes first)
// ═══════════════════════════════════════════
const FreightIndexPage = () => {
  const [selected, setSelected] = useState(0);
  const [period, setPeriod] = useState("3M");
  const route = freightRoutes[selected];
  return (
    <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "32px 28px" }}>
      <h2 style={sectionTitle}>CargoX Freight Index — 28 Mar, 2026</h2>
      <div style={{ display: "flex", gap: "24px", marginTop: "20px" }}>
        <div style={{ width: "400px", flexShrink: 0 }}>
          <div style={{ fontSize: "13px", color: C.gray500, marginBottom: "12px" }}>Big Movers</div>
          <div style={{ fontSize: "13px", marginBottom: "20px" }}>
            <span>China to Romania <span style={{ color: "#10B981" }}>↑ 44.88%</span></span>
            <span style={{ marginLeft: "16px" }}>China to USA <span style={{ color: C.red }}>↓ -77.61%</span></span>
          </div>
          <div style={{ maxHeight: "580px", overflowY: "auto" }}>
          {freightRoutes.map((r, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderRadius: "10px", cursor: "pointer", background: i === selected ? `linear-gradient(135deg, ${C.dark}, #2d4a5e)` : C.white, color: i === selected ? C.white : C.dark, marginBottom: "4px", transition: "all .2s", border: i === selected ? "none" : `1px solid ${C.gray200}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ShipIcon />
                <span style={{ fontSize: "14px", fontWeight: 500 }}>{r.from} → {r.to}</span>
              </div>
              <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>${r.price.toLocaleString()}<span style={{ fontSize: "11px", fontWeight: 400 }}>/Teu</span></div>
                  <div style={{ fontSize: "12px", color: r.change >= 0 ? (i === selected ? "#7fff7f" : "#10B981") : (i === selected ? "#ff9f9f" : C.red) }}>
                    {r.change >= 0 ? "↑" : "↓"} {r.change >= 0 ? "+" : ""}{r.change.toFixed(2)}%
                  </div>
                </div>
                <Sparkline data={r.spark} color={r.change >= 0 ? (i === selected ? "#7fff7f" : "#10B981") : (i === selected ? "#ff9f9f" : C.red)} />
              </div>
            </div>
          ))}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "36px", fontWeight: 800, color: C.dark, lineHeight: 1.2, marginBottom: "16px" }}>CargoX Container Freight Index: Up-To-Date Global Container Rates</h1>
          <p style={{ fontSize: "15px", color: C.gray600, lineHeight: 1.6, marginBottom: "24px" }}>Worldwide freight rates fluctuate constantly. CargoX's Freight Index allows you to check up-to-date shipping costs between countries, including Pakistan, Middle East, China, Europe, and more!</p>
          <div style={{ ...card, marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <div style={{ fontSize: "12px", color: C.gray500 }}>Current Rate</div>
                <div style={{ fontSize: "22px", fontWeight: 700, color: C.dark, marginTop: "4px" }}>{route.from} to {route.to}</div>
                <div style={{ fontSize: "32px", fontWeight: 800, color: C.dark }}>${route.price.toLocaleString()}<span style={{ fontSize: "16px", fontWeight: 400 }}>/Teu</span></div>
              </div>
              <div style={{ fontSize: "16px", fontWeight: 600, color: route.change >= 0 ? "#10B981" : C.red }}>
                {route.change >= 0 ? "↑" : "↓"} {route.change.toFixed(2)}%
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "24px", marginBottom: "16px", borderBottom: `2px solid ${C.gray200}`, paddingBottom: "12px" }}>
            {["Daily Prices", "Weekly Prices"].map((t, i) => (
              <span key={i} style={{ fontSize: "14px", fontWeight: 600, color: i === 1 ? C.dark : C.gray400, cursor: "pointer", borderBottom: i === 1 ? `2px solid ${C.dark}` : "none", paddingBottom: "12px", marginBottom: "-14px" }}>{t}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: "8px", marginBottom: "16px", marginTop: "16px" }}>
            {["3 M", "1 Y", "2 Y", "3 Y"].map(p => (
              <button key={p} onClick={() => setPeriod(p)} style={{ ...baseBtn, padding: "8px 16px", background: period === p ? C.green : C.white, color: period === p ? C.white : C.gray600, border: `1px solid ${period === p ? C.green : C.gray200}` }}>{p}</button>
            ))}
            <span style={{ marginLeft: "auto", fontSize: "12px", color: C.gray500, alignSelf: "center" }}>12/27/2025 - 03/28/2026</span>
          </div>
          <div style={{ ...card, height: "280px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="100%" height="240" viewBox="0 0 600 200">
              {[500, 1000, 1500, 2000, 2500, 3000].map((v, i) => (
                <g key={i}><line x1="40" y1={180 - (v - 300) / 18} x2="580" y2={180 - (v - 300) / 18} stroke={C.gray200} strokeWidth="1" /><text x="5" y={185 - (v - 300) / 18} fill={C.gray400} fontSize="9">${v}</text></g>
              ))}
              <polyline points={route.spark.map((v, i) => `${40 + i * 90},${180 - (v - 300) / 18}`).join(" ")} fill="none" stroke={C.green} strokeWidth="2.5" />
              {route.spark.map((v, i) => <circle key={i} cx={40 + i * 90} cy={180 - (v - 300) / 18} r="4" fill={C.green} />)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: CONTAINERS (KEPT EXACTLY from your code, just fixed branding)
// ═══════════════════════════════════════════
const ContainersPage = () => {
  const types = Object.keys(containerData);
  const [sel, setSel] = useState(types[0]);
  const c = containerData[sel];
  return (
    <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "32px 28px" }}>
      <h1 style={sectionTitle}>Container Dimensions & Specifications</h1>
      <p style={{ fontSize: "16px", color: C.gray600, marginBottom: "28px" }}>Container size, Weight & Capacities</p>
      <div style={{ display: "flex", gap: "24px" }}>
        <div style={{ width: "200px", background: C.dark, borderRadius: "10px", padding: "20px", flexShrink: 0 }}>
          <div style={{ fontSize: "15px", fontWeight: 700, color: C.white, marginBottom: "16px" }}>Containers:</div>
          {types.map(t => (
            <div key={t} onClick={() => setSel(t)} style={{ padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: 600, color: sel === t ? C.green : C.white, textDecoration: "underline", marginBottom: "4px", background: sel === t ? "rgba(37,99,235,.1)" : "transparent" }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1, background: `linear-gradient(135deg, ${C.dark} 0%, #1e40af 100%)`, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
          <svg width="350" height="260" viewBox="0 0 350 260">
            <rect x="40" y="40" width="250" height="160" rx="4" fill={c.color} opacity=".8" stroke="#fff" strokeWidth="1" />
            <rect x="60" y="55" width="210" height="125" rx="2" fill={c.color} opacity=".6" stroke="rgba(255,255,255,.3)" strokeWidth="1" />
            <text x="120" y="125" fill="rgba(255,255,255,.5)" fontSize="16" fontWeight="700">CARGOX</text>
            <line x1="40" y1="30" x2="290" y2="30" stroke="rgba(255,255,255,.4)" strokeWidth="1" strokeDasharray="4" />
            <text x="150" y="25" fill="rgba(255,255,255,.7)" fontSize="10" textAnchor="middle">{c.width}m</text>
            <line x1="300" y1="40" x2="300" y2="200" stroke="rgba(255,255,255,.4)" strokeWidth="1" strokeDasharray="4" />
            <text x="315" y="125" fill="rgba(255,255,255,.7)" fontSize="10">{c.height}m</text>
            <text x="165" y="215" fill="rgba(255,255,255,.7)" fontSize="10" textAnchor="middle">{c.length}m</text>
          </svg>
        </div>
        <div style={{ width: "320px", flexShrink: 0 }}>
          <div style={{ borderLeft: `4px solid ${C.green}`, paddingLeft: "16px", marginBottom: "20px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 800, color: C.dark }}>{sel}</h2>
            <div style={{ fontSize: "14px", color: C.gray500 }}>Shipping Container Dimensions</div>
          </div>
          <hr style={{ border: "none", borderTop: `1px solid ${C.gray200}`, marginBottom: "20px" }} />
          {[
            ["Inside Length:", `${c.length} m | ${c.lengthFt} ft`, "Inside Width:", `${c.width} m | ${c.widthFt} ft`],
            ["Inside Height:", `${c.height} m | ${c.heightFt} ft`, "Door Width:", `${c.doorW} m | ${c.doorWFt} ft`],
            ["Door Height:", `${c.doorH} m | ${c.doorHFt} ft`, "Capacity:", `${c.capacity} m³`],
            ["Tare Weight:", `${c.tare} Kgs | ${c.tareLb} lb`, "Max Cargo Weight:", `${c.maxCargo} Kgs | ${c.maxCargoLb} lb`],
          ].map((row, i) => (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              {[0, 2].map(j => (
                <div key={j}><div style={{ fontSize: "12px", color: C.gray400 }}>{row[j]}</div><div style={{ fontSize: "14px", fontWeight: 700, color: C.dark }}>{row[j + 1]}</div></div>
              ))}
            </div>
          ))}
          <button style={{ ...baseBtn, border: `2px solid ${C.green}`, color: C.green, padding: "12px 32px", background: "transparent", marginTop: "8px" }}>Book Now</button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: INCOTERMS (KEPT EXACTLY)
// ═══════════════════════════════════════════
const IncotermsPage = () => (
  <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "32px 28px" }}>
    <h1 style={{ ...sectionTitle, marginBottom: "24px" }}>INCOTERMS</h1>
    <div style={{ display: "flex", gap: "4px", marginBottom: "32px", overflowX: "auto" }}>
      {incoLocations.map((loc, i) => (
        <div key={i} style={{ textAlign: "center", minWidth: "100px", flex: 1 }}>
          <div style={{ fontSize: "32px", marginBottom: "4px" }}>📦</div>
          <div style={{ fontSize: "11px", color: C.gray600, fontWeight: 500 }}>{loc}</div>
        </div>
      ))}
    </div>
    {incoterms.map((t, i) => (
      <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}>
        <div style={{ width: "50px", height: "36px", borderRadius: "6px", background: C.dark, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700, marginRight: "8px" }}>{t.code}</div>
        <div style={{ color: C.green, marginRight: "8px", fontSize: "16px" }}>▸</div>
        <div style={{ flex: 1, height: "36px", borderRadius: "6px", position: "relative", overflow: "hidden", background: C.gray100 }}>
          <div style={{ position: "absolute", left: 0, top: 0, height: "100%", width: t.sellerWidth, background: C.dark, borderRadius: "6px 0 0 6px", display: "flex", alignItems: "center", paddingLeft: "12px" }}>
            <span style={{ color: C.white, fontSize: "12px", fontWeight: 600, whiteSpace: "nowrap" }}>{t.name}</span>
          </div>
          <div style={{ position: "absolute", left: t.buyerStart, top: 0, height: "100%", right: 0, background: C.green, borderRadius: "0 6px 6px 0", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: "12px" }}>
            <span style={{ color: C.white, fontSize: "12px", fontWeight: 600 }}>{t.risk}</span>
          </div>
          <div style={{ position: "absolute", left: `calc(${t.sellerWidth} - 10px)`, top: "6px", width: "20px", height: "24px", borderRadius: "4px", background: C.orange, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2 }}>
            <span style={{ color: C.white, fontSize: "10px", fontWeight: 700 }}>!</span>
          </div>
        </div>
      </div>
    ))}
    <div style={{ display: "flex", gap: "24px", marginTop: "24px", fontSize: "13px" }}>
      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "14px", height: "14px", background: C.dark, borderRadius: "3px" }} /> Seller</span>
      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "14px", height: "14px", background: C.green, borderRadius: "3px" }} /> Buyer</span>
      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><div style={{ width: "14px", height: "14px", background: C.orange, borderRadius: "3px" }} /> Risk Transfer</span>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: BLACKLIST (FIXED: CargoX branding)
// ═══════════════════════════════════════════
const BlacklistPage = () => (
  <div>
    <div style={{ background: C.dark, padding: "60px 28px", textAlign: "center" }}>
      <h1 style={{ fontSize: "36px", fontWeight: 800, color: C.white, marginBottom: "28px" }}>Freight Forwarders Blacklist</h1>
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", maxWidth: "600px", margin: "0 auto" }}>
        <input placeholder="Search Company..." style={{ ...input, flex: 1, padding: "14px 20px", fontSize: "15px" }} />
        <button style={{ ...pill, background: C.green, padding: "14px 36px", fontSize: "15px" }}>SEARCH</button>
      </div>
      <p style={{ color: C.gray400, fontSize: "14px", lineHeight: 1.7, maxWidth: "600px", margin: "28px auto 0", textAlign: "left" }}>
        The Blacklist Scanner identifies if a company appears on the blacklists of selected websites. Results are based on data available at the time of the scan. CargoX does not guarantee accuracy or completeness and does not assume responsibility for any errors or omissions in the listings.
      </p>
      <p style={{ color: C.gray400, fontSize: "14px", lineHeight: 1.7, maxWidth: "600px", margin: "12px auto 0", textAlign: "left" }}>
        If you see a result, it indicates that the company appears on a blacklist. If there is no result, we did not locate the company within the websites we scanned.
      </p>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: SCHEDULE (KEPT EXACTLY)
// ═══════════════════════════════════════════
const SchedulePage = () => (
  <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 28px", textAlign: "center" }}>
    <div style={{ margin: "0 auto 32px", width: "200px", height: "200px", display: "flex", alignItems: "center", justifyContent: "center" }}><GlobeIcon /></div>
    <h1 style={{ fontSize: "30px", fontWeight: 700, color: C.dark, marginBottom: "32px" }}>Find Shipping Schedules</h1>
    <div style={{ display: "flex", gap: "12px", justifyContent: "center", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ flex: 1 }}><input placeholder="From" style={{ ...input, padding: "14px 20px", fontSize: "15px" }} /></div>
      <div style={{ display: "flex", alignItems: "center", color: C.green }}><ArrowRight /></div>
      <div style={{ flex: 1 }}><input placeholder="To" style={{ ...input, padding: "14px 20px", fontSize: "15px" }} /></div>
      <div><div style={{ fontSize: "11px", color: C.gray500, marginBottom: "4px" }}>Departing</div><DropdownField text="2 Weeks From Now" /></div>
      <button style={{ ...pill, background: C.dark, padding: "14px 36px", fontSize: "15px" }}>SEARCH</button>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: TRACKING (FULL — your complete version with filters, create shipment, table, links, WhatsApp)
// ═══════════════════════════════════════════
const TrackingPage = () => {
  const [tab, setTab] = useState("fcl");
  const [mbl, setMbl] = useState("");
  const [container, setContainer] = useState("");
  const [booking, setBooking] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [fromFilter, setFromFilter] = useState("");
  const [toFilter, setToFilter] = useState("");
  const [serviceFilter, setServiceFilter] = useState("");
  const [sortFilter, setSortFilter] = useState("created");
  const [trackingLink, setTrackingLink] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);
  const [shipments, setShipments] = useState([
    { id: "CX-2026-001", mbl: "MSCU1234567", container: "MSCU1234567-8", from: "Karachi Port (KPT)", to: "Jebel Ali, Dubai", service: "FCL", status: "Ongoing", created: "2026-03-20" },
    { id: "CX-2026-002", mbl: "HLCU9876543", container: "HLCU9876543-2", from: "Jebel Ali, Dubai", to: "Rotterdam, Netherlands", service: "FCL", status: "Confirmed", created: "2026-03-22" },
    { id: "CX-2026-003", mbl: "COSU5551234", container: "COSU5551234-1", from: "Shanghai, China", to: "Karachi Port (KPT)", service: "LCL", status: "Pending", created: "2026-03-25" },
    { id: "CX-2026-004", mbl: "EGLV7778899", container: "EGLV7778899-3", from: "Jebel Ali, Dubai", to: "Felixstowe, UK", service: "FCL", status: "Arrived", created: "2026-03-18" },
  ]);
  const [showNewForm, setShowNewForm] = useState(false);
  const [newShipment, setNewShipment] = useState({ mbl: "", container: "", from: "", to: "", service: "FCL" });
  const statusColor = { Pending: C.orange, Confirmed: C.teal, Ongoing: C.green, Arrived: C.gray400 };
  const ports = ["Karachi Port (KPT)", "Port Qasim, Karachi", "Gwadar Port", "Lahore Dry Port", "Jebel Ali, Dubai", "Khalifa Port, Abu Dhabi", "Shanghai, China", "Rotterdam, Netherlands", "Felixstowe, UK", "Singapore Port"];

  const handleTrackSearch = () => {
    const query = mbl || container || booking;
    if (!query.trim()) return;
    const msg = `*CargoX Tracking Request*%0A*Ref:* ${query}%0A*Type:* ${tab.toUpperCase()}%0APlease provide shipment status update.`;
    window.open(`https://wa.me/923008661639?text=${msg}`, "_blank");
  };

  const handleGenerateLink = () => {
    const link = `https://cargox.pk/track?ref=CX-${Date.now()}`;
    setTrackingLink(link);
    navigator.clipboard?.writeText(link).then(() => { setLinkCopied(true); setTimeout(() => setLinkCopied(false), 2500); });
  };

  const handleAddShipment = () => {
    if (!newShipment.mbl && !newShipment.container) return;
    setShipments([...shipments, { ...newShipment, id: `CX-2026-00${shipments.length + 1}`, status: "Pending", created: new Date().toISOString().slice(0, 10) }]);
    setNewShipment({ mbl: "", container: "", from: "", to: "", service: "FCL" });
    setShowNewForm(false);
  };

  const filtered = shipments.filter(s => {
    const q = searchQuery.toLowerCase();
    const matchQ = !q || s.mbl.toLowerCase().includes(q) || s.container.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
    const matchFrom = !fromFilter || s.from === fromFilter;
    const matchTo = !toFilter || s.to === toFilter;
    const matchService = !serviceFilter || s.service === serviceFilter;
    return matchQ && matchFrom && matchTo && matchService;
  }).sort((a, b) => sortFilter === "created" ? new Date(b.created) - new Date(a.created) : a.status.localeCompare(b.status));

  const counts = { Pending: shipments.filter(s => s.status === "Pending").length, Confirmed: shipments.filter(s => s.status === "Confirmed").length, Ongoing: shipments.filter(s => s.status === "Ongoing").length, Arrived: shipments.filter(s => s.status === "Arrived").length };

  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 28px" }}>
      <h2 style={sectionTitle}>Global Tracking Hub</h2>
      <p style={{ fontSize: "15px", color: C.gray600, lineHeight: 1.7, marginBottom: "20px" }}>Track any shipment by MBL, container ID, or booking number.</p>
      <div style={{ display: "flex", gap: "0", marginBottom: "20px" }}>
        {[["fcl", "FCL"], ["lcl", "LCL"], ["air", "AIR"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ ...baseBtn, display: "flex", alignItems: "center", gap: "6px", padding: "12px 28px", background: tab === k ? C.white : C.gray100, border: `1px solid ${C.gray200}`, borderBottom: tab === k ? `2px solid ${C.dark}` : `1px solid ${C.gray200}`, color: tab === k ? C.dark : C.gray500 }}>
            {k === "air" ? <PlaneIcon /> : <ShipIcon />} {l}
          </button>
        ))}
      </div>
      <div style={card}>
        <div style={{ fontSize: "13px", fontWeight: 600, color: C.gray500, marginBottom: "16px" }}>Search By MBL, Container, or Booking Number</div>
        <div style={{ display: "flex", gap: "12px" }}>
          <div style={{ flex: 1 }}><div style={label}>MBL Number</div><input placeholder="e.g. MSCU1234567" value={mbl} onChange={e => setMbl(e.target.value)} style={input} /></div>
          <div style={{ flex: 1 }}><div style={label}>Container Number</div><input placeholder="e.g. MSCU1234567-8" value={container} onChange={e => setContainer(e.target.value)} style={input} /></div>
          <div style={{ flex: 1 }}><div style={label}>Booking Number</div><input placeholder="e.g. BK-2026-001" value={booking} onChange={e => setBooking(e.target.value)} style={input} /></div>
          <div style={{ alignSelf: "flex-end" }}><button onClick={handleTrackSearch} style={{ ...pill, background: C.green, padding: "12px 32px" }}>Search</button></div>
        </div>
      </div>

      <div style={{ marginTop: "32px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 700, color: C.dark, marginBottom: "16px" }}>Track & Trace</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "16px", alignItems: "center" }}>
          <input placeholder="Search shipments..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ ...input, width: "200px" }} />
          <select value={fromFilter} onChange={e => setFromFilter(e.target.value)} style={{ ...input, width: "170px", cursor: "pointer" }}><option value="">From: All Locations</option>{ports.map(p => <option key={p}>{p}</option>)}</select>
          <select value={toFilter} onChange={e => setToFilter(e.target.value)} style={{ ...input, width: "170px", cursor: "pointer" }}><option value="">To: All Locations</option>{ports.map(p => <option key={p}>{p}</option>)}</select>
          <select value={serviceFilter} onChange={e => setServiceFilter(e.target.value)} style={{ ...input, width: "160px", cursor: "pointer" }}><option value="">Service: All</option><option>FCL</option><option>LCL</option><option>AIR</option></select>
          <select value={sortFilter} onChange={e => setSortFilter(e.target.value)} style={{ ...input, width: "180px", cursor: "pointer" }}><option value="created">Sort: Created Date</option><option value="status">Sort: Status</option></select>
        </div>

        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", alignItems: "center", flexWrap: "wrap" }}>
          <button onClick={() => setShowNewForm(!showNewForm)} style={{ ...pill, background: C.dark }}>{showNewForm ? "Cancel" : "＋ Create Tracking Shipment"}</button>
          <button onClick={handleGenerateLink} style={{ ...baseBtn, padding: "10px 16px", background: C.white, border: `1px solid ${C.gray200}`, display: "flex", alignItems: "center", gap: "6px", color: C.gray600 }}><LinkIcon /> Copy Link</button>
          {linkCopied && <span style={{ fontSize: "13px", color: "#10B981", fontWeight: 600 }}>✓ Link copied!</span>}
          {trackingLink && !linkCopied && <span style={{ fontSize: "12px", color: C.gray400, wordBreak: "break-all" }}>{trackingLink}</span>}
        </div>

        {showNewForm && (
          <div style={{ ...card, marginBottom: "20px", border: `1px solid ${C.green}` }}>
            <div style={{ fontSize: "14px", fontWeight: 700, color: C.dark, marginBottom: "16px" }}>New Tracking Shipment</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr auto", gap: "12px", alignItems: "end" }}>
              <div><div style={label}>MBL / Reference</div><input placeholder="MBL Number" value={newShipment.mbl} onChange={e => setNewShipment({ ...newShipment, mbl: e.target.value })} style={input} /></div>
              <div><div style={label}>Container No.</div><input placeholder="Container ID" value={newShipment.container} onChange={e => setNewShipment({ ...newShipment, container: e.target.value })} style={input} /></div>
              <div><div style={label}>From</div><select value={newShipment.from} onChange={e => setNewShipment({ ...newShipment, from: e.target.value })} style={{ ...input, cursor: "pointer" }}><option value="">Select Port</option>{ports.map(p => <option key={p}>{p}</option>)}</select></div>
              <div><div style={label}>To</div><select value={newShipment.to} onChange={e => setNewShipment({ ...newShipment, to: e.target.value })} style={{ ...input, cursor: "pointer" }}><option value="">Select Port</option>{ports.map(p => <option key={p}>{p}</option>)}</select></div>
              <button onClick={handleAddShipment} style={{ ...pill, background: C.green, padding: "11px 24px" }}>Add</button>
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
          {[["Pending", C.orange], ["Confirmed", C.teal], ["Ongoing", C.green], ["Arrived", C.gray400]].map(([l, c]) => (
            <StatusCard key={l} label={l} value={counts[l]} color={c} />
          ))}
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "48px", color: C.gray400, fontSize: "15px" }}>No shipments match your filters.</div>
        ) : (
          <div style={{ ...card, padding: 0, overflow: "hidden" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead><tr style={{ background: C.gray100 }}>
                {["Ref ID", "MBL", "Container", "From", "To", "Service", "Status", "Created"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: 600, color: C.gray500, borderBottom: `1px solid ${C.gray200}` }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map((s, i) => (
                  <tr key={s.id} style={{ borderBottom: `1px solid ${C.gray100}`, background: i % 2 === 0 ? C.white : "#fafbfc" }}>
                    <td style={{ padding: "12px 16px", fontWeight: 700, color: C.dark }}>{s.id}</td>
                    <td style={{ padding: "12px 16px", color: C.gray600 }}>{s.mbl}</td>
                    <td style={{ padding: "12px 16px", color: C.gray600 }}>{s.container}</td>
                    <td style={{ padding: "12px 16px", color: C.gray600 }}>{s.from}</td>
                    <td style={{ padding: "12px 16px", color: C.gray600 }}>{s.to}</td>
                    <td style={{ padding: "12px 16px" }}><span style={{ background: C.gray100, borderRadius: "12px", padding: "3px 10px", fontSize: "12px", fontWeight: 600 }}>{s.service}</span></td>
                    <td style={{ padding: "12px 16px" }}><span style={{ background: statusColor[s.status] + "22", color: statusColor[s.status], borderRadius: "12px", padding: "3px 10px", fontSize: "12px", fontWeight: 700 }}>{s.status}</span></td>
                    <td style={{ padding: "12px 16px", color: C.gray400 }}>{s.created}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: MY QUOTES (KEPT EXACTLY from your code)
// ═══════════════════════════════════════════
const MyQuotesPage = () => (
  <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 28px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px" }}>
      <h2 style={{ fontSize: "22px", fontWeight: 700, color: C.dark }}>My Quotes</h2>
      <input placeholder="Search" style={{ ...input, width: "200px" }} />
    </div>
    <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap", fontSize: "13px" }}>
      {["Last 30 Days", "From: All Locations", "To: All Locations", "Countries From: All Countries", "Countries To: All Countries"].map((f, i) => (
        <DropdownField key={i} text={f} />
      ))}
    </div>
    <div style={{ textAlign: "center", marginBottom: "28px" }}>
      <button style={{ ...pill, background: C.dark, padding: "14px 40px", fontSize: "15px" }}>SEARCH A QUOTE</button>
    </div>
    <div style={{ display: "flex", gap: "12px", marginBottom: "28px" }}>
      {[["Offers Accepted", 0, C.green], ["Offers Received", 0, C.teal], ["Waiting For Offer", 0, C.orange], ["Expired", 0, C.red]].map(([l, v, c], i) => (
        <StatusCard key={i} label={l} value={v} color={c} />
      ))}
    </div>
    <div style={{ textAlign: "center", padding: "60px", color: C.gray500, fontSize: "18px", fontWeight: 600 }}>No Results Found</div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: CALENDAR (KEPT EXACTLY from your code)
// ═══════════════════════════════════════════
const CalendarPage = () => {
  const [month] = useState(2);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const firstDay = new Date(2026, month, 1).getDay();
  const daysInMonth = new Date(2026, month + 1, 0).getDate();
  const prevDays = new Date(2026, month, 0).getDate();
  const today = 28;
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push({ day: prevDays - firstDay + 1 + i, current: false });
  for (let i = 1; i <= daysInMonth; i++) cells.push({ day: i, current: true });
  const remaining = 42 - cells.length;
  for (let i = 1; i <= remaining; i++) cells.push({ day: i, current: false });

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "32px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
        <button style={{ ...baseBtn, padding: "8px 12px", background: C.gray100, border: `1px solid ${C.gray200}` }}><ChevLeft /></button>
        <button style={{ ...baseBtn, padding: "8px 12px", background: C.gray100, border: `1px solid ${C.gray200}` }}><ChevRight /></button>
        <button style={{ ...baseBtn, padding: "8px 16px", background: C.dark, color: C.white }}>today</button>
        <h2 style={{ fontSize: "22px", fontWeight: 700, color: C.dark, marginLeft: "auto" }}>March 2026</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", border: `1px solid ${C.gray200}` }}>
        {days.map(d => (
          <div key={d} style={{ padding: "10px", textAlign: "center", fontWeight: 600, fontSize: "13px", color: C.gray600, background: C.gray100, borderBottom: `1px solid ${C.gray200}` }}>{d}</div>
        ))}
        {cells.map((cell, i) => (
          <div key={i} style={{
            padding: "8px", minHeight: "80px",
            borderRight: (i + 1) % 7 !== 0 ? `1px solid ${C.gray200}` : "none",
            borderBottom: `1px solid ${C.gray200}`,
            background: cell.current && cell.day === today ? "#fffde7" : C.white,
            opacity: cell.current ? 1 : 0.4
          }}>
            <div style={{ fontSize: "13px", fontWeight: 500, color: C.dark, textAlign: "right" }}>{cell.day}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// NEW PAGE: CONTACT US
// ═══════════════════════════════════════════
const ContactPage = () => {
  const [sent, setSent] = useState(false);
  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 28px" }}>
      <h1 style={sectionTitle}>Contact Us</h1>
      <p style={{ fontSize: "16px", color: C.gray500, marginBottom: "40px" }}>Get in touch with the CargoX team. We typically respond within 1 hour.</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
        <div>
          <div style={{ ...card, marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: `${C.green}15`, display: "flex", alignItems: "center", justifyContent: "center", color: C.green }}><PhoneIcon /></div>
              <div><div style={{ fontSize: "14px", fontWeight: 700, color: C.dark }}>Phone / WhatsApp</div></div>
            </div>
            <div style={{ fontSize: "14px", color: C.gray700, lineHeight: 2 }}>
              <div>🇵🇰 Pakistan: <strong>+92 300 8661639</strong></div>
              <div>🇦🇪 UAE: <strong>+971 567 490 093</strong></div>
            </div>
          </div>
          <div style={{ ...card, marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: `${C.green}15`, display: "flex", alignItems: "center", justifyContent: "center", color: C.green }}><MailIcon /></div>
              <div><div style={{ fontSize: "14px", fontWeight: 700, color: C.dark }}>Email</div></div>
            </div>
            <div style={{ fontSize: "14px", color: C.gray700 }}>info@cargox.pk</div>
          </div>
          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: `${C.green}15`, display: "flex", alignItems: "center", justifyContent: "center", color: C.green }}><MapPinIcon /></div>
              <div><div style={{ fontSize: "14px", fontWeight: 700, color: C.dark }}>Office</div></div>
            </div>
            <div style={{ fontSize: "14px", color: C.gray700 }}>Lahore, Pakistan</div>
          </div>
        </div>
        <div style={card}>
          <h3 style={{ fontSize: "18px", fontWeight: 700, color: C.dark, marginBottom: "20px" }}>Send us a message</h3>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontSize: "48px", marginBottom: "12px" }}>✅</div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: C.dark }}>Message Sent!</div>
              <div style={{ fontSize: "14px", color: C.gray500, marginTop: "8px" }}>We'll get back to you within 1 hour.</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div><div style={label}>Full Name</div><input placeholder="Your name" style={input} /></div>
              <div><div style={label}>Email</div><input placeholder="your@email.com" type="email" style={input} /></div>
              <div><div style={label}>Phone</div><input placeholder="+92 XXX XXXXXXX" style={input} /></div>
              <div><div style={label}>Subject</div><select style={{ ...input, cursor: "pointer" }}><option>General Inquiry</option><option>Get a Quote</option><option>Track Shipment</option><option>Customs Help</option><option>Partnership</option></select></div>
              <div><div style={label}>Message</div><textarea rows="4" placeholder="How can we help?" style={{ ...input, resize: "vertical" }} /></div>
              <button onClick={() => setSent(true)} style={{ ...pill, background: C.green, padding: "14px", fontSize: "15px", width: "100%" }}>Send Message</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// NEW PAGE: FAQ / HELP CENTER
// ═══════════════════════════════════════════
const FAQPage = () => {
  const [openIdx, setOpenIdx] = useState(null);
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 28px" }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={sectionTitle}>Help Center</h1>
        <p style={{ fontSize: "16px", color: C.gray500, marginTop: "8px" }}>Find answers to common questions about CargoX</p>
      </div>
      {faqData.map((f, i) => (
        <div key={i} style={{ background: C.white, borderRadius: "10px", border: `1px solid ${openIdx === i ? C.green : C.gray200}`, marginBottom: "10px", overflow: "hidden", transition: "border-color .2s" }}>
          <div onClick={() => setOpenIdx(openIdx === i ? null : i)} style={{ padding: "16px 20px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: "15px", fontWeight: 600, color: C.dark }}>{f.q}</div>
            <div style={{ color: C.gray400, transform: openIdx === i ? "rotate(180deg)" : "none", transition: "transform .2s" }}><ChevDown s={18} /></div>
          </div>
          {openIdx === i && <div style={{ padding: "0 20px 16px", fontSize: "14px", color: C.gray600, lineHeight: 1.7 }}>{f.a}</div>}
        </div>
      ))}
      <div style={{ textAlign: "center", marginTop: "32px", padding: "24px", background: C.gray100, borderRadius: "12px" }}>
        <div style={{ fontSize: "15px", fontWeight: 600, color: C.dark, marginBottom: "8px" }}>Still have questions?</div>
        <div style={{ fontSize: "13px", color: C.gray500, marginBottom: "16px" }}>Our team is ready to help you</div>
        <a href="https://wa.me/923008661639" target="_blank" rel="noopener noreferrer" style={{ ...pill, background: "#25D366", textDecoration: "none", display: "inline-block" }}>Chat on WhatsApp</a>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// FOOTER (FIXED: Abid Rashid Awan, Lahore, Pakistan, contact info)
// ═══════════════════════════════════════════
const Footer = ({ setPage }) => (
  <footer style={{ background: C.dark, padding: "40px 28px", marginTop: "40px" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "24px", flexWrap: "wrap", gap: "24px" }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: "28px", color: C.white, fontFamily: "'Trebuchet MS', sans-serif" }}>
            CARGO<span style={{ color: C.green }}>X</span>
          </div>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "2px", color: C.gray400, marginTop: "2px" }}>GLOBAL LOGISTICS SOLUTIONS</div>
          <div style={{ fontSize: "12px", color: C.gray500, marginTop: "12px", lineHeight: 1.8 }}>
            <div>🇵🇰 +92 300 8661639</div>
            <div>🇦🇪 +971 567 490 093</div>
            <div>✉️ info@cargox.pk</div>
            <div>📍 Lahore, Pakistan</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "48px" }}>
          {[
            ["Services", [["Ocean Freight", "quote"], ["Air Freight", "quote"], ["Customs", "quote"], ["Tracking", "tracking"]]],
            ["Tools", [["Rate Index", "freight"], ["Containers", "containers"], ["Incoterms", "incoterms"], ["Schedule", "schedule"]]],
            ["Company", [["Contact Us", "contact"], ["Help Center", "faq"], ["Blacklist", "blacklist"], ["My Quotes", "myquotes"]]],
          ].map(([title, links]) => (
            <div key={title}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: C.white, marginBottom: "12px" }}>{title}</div>
              {links.map(([l, p]) => <div key={l} onClick={() => setPage(p)} style={{ fontSize: "13px", color: C.gray500, marginBottom: "6px", cursor: "pointer" }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><span style={{ color: C.white, fontWeight: 700 }}>f</span></div>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><span style={{ color: C.white, fontWeight: 700, fontSize: "12px" }}>in</span></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid rgba(255,255,255,.1)`, paddingTop: "20px", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", gap: "12px" }}>
          <input placeholder="Type your email" style={{ ...input, background: "rgba(255,255,255,.08)", border: `1px solid rgba(255,255,255,.15)`, color: C.white, width: "260px" }} />
          <button style={{ ...pill, background: C.green }}>Sign Up</button>
        </div>
        <div style={{ fontSize: "12px", color: C.gray500 }}>© CARGOX 2026 | Abid Rashid Awan | Lahore, Pakistan</div>
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════
// MAIN APP (all pages including new Contact + FAQ)
// ═══════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("quote");
  const pages = {
    quote: <QuotePage />,
    freight: <FreightIndexPage />,
    containers: <ContainersPage />,
    incoterms: <IncotermsPage />,
    blacklist: <BlacklistPage />,
    schedule: <SchedulePage />,
    tracking: <TrackingPage />,
    myquotes: <MyQuotesPage />,
    calendar: <CalendarPage />,
    contact: <ContactPage />,
    faq: <FAQPage />,
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif", background: C.gray100, minHeight: "100vh" }}>
      <Navbar page={page} setPage={setPage} />
      <div style={{ minHeight: "80vh" }}>{pages[page]}</div>
      <Footer setPage={setPage} />
      <WhatsAppFloat />
      <ChatBot />
    </div>
  );
}