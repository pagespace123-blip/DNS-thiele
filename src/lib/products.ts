export const CATEGORIES = [
  "Alle",
  "Zentrale",
  "Melder",
  "Video",
  "Bedienung",
  "Sirenen",
  "Automatisierung",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, "Alle">;
  price: number;
  description: string;
  longDescription: string;
  features: string[];
  specs: ProductSpec[];
  badge?: string;
}

const COMMON_SPECS: ProductSpec[] = [
  { label: "Hersteller", value: "AJAX Systems" },
  { label: "Funkprotokoll", value: "Jeweller (868 MHz)" },
  { label: "Garantie", value: "2 Jahre" },
  { label: "Zertifizierung", value: "EN 50131 Grade 2" },
];

export const PRODUCTS: Product[] = [
  {
    id: "hub2",
    name: "AJAX Hub 2 Plus",
    category: "Zentrale",
    price: 449,
    description: "Funkzentrale mit LTE, WLAN & Ethernet. Bis zu 200 Geräte.",
    longDescription:
      "Die Hub 2 Plus ist die professionelle Funk-Alarmzentrale von AJAX. Mit vier Kommunikationskanälen (Ethernet, WLAN, 2x SIM/LTE) und Verschlüsselung nach Militärstandard ist sie das Herzstück anspruchsvoller Sicherheitssysteme.",
    features: [
      "Bis zu 200 Geräte & 200 Nutzer",
      "Ethernet, WLAN, 2x SIM (LTE)",
      "Foto-Verifikation von MotionCam-Meldern",
      "Verschlüsselung & Code-Grabbing-Schutz",
      "Cloud-Backup & App-Steuerung",
    ],
    specs: [
      { label: "Funkreichweite", value: "bis 2.000 m (Sichtlinie)" },
      { label: "Geräte max.", value: "200" },
      { label: "Stromversorgung", value: "110–240 V AC" },
      { label: "Backup-Akku", value: "bis zu 16 Std." },
      { label: "Maße", value: "163 × 163 × 36 mm" },
      ...COMMON_SPECS,
    ],
    badge: "Bestseller",
  },
  {
    id: "hub",
    name: "AJAX Hub",
    category: "Zentrale",
    price: 219,
    description: "Einsteiger-Funkzentrale für Wohnungen und kleine Häuser.",
    longDescription:
      "Die AJAX Hub bietet professionellen Schutz für Wohnungen, kleine Häuser und Büros — kompakt, kabellos und in Minuten installiert.",
    features: [
      "Bis zu 100 Geräte",
      "Ethernet & SIM (2G)",
      "App-Steuerung iOS/Android",
      "Push-Alarme in Echtzeit",
    ],
    specs: [
      { label: "Funkreichweite", value: "bis 2.000 m" },
      { label: "Geräte max.", value: "100" },
      { label: "Backup-Akku", value: "bis zu 15 Std." },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "rex",
    name: "AJAX ReX 2",
    category: "Zentrale",
    price: 109,
    description: "Funk-Repeater zur Reichweitenerweiterung.",
    longDescription:
      "Der ReX 2 verdoppelt die Funkreichweite Ihres Systems — ideal für große Gebäude, mehrgeschossige Häuser oder Außengelände.",
    features: ["Bis zu 200 verbundene Geräte", "Manipulationsschutz", "Backup-Akku"],
    specs: [
      { label: "Funkreichweite", value: "bis 2.000 m" },
      { label: "Backup-Akku", value: "bis 35 Std." },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "door",
    name: "AJAX DoorProtect",
    category: "Melder",
    price: 49,
    description: "Magnetkontakt für Türen und Fenster.",
    longDescription:
      "Sofortige Alarmierung beim Öffnen von Türen und Fenstern. Diskretes Design, jahrelange Batterielaufzeit.",
    features: ["Funk-Magnetkontakt", "Externer Anschluss möglich", "Sabotageschutz"],
    specs: [
      { label: "Batterielaufzeit", value: "bis 7 Jahre" },
      { label: "Funkreichweite", value: "bis 1.300 m" },
      { label: "Maße", value: "150 × 28 × 18 mm" },
      ...COMMON_SPECS,
    ],
    badge: "Beliebt",
  },
  {
    id: "fire",
    name: "AJAX FireProtect",
    category: "Melder",
    price: 109,
    description: "Funk-Rauchmelder mit Temperatursensor.",
    longDescription:
      "Erkennt Rauch und gefährliche Temperaturanstiege. Eingebaute Sirene 85 dB, vernetzt mit allen FireProtect im System.",
    features: ["Rauch- & Temperatursensor", "Eingebaute Sirene 85 dB", "Selbsttest"],
    specs: [
      { label: "Batterielaufzeit", value: "bis 4 Jahre" },
      { label: "Sirene", value: "85 dB" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "motion",
    name: "AJAX MotionProtect",
    category: "Melder",
    price: 79,
    description: "PIR-Bewegungsmelder mit Haustier-Immunität.",
    longDescription:
      "Erkennt Bewegungen zuverlässig und ignoriert Haustiere bis 20 kg. Digitaler Algorithmus zur Falschalarm-Vermeidung.",
    features: ["Haustier-Immunität bis 20 kg", "12 m Reichweite", "SmartDetect-Algorithmus"],
    specs: [
      { label: "Erfassungsbereich", value: "12 m / 88,5°" },
      { label: "Batterielaufzeit", value: "bis 7 Jahre" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "leak",
    name: "AJAX LeaksProtect",
    category: "Melder",
    price: 39,
    description: "Wassermelder gegen Leckagen.",
    longDescription:
      "Erkennt Wasseraustritt sofort und schützt vor teuren Wasserschäden. In Kombination mit Funk-Relais auch zur automatischen Wasserabschaltung.",
    features: ["4 Kontaktelektroden", "Sofort-Alarm", "Bis zu 5 Jahre Batterie"],
    specs: [
      { label: "Batterielaufzeit", value: "bis 5 Jahre" },
      { label: "IP-Schutz", value: "IP65 (Sensor)" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "glass",
    name: "AJAX GlassProtect",
    category: "Melder",
    price: 69,
    description: "Glasbruchmelder für Fensterflächen.",
    longDescription:
      "Erkennt das charakteristische Geräusch von Glasbruch innerhalb von 9 Metern Entfernung — ideal für Schaufenster und große Glasflächen.",
    features: ["9 m Erfassungsradius", "Mikrofon-basiert", "Externer Anschluss"],
    specs: [
      { label: "Reichweite", value: "9 m" },
      { label: "Batterielaufzeit", value: "bis 7 Jahre" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "cam-bullet",
    name: "AJAX BulletCam 8MP",
    category: "Video",
    price: 329,
    description: "Outdoor IP-Kamera mit IR & KI-Erkennung.",
    longDescription:
      "Hochauflösende 8MP IP-Kamera mit IR-Nachtsicht bis 35 m und KI-gestützter Personen- und Fahrzeugerkennung. Wettergeschützt nach IP65.",
    features: ["8 MP / 4K", "IR-Nachtsicht 35 m", "KI: Personen & Fahrzeuge", "IP65 / IK10"],
    specs: [
      { label: "Auflösung", value: "3840 × 2160 (4K)" },
      { label: "Objektiv", value: "2,8 mm / 4 mm / 8 mm" },
      { label: "Schutzart", value: "IP65, IK10" },
      ...COMMON_SPECS,
    ],
    badge: "Neu",
  },
  {
    id: "cam-dome",
    name: "AJAX DomeCam Mini",
    category: "Video",
    price: 269,
    description: "Diskrete Dome-Kamera für Innen & Außen.",
    longDescription:
      "Kompakte Dome-Kamera mit 5MP, IR-Nachtsicht und Vandalismusschutz IK10 — perfekt für Eingangsbereiche und Verkaufsflächen.",
    features: ["5 MP", "IR-Nachtsicht 30 m", "IP65 / IK10", "PoE"],
    specs: [
      { label: "Auflösung", value: "2592 × 1944" },
      { label: "Schutzart", value: "IP65, IK10" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "nvr",
    name: "AJAX NVR 8-Kanal",
    category: "Video",
    price: 399,
    description: "Netzwerk-Videorekorder mit AI-Suche.",
    longDescription:
      "8-Kanal NVR mit Festplatten-Aufzeichnung, KI-gestützter Suche nach Personen, Fahrzeugen und Bewegungsereignissen. Integriert in die AJAX App.",
    features: ["8 IP-Kanäle", "HDD bis 16 TB", "KI-Suche", "App-Integration"],
    specs: [
      { label: "Kanäle", value: "8" },
      { label: "HDD-Slots", value: "1 × bis 16 TB" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "keypad",
    name: "AJAX KeyPad Plus",
    category: "Bedienung",
    price: 169,
    description: "Funk-Bedienteil mit Touch & RFID.",
    longDescription:
      "Touch-Bedienteil mit RFID-Kartenleser zur scharf-/unscharf-Schaltung des Systems. Modernes Design, hintergrundbeleuchtet.",
    features: ["Touch-Bedienung", "RFID/Mifare", "Hintergrundbeleuchtung"],
    specs: [
      { label: "Batterielaufzeit", value: "bis 4,5 Jahre" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "button",
    name: "AJAX Button",
    category: "Bedienung",
    price: 29,
    description: "Funk-Panikknopf für Notfälle.",
    longDescription:
      "Diskreter Panikknopf für stillen oder lauten Alarm. Programmierbar als Notruf, Szenenauslöser oder Türöffner.",
    features: ["Programmierbar", "Stiller Alarm möglich", "Bis 5 Jahre Batterie"],
    specs: [
      { label: "Batterielaufzeit", value: "bis 5 Jahre" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "spacecontrol",
    name: "AJAX SpaceControl",
    category: "Bedienung",
    price: 35,
    description: "Funk-Fernbedienung mit 4 Tasten.",
    longDescription:
      "Schlüsselanhänger-Fernbedienung zum scharf-/unscharf-Schalten und Auslösen eines Panikalarms.",
    features: ["4 Tasten", "Panik-Funktion", "Bis 5 Jahre Batterie"],
    specs: [{ label: "Batterielaufzeit", value: "bis 5 Jahre" }, ...COMMON_SPECS],
  },
  {
    id: "siren-out",
    name: "AJAX StreetSiren DoubleDeck",
    category: "Sirenen",
    price: 199,
    description: "Außensirene mit LED-Blitz, 113 dB.",
    longDescription:
      "Laute Außensirene mit LED-Blitz und individueller Branding-Platte. Wettergeschützt, sabotagesicher.",
    features: ["113 dB", "LED-Blitz", "IP54", "Anpassbares Branding"],
    specs: [
      { label: "Lautstärke", value: "113 dB @ 1 m" },
      { label: "Schutzart", value: "IP54" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "siren-in",
    name: "AJAX HomeSiren",
    category: "Sirenen",
    price: 79,
    description: "Innensirene 105 dB.",
    longDescription:
      "Kompakte Innensirene mit LED-Indikator. Vertreibt Eindringlinge zuverlässig.",
    features: ["105 dB", "LED-Indikator", "Bis 5 Jahre Batterie"],
    specs: [
      { label: "Lautstärke", value: "105 dB" },
      ...COMMON_SPECS,
    ],
  },
  {
    id: "socket",
    name: "AJAX Socket",
    category: "Automatisierung",
    price: 59,
    description: "Funk-Steckdose mit Energiemessung.",
    longDescription:
      "Schaltbare Steckdose mit Energieverbrauchsmessung — ideal für Lampen, Geräte und Szenen-Automatisierung.",
    features: ["Bis 11 A", "Energiemessung", "Szenen-Steuerung"],
    specs: [{ label: "Max. Last", value: "2.500 W / 11 A" }, ...COMMON_SPECS],
  },
  {
    id: "relay",
    name: "AJAX WallSwitch",
    category: "Automatisierung",
    price: 79,
    description: "Funk-Relais zum Schalten von Geräten.",
    longDescription:
      "Unterputz-Funkrelais zur Steuerung von Lampen oder Geräten — auch direkt über die AJAX App.",
    features: ["Bis 11 A", "Energiemessung", "Unterputz-Montage"],
    specs: [{ label: "Max. Last", value: "2.500 W" }, ...COMMON_SPECS],
  },
  {
    id: "wallswitch",
    name: "AJAX Relay",
    category: "Automatisierung",
    price: 49,
    description: "Potentialfreies Funkrelais für Tore und Rolltore.",
    longDescription:
      "Potentialfreies Funkrelais zum Schalten von Toren, Rolläden, Heizungen oder anderen Geräten mit eigenem Stromkreis.",
    features: ["Potentialfrei", "Impuls- oder Bistabil-Modus", "Szenen"],
    specs: [{ label: "Schaltspannung", value: "5–36 V DC / 5–110 V AC" }, ...COMMON_SPECS],
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
