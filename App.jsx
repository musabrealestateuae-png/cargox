import { useState, useEffect } from "react";

// ═══════════════════════════════════════════
// ICONS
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
const PlusCircle = () => <svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#2ebf6a" /><path d="M12 7v10M7 12h10" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>;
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

// ═══════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════
const C = {
  dark: "#1a2332", navy: "#2d3748", green: "#2ebf6a", greenDark: "#259956",
  gray100: "#f7f8fa", gray200: "#e5e7eb", gray300: "#d1d5db", gray400: "#9ca3af",
  gray500: "#6b7280", gray600: "#4b5563", gray700: "#374151", white: "#fff",
  red: "#ef4444", orange: "#f59e0b", teal: "#0ea5e9",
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

// ═══════════════════════════════════════════
// MINI SPARKLINE
// ═══════════════════════════════════════════
const Sparkline = ({ data, color = C.green, w = 80, h = 30 }) => {
  const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return <svg width={w} height={h}><polyline points={pts} fill="none" stroke={color} strokeWidth="2" /></svg>;
};

// ═══════════════════════════════════════════
// DATA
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

const freightRoutes = [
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

// ═══════════════════════════════════════════
// NAVBAR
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
    { label: "Help Center", desc: "Step-by-step guides, FAQs and chat support", page: "blacklist" },
    { label: "Container Dimensions", desc: "Container Specs, Weight & Capacities", page: "containers" },
    { label: "Incoterms", desc: "Incoterms Responsibility Overview", page: "incoterms" },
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
        <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, color: C.white, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700 }}>KD</div>
      </div>
    </nav>
  );
};

// ═══════════════════════════════════════════
// PAGE: SEARCH A QUOTE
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

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${C.dark} 0%, #2d3e50 50%, #3a5068 100%)`, padding: "44px 0 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: "-40px", top: "-20px", width: "300px", height: "300px", borderRadius: "50%", background: "rgba(46,191,106,.08)" }} />
        <h1 style={{ textAlign: "center", color: C.white, fontSize: "34px", fontWeight: 700, fontStyle: "italic", marginBottom: "28px" }}>Search A Quote</h1>
        <div style={{ display: "flex", justifyContent: "center" }}>
          {[["ocean", <ShipIcon />, "Ocean"], ["air", <PlaneIcon />, "Air"]].map(([k, icon, lbl]) => (
            <button key={k} onClick={() => setTab(k)} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "13px 30px", fontSize: "15px", fontWeight: 600, border: "none", cursor: "pointer", background: tab === k ? C.white : "rgba(255,255,255,.12)", color: tab === k ? C.dark : C.white, borderRadius: "8px 8px 0 0", transition: "all .2s" }}>{icon}{lbl}</button>
          ))}
          <button style={{ display: "flex", alignItems: "center", gap: "8px", padding: "13px 30px", fontSize: "15px", fontWeight: 600, border: "none", cursor: "pointer", background: "rgba(255,255,255,.12)", color: C.white, borderRadius: "8px 8px 0 0" }}><ClockIcon /> HISTORY <ChevDown /></button>
        </div>

        <div style={{ background: C.white, maxWidth: "1200px", margin: "0 auto", borderRadius: "0 8px 8px 8px", padding: "28px 32px", boxShadow: "0 6px 30px rgba(0,0,0,.1)" }}>
          {/* Origin / Destination / Date */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "20px", marginBottom: "16px" }}>
            <div>
              <div style={label}>Pick up from</div>
              <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                <DropdownField icon={isOcean ? <MapPin /> : <PlaneIcon />} text={isOcean ? "Factory / ..." : "Port (FOB)"} width="130px" />
                <input placeholder={isOcean ? "Pick up address" : "Origin Port"} style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, borderRadius: 0, flex: 1 }} />
                {isOcean && <input placeholder="Postal Code" style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, borderRadius: 0, width: "110px" }} />}
              </div>
            </div>
            <div>
              <div style={label}>Deliver to</div>
              <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                <DropdownField icon={isOcean ? <MapPin /> : <ShipIcon />} text={isOcean ? "Factory / ..." : "Port"} width="130px" />
                <input placeholder={isOcean ? "Delivery Address" : "Destination Port"} style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, borderRadius: 0, flex: 1 }} />
                {isOcean && <input placeholder="Postal Code" style={{ ...input, border: "none", borderLeft: `1px solid ${C.gray200}`, borderRadius: 0, width: "110px" }} />}
              </div>
            </div>
            <div>
              <div style={label}>Ready Date</div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", ...input, cursor: "pointer", whiteSpace: "nowrap" }}><CalIcon /> 27/03/26</div>
            </div>
          </div>

          {isOcean && (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", padding: "14px 0", borderTop: `1px solid ${C.gray100}` }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: C.dark }}>Search By Total Shipment</span>
              <Toggle on={searchTotal} onClick={() => setSearchTotal(!searchTotal)} />
            </div>
          )}

          {/* Package rows */}
          {rows.map((_, idx) => (
            <div key={idx} style={{ display: "grid", gridTemplateColumns: isOcean ? "150px 130px 1fr 140px 140px" : "170px 200px 1fr 140px", gap: "12px", alignItems: "end", marginBottom: "8px" }}>
              <div>
                {idx === 0 && <div style={label}>Package Type</div>}
                <DropdownField icon={<BoxIcon />} text={isOcean ? "Pallets/Bo..." : "Containers"} />
              </div>
              {isOcean ? (
                <>
                  <div>
                    {idx === 0 && <div style={label}>Type</div>}
                    <DropdownField text="Pallet" />
                  </div>
                  <div>
                    {idx === 0 && <div style={label}>Dimension (LxWxH Per Unit)</div>}
                    <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                      {[["L", dimL, setDimL], ["W", dimW, setDimW], ["H", dimH, setDimH]].map(([p, v, s], i) => (
                        <input key={i} placeholder={p} value={v} onChange={e => s(e.target.value)} style={{ border: "none", borderLeft: i > 0 ? `1px solid ${C.gray200}` : "none", padding: "10px", width: "60px", textAlign: "center", fontSize: "13px", outline: "none" }} />
                      ))}
                      <div style={{ display: "flex", alignItems: "center", padding: "0 8px", borderLeft: `1px solid ${C.gray200}`, color: C.gray500 }}><ChevDown /></div>
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  {idx === 0 && <div style={label}>Container Type</div>}
                  <DropdownField text="40' HC Container" />
                </div>
              )}
              <div>
                {idx === 0 && <div style={label}>{isOcean ? "Weight" : "Weight (KG)"}</div>}
                <div style={{ display: "flex", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                  <input value={weight} onChange={e => setWeight(e.target.value)} style={{ border: "none", padding: "10px", width: "70px", textAlign: "center", fontSize: "13px", outline: "none" }} />
                  {isOcean && <div style={{ display: "flex", alignItems: "center", gap: "2px", padding: "0 10px", borderLeft: `1px solid ${C.gray200}`, fontSize: "13px", color: C.gray700 }}>KG <ChevDown /></div>}
                </div>
              </div>
              <div>
                {idx === 0 && <div style={label}># of units</div>}
                <div style={{ display: "flex", alignItems: "center", border: `1px solid ${C.gray200}`, borderRadius: "6px", overflow: "hidden" }}>
                  <button onClick={() => setUnits(Math.max(1, units - 1))} style={{ width: "36px", height: "40px", border: "none", background: C.gray100, cursor: "pointer", fontSize: "18px", color: C.gray500, borderRight: `1px solid ${C.gray200}` }}>−</button>
                  <span style={{ padding: "0 14px", fontSize: "14px", fontWeight: 600, color: C.dark }}>{units}</span>
                  <button onClick={() => setUnits(units + 1)} style={{ width: "36px", height: "40px", border: "none", background: C.gray100, cursor: "pointer", fontSize: "18px", color: C.green, borderLeft: `1px solid ${C.gray200}` }}>+</button>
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
            <button style={{ ...pill, background: C.dark, padding: "14px 48px", fontSize: "15px", letterSpacing: "1px" }}>SEARCH</button>
          </div>
        </div>
        <div style={{ height: "40px" }} />
      </div>
      <div style={{ textAlign: "center", padding: "40px 0" }}><h2 style={{ fontSize: "18px", fontWeight: 700, color: C.dark, letterSpacing: "2px" }}>POPULAR SERVICES</h2></div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: OCEAN FREIGHT INDEX
// ═══════════════════════════════════════════
const FreightIndexPage = () => {
  const [selected, setSelected] = useState(0);
  const [period, setPeriod] = useState("3M");
  const route = freightRoutes[selected];
  return (
    <div style={{ maxWidth: "1300px", margin: "0 auto", padding: "32px 28px" }}>
      <h2 style={sectionTitle}>AFX 27 Mar, 2026</h2>
      <div style={{ display: "flex", gap: "24px", marginTop: "20px" }}>
        {/* Left: Routes List */}
        <div style={{ width: "400px", flexShrink: 0 }}>
          <div style={{ fontSize: "13px", color: C.gray500, marginBottom: "12px" }}>Big Movers</div>
          <div style={{ fontSize: "13px", marginBottom: "20px" }}>
            <span>China to Romania <span style={{ color: C.green }}>↑ 44.88%</span></span>
            <span style={{ marginLeft: "16px" }}>China to USA <span style={{ color: C.red }}>↓ -77.61%</span></span>
          </div>
          {freightRoutes.map((r, i) => (
            <div key={i} onClick={() => setSelected(i)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderRadius: "10px", cursor: "pointer", background: i === selected ? `linear-gradient(135deg, ${C.dark}, #2d4a5e)` : C.white, color: i === selected ? C.white : C.dark, marginBottom: "4px", transition: "all .2s", border: i === selected ? "none" : `1px solid ${C.gray200}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <ShipIcon />
                <span style={{ fontSize: "14px", fontWeight: 500 }}>{r.from} → {r.to}</span>
              </div>
              <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: 600 }}>${r.price.toLocaleString()}<span style={{ fontSize: "11px", fontWeight: 400 }}>/Teu</span></div>
                  <div style={{ fontSize: "12px", color: r.change >= 0 ? (i === selected ? "#7fff7f" : C.green) : (i === selected ? "#ff9f9f" : C.red) }}>
                    {r.change >= 0 ? "↑" : "↓"} {r.change >= 0 ? "+" : ""}{r.change.toFixed(2)}%
                  </div>
                </div>
                <Sparkline data={r.spark} color={r.change >= 0 ? (i === selected ? "#7fff7f" : C.green) : (i === selected ? "#ff9f9f" : C.red)} />
              </div>
            </div>
          ))}
        </div>

        {/* Right: Detail */}
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: "36px", fontWeight: 800, color: C.dark, lineHeight: 1.2, marginBottom: "16px" }}>All-Forward Container Freight Index (AFX): Up-To-Date Global Container Rates</h1>
          <p style={{ fontSize: "15px", color: C.gray600, lineHeight: 1.6, marginBottom: "24px" }}>Worldwide freight rates are fluctuating constantly, making it essential to stay up-to-date and track rates. All-Forward's Container Freight Rate Index (AFX) allows you to check up-to-date information on shipping costs between different countries!</p>

          <div style={{ ...card, marginBottom: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
              <div>
                <div style={{ fontSize: "12px", color: C.gray500 }}>Current AFX</div>
                <div style={{ fontSize: "22px", fontWeight: 700, color: C.dark, marginTop: "4px" }}>{route.from} to {route.to}</div>
                <div style={{ fontSize: "32px", fontWeight: 800, color: C.dark }}>${route.price.toLocaleString()}<span style={{ fontSize: "16px", fontWeight: 400 }}>/Teu</span></div>
              </div>
              <div style={{ fontSize: "16px", fontWeight: 600, color: route.change >= 0 ? C.green : C.red }}>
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
            <span style={{ marginLeft: "auto", fontSize: "12px", color: C.gray500, alignSelf: "center" }}>12/27/2025 - 03/27/2026</span>
          </div>

          {/* Chart area */}
          <div style={{ ...card, height: "280px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="100%" height="240" viewBox="0 0 600 200">
              {[1000, 1500, 2000, 2500].map((v, i) => (
                <g key={i}><line x1="40" y1={180 - (v - 800) / 12} x2="580" y2={180 - (v - 800) / 12} stroke={C.gray200} strokeWidth="1" /><text x="5" y={185 - (v - 800) / 12} fill={C.gray400} fontSize="10">${v.toLocaleString()}</text></g>
              ))}
              <polyline points={route.spark.map((v, i) => `${40 + i * 90},${180 - (v - 800) / 12}`).join(" ")} fill="none" stroke={C.green} strokeWidth="2.5" />
              {route.spark.map((v, i) => <circle key={i} cx={40 + i * 90} cy={180 - (v - 800) / 12} r="4" fill={C.green} />)}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: CONTAINERS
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
            <div key={t} onClick={() => setSel(t)} style={{ padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: 600, color: sel === t ? C.green : C.white, textDecoration: "underline", marginBottom: "4px", background: sel === t ? "rgba(46,191,106,.1)" : "transparent" }}>{t}</div>
          ))}
        </div>
        <div style={{ flex: 1, background: `linear-gradient(135deg, ${C.dark} 0%, #2d4a5e 100%)`, borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "400px" }}>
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
                <div key={j}>
                  <div style={{ fontSize: "12px", color: C.gray400 }}>{row[j]}</div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: C.dark }}>{row[j + 1]}</div>
                </div>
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
// PAGE: INCOTERMS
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
// PAGE: BLACKLIST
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
        The Blacklist Scanner is designed to identify if a company appears on the blacklists of selected websites. Results are based on data available at the time of the scan. These results do not guarantee accuracy or completeness. All Forward does not assume responsibility for any errors or omissions in the listings.
      </p>
      <p style={{ color: C.gray400, fontSize: "14px", lineHeight: 1.7, maxWidth: "600px", margin: "12px auto 0", textAlign: "left" }}>
        If you see a result, it indicates that the company appears on a blacklist. If there is no result, we did not locate the company within the websites we scanned.
      </p>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: SCHEDULE
// ═══════════════════════════════════════════
const SchedulePage = () => (
  <div style={{ maxWidth: "900px", margin: "0 auto", padding: "60px 28px", textAlign: "center" }}>
    <div style={{ margin: "0 auto 32px", width: "200px", height: "200px", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <GlobeIcon />
    </div>
    <h1 style={{ fontSize: "30px", fontWeight: 700, color: C.dark, marginBottom: "32px" }}>Find Shipping Schedules</h1>
    <div style={{ display: "flex", gap: "12px", justifyContent: "center", maxWidth: "800px", margin: "0 auto" }}>
      <div style={{ flex: 1, position: "relative" }}>
        <input placeholder="From" style={{ ...input, padding: "14px 20px", fontSize: "15px" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", color: C.green }}><ArrowRight /></div>
      <div style={{ flex: 1 }}>
        <input placeholder="To" style={{ ...input, padding: "14px 20px", fontSize: "15px" }} />
      </div>
      <div>
        <div style={{ fontSize: "11px", color: C.gray500, marginBottom: "4px" }}>Departing</div>
        <DropdownField text="2 Weeks From Now" />
      </div>
      <button style={{ ...pill, background: C.dark, padding: "14px 36px", fontSize: "15px" }}>SEARCH</button>
    </div>
  </div>
);

// ═══════════════════════════════════════════
// PAGE: TRACKING
// ═══════════════════════════════════════════
const TrackingPage = () => {
  const [tab, setTab] = useState("fcl");
  return (
    <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 28px" }}>
      <h2 style={sectionTitle}>Global Tracking Hub</h2>
      <p style={{ fontSize: "15px", color: C.gray600, lineHeight: 1.7, marginBottom: "8px" }}>Instant tracking updates for any shipment worldwide</p>
      <p style={{ fontSize: "14px", color: C.gray600, lineHeight: 1.6 }}>Access real-time tracking insights for any shipment with a single credit.</p>
      <p style={{ fontSize: "14px", color: C.gray600, lineHeight: 1.6 }}>Use container ID, BL, or booking number to start.</p>
      <div style={{ fontSize: "13px", color: C.green, cursor: "pointer", marginTop: "8px", marginBottom: "16px" }}>Learn more</div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
        <span style={{ color: C.green, fontWeight: 700 }}>3</span><span style={{ color: C.gray500 }}>/ 3 Credits left</span>
      </div>
      <div style={{ width: "300px", height: "6px", borderRadius: "3px", background: C.gray200, marginBottom: "16px" }}><div style={{ width: "100%", height: "100%", borderRadius: "3px", background: C.green }} /></div>
      <button style={{ ...pill, background: C.dark, marginBottom: "28px" }}>Buy more credits</button>

      <div style={{ display: "flex", gap: "0", marginBottom: "20px" }}>
        {[["fcl", "FCL"], ["lcl", "LCL"], ["air", "AIR"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ ...baseBtn, padding: "12px 28px", background: tab === k ? C.white : C.gray100, border: `1px solid ${C.gray200}`, borderBottom: tab === k ? `2px solid ${C.dark}` : `1px solid ${C.gray200}`, color: tab === k ? C.dark : C.gray500, fontWeight: 600 }}>
            {k === "air" ? <PlaneIcon /> : <ShipIcon />} {l}
          </button>
        ))}
      </div>

      <div style={card}>
        <div style={{ fontSize: "13px", color: C.gray500, marginBottom: "16px" }}>Search By MBL or Container or Booking</div>
        <div style={{ display: "flex", gap: "12px" }}>
          {["MBL Number", "Container Number", "Booking Number"].map((p, i) => (
            <div key={i} style={{ flex: 1 }}>
              <div style={label}>{p}</div>
              <input placeholder={p.split(" ")[0]} style={input} />
            </div>
          ))}
          <div style={{ alignSelf: "flex-end" }}>
            <button style={{ ...pill, background: C.dark, padding: "12px 32px" }}>Search</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "32px" }}>
        <h3 style={{ fontSize: "18px", fontWeight: 700, color: C.dark, marginBottom: "16px" }}>Track & Trace</h3>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
          <input placeholder="Search" style={{ ...input, width: "200px" }} />
          {["From: All Locations", "To: All Locations", "Service: All Services", "Sort By: Created Date"].map((f, i) => (
            <DropdownField key={i} text={f} />
          ))}
        </div>
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px" }}>
          <button style={{ ...pill, background: C.dark }}>Create Tracking Shipment</button>
          <button style={{ ...baseBtn, padding: "10px 14px", background: C.white, border: `1px solid ${C.gray200}` }}><LinkIcon /></button>
          <span style={{ fontSize: "13px", color: C.green, fontWeight: 600, alignSelf: "center", cursor: "pointer" }}>Personal Tracking Link</span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {[["Pending", 0, C.orange], ["Confirmed", 0, C.green], ["Ongoing", 0, "#f59e0b"], ["Arrived", 0, C.green]].map(([l, v, c], i) => (
            <StatusCard key={i} label={l} value={v} color={c} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════
// PAGE: MY QUOTES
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
// PAGE: CALENDAR
// ═══════════════════════════════════════════
const CalendarPage = () => {
  const [month] = useState(2); // March 2026
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const firstDay = new Date(2026, month, 1).getDay();
  const daysInMonth = new Date(2026, month + 1, 0).getDate();
  const prevDays = new Date(2026, month, 0).getDate();
  const today = 27;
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
// FOOTER
// ═══════════════════════════════════════════
const Footer = () => (
  <footer style={{ background: C.dark, padding: "40px 28px", marginTop: "40px" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div style={{ fontWeight: 900, fontSize: "28px", color: C.white, fontFamily: "'Trebuchet MS', sans-serif" }}>
          CARGO<span style={{ color: C.green }}>X</span>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "2px", color: C.gray400, marginTop: "2px" }}>GLOBAL LOGISTICS SOLUTIONS</div>
        </div>
        <div style={{ display: "flex", gap: "16px" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><span style={{ color: C.white, fontWeight: 700 }}>f</span></div>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: C.navy, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}><span style={{ color: C.white, fontWeight: 700, fontSize: "12px" }}>in</span></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid rgba(255,255,255,.1)`, paddingTop: "20px" }}>
        <div style={{ display: "flex", gap: "12px" }}>
          <input placeholder="Type your email" style={{ ...input, background: "rgba(255,255,255,.08)", border: `1px solid rgba(255,255,255,.15)`, color: C.white, width: "260px" }} />
          <button style={{ ...pill, background: C.green }}>Sign Up</button>
        </div>
        <div style={{ fontSize: "12px", color: C.gray500 }}>© CARGOX UAE 2026 | Muhammad Musab Awan</div>
      </div>
    </div>
  </footer>
);

// ═══════════════════════════════════════════
// MAIN APP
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
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif", background: C.gray100, minHeight: "100vh" }}>
      <Navbar page={page} setPage={setPage} />
      <div style={{ minHeight: "80vh" }}>{pages[page]}</div>
      <Footer />
    </div>
  );
}
