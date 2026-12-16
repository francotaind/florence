/*
 * Florence Tours & Travel — site data
 * ------------------------------------------------------------------
 * Every supplier price below was collected from public web sources in
 * December 2026 (see `source` on each item and SOURCES in README.md).
 * Prices are indicative "from" rates. Confirm with each supplier before
 * selling, and update this file when rates change.
 *
 * Offer pricing method:
 *   marketPrice  = what a traveller pays buying the same parts separately
 *                  (sum of the sourced components, or a published
 *                  competitor package price where marked "benchmark").
 *   price        = Florence price, set below the market price using
 *                  negotiated net/group rates, mid-week stays and SGR rail.
 */
window.FLORENCE = {
  business: {
    name: "Florence Tours & Travel",
    tagline: "Kenya, booked the local way.",
    // TODO: replace with the real business contacts before going live.
    phone: "+254 700 000 000",
    whatsapp: "", // digits only, e.g. "254700000000". Empty = enquiries go by email.
    email: "bookings@example.com",
    location: "Nairobi, Kenya",
  },

  usdToKes: 129, // exchange rate used to convert USD supplier rates
  groupDiscounts: [ { min: 8, pct: 8 }, { min: 4, pct: 5 } ], // extra % off per person
  extraNightDiscountPct: 12, // Florence discount on hotel nights added in the trip builder

  destinations: [
    { id: "mara", name: "Maasai Mara", region: "Narok County", type: "safari", grad: ["#c2410c", "#facc15"],
      blurb: "Big Five plains and the Great Migration (July to October). Fly in 45 minutes from Wilson or drive about 5 hours.",
      getThere: "Safarilink, AirKenya, Governors' Aviation, Mombasa Air Safari, or road" },
    { id: "diani", name: "Diani Beach", region: "Kwale County", type: "beach", grad: ["#0891b2", "#fde68a"],
      blurb: "White sand, kite-surfing and Shimba Hills day trips, south of Mombasa.",
      getThere: "SGR to Mombasa, Skyward or Safarilink to Ukunda" },
    { id: "naivasha", name: "Lake Naivasha", region: "Nakuru County", type: "lakes", grad: ["#15803d", "#a7f3d0"],
      blurb: "Boat rides among hippos, Crescent Island walks and Hell's Gate cycling, 90 minutes from Nairobi.",
      getThere: "Road from Nairobi" },
    { id: "amboseli", name: "Amboseli", region: "Kajiado County", type: "safari", grad: ["#a16207", "#e0f2fe"],
      blurb: "Big-tusked elephant herds under Mount Kilimanjaro.",
      getThere: "Road, or Safarilink from Wilson" },
    { id: "samburu", name: "Samburu", region: "Samburu County", type: "safari", grad: ["#9a3412", "#fed7aa"],
      blurb: "The 'Samburu Special Five': Grevy's zebra, reticulated giraffe, gerenuk, oryx and ostrich.",
      getThere: "Road via Isiolo, or charter" },
    { id: "tsavo", name: "Tsavo East & West", region: "Taita-Taveta", type: "safari", grad: ["#b91c1c", "#fecaca"],
      blurb: "Kenya's largest park: red elephants, Mzima Springs and lava flows.",
      getThere: "Road or SGR to Voi" },
    { id: "nakuru", name: "Lake Nakuru", region: "Nakuru County", type: "lakes", grad: ["#be185d", "#fbcfe8"],
      blurb: "Rhino sanctuary and flamingo shores in the Rift Valley.",
      getThere: "Road from Nairobi" },
    { id: "watamu", name: "Watamu & Malindi", region: "Kilifi County", type: "beach", grad: ["#0e7490", "#ccfbf1"],
      blurb: "Marine park snorkelling, Gede Ruins and Italian-style Malindi.",
      getThere: "Skyward or Safarilink to Malindi" },
    { id: "lamu", name: "Lamu Old Town", region: "Lamu County", type: "beach", grad: ["#7c3aed", "#ddd6fe"],
      blurb: "UNESCO Swahili town of dhows, donkeys and Shela beach.",
      getThere: "Jambojet, Skyward or Safarilink to Manda" },
    { id: "kisumu", name: "Kisumu & Lake Victoria", region: "Kisumu County", type: "lakes", grad: ["#1d4ed8", "#bfdbfe"],
      blurb: "Lakeside sunsets, Impala Sanctuary and Ndere Island.",
      getThere: "Jambojet, Kenya Airways or Safarilink" },
  ],

  // Prices: KES per person sharing, Kenyan citizen rate unless stated.
  offers: [
    { id: "mara-road", dest: "mara", tags: ["safari", "road"], title: "Maasai Mara Road Safari", nights: 2,
      price: 14500,
      includes: ["Pop-up roof 4x4 from Nairobi", "2 nights tented camp, full board", "Game drives", "Reserve fees"],
      components: [ { label: "Typical Nairobi operator price, citizen (benchmark)", kes: 16500, src: "authentic-residents" } ] },
    { id: "mara-fly", dest: "mara", tags: ["safari", "fly"], title: "Maasai Mara Fly-In Escape", nights: 2,
      price: 99500, badge: "Fly in 45 min",
      includes: ["Return flight Wilson to Mara airstrip", "2 nights Olkinyei Mara Tented Camp, all meals", "Shared game drives", "3 days reserve fees"],
      components: [
        { label: "Return flight Wilson–Mara (USD 420)", kes: 420 * 129, src: "mara-cost" },
        { label: "2 nights mid-range tented camp, all meals (USD 205 pp/night)", kes: 2 * 205 * 129, src: "mara-cost" },
        { label: "Reserve fees, citizen, 3 days × KES 3,000", kes: 9000, src: "mara-fees" } ] },
    { id: "naivasha-sopa", dest: "naivasha", tags: ["lakes", "road"], title: "Lake Naivasha Sopa Getaway", nights: 2,
      price: 28900,
      includes: ["Return road transfer from Nairobi", "2 nights Lake Naivasha Sopa Resort, full board", "Sunday to Thursday stays"],
      components: [
        { label: "Sopa resident rate, full board, 2 × KES 15,100 pps", kes: 30200, src: "sopa" },
        { label: "Return road transfer (estimate)", kes: 3500, src: "estimate" } ] },
    { id: "naivasha-weekend", dest: "naivasha", tags: ["lakes", "road"], title: "Naivasha Weekend Express", nights: 1,
      price: 12900, badge: "Under 13K",
      includes: ["Return road transfer from Nairobi", "1 night Lake Naivasha Resort deluxe room, full board"],
      components: [
        { label: "Lake Naivasha Resort deluxe double FB (KES 24,000 ÷ 2)", kes: 12000, src: "lnr" },
        { label: "Return road transfer (estimate)", kes: 3500, src: "estimate" } ] },
    { id: "diani-sgr", dest: "diani", tags: ["beach", "rail"], title: "Diani by SGR First Class", nights: 2,
      price: 23900, badge: "Best seller",
      includes: ["Madaraka Express first class, return", "Mombasa terminus to Diani transfers", "2 nights boutique beach hotel"],
      components: [
        { label: "SGR first class Nairobi–Mombasa return (2 × KES 4,500)", kes: 9000, src: "sgr" },
        { label: "2 nights Manyatta Azure Boutique Hotel (USD 108.90/room, pps)", kes: Math.round(2 * 108.9 / 2 * 129), src: "booking-diani" },
        { label: "Return transfer Mombasa terminus–Diani (estimate)", kes: 4000, src: "estimate" } ] },
    { id: "diani-fly", dest: "diani", tags: ["beach", "fly"], title: "Diani Fly & Flop", nights: 3,
      price: 45900,
      includes: ["Return flight Nairobi to Ukunda (Diani)", "3 nights The Safiya Hotel", "Airstrip transfers"],
      components: [
        { label: "Skyward Nairobi–Ukunda return (2 × KES 8,060)", kes: 16120, src: "airfares" },
        { label: "3 nights The Safiya Hotel (USD 180.21/room, pps)", kes: Math.round(3 * 180.21 / 2 * 129), src: "booking-diani" },
        { label: "Airstrip transfers (estimate)", kes: 2000, src: "estimate" } ] },
    { id: "amboseli", dest: "amboseli", tags: ["safari", "road"], title: "Amboseli Elephants & Kilimanjaro", nights: 2,
      price: 14900,
      includes: ["4x4 from Nairobi", "2 nights lodge, full board", "Game drives", "Park fees"],
      components: [ { label: "Lowest published Amboseli resident package (benchmark)", kes: 16500, src: "authentic-residents" } ] },
    { id: "samburu", dest: "samburu", tags: ["safari", "road"], title: "Samburu Special Five Safari", nights: 2,
      price: 17900,
      includes: ["4x4 from Nairobi", "2 nights lodge, full board", "Game drives", "Park fees"],
      components: [ { label: "Published Samburu package from price (benchmark)", kes: 20200, src: "snapshot" } ] },
    { id: "tsavo", dest: "tsavo", tags: ["safari", "road"], title: "Tsavo East & West Explorer", nights: 2,
      price: 17500,
      includes: ["4x4 from Nairobi or Mombasa", "2 nights lodge, full board", "Mzima Springs", "Park fees"],
      components: [ { label: "Published Tsavo package from price (benchmark)", kes: 20000, src: "snapshot" } ] },
    { id: "nakuru", dest: "nakuru", tags: ["lakes", "road"], title: "Lake Nakuru Rhino Dash", nights: 1,
      price: 9900, badge: "Under 10K",
      includes: ["Transport from Nairobi", "1 night hotel, full board", "Game drive", "Park fees"],
      components: [ { label: "Published 2-day Nakuru citizen price (benchmark)", kes: 11000, src: "authentic-residents" } ] },
    { id: "watamu", dest: "watamu", tags: ["beach", "fly"], title: "Watamu Fly-Away", nights: 2,
      price: 31500,
      includes: ["Return flight Nairobi to Malindi", "2 nights Watamu beach hotel", "Airport transfers"],
      components: [
        { label: "Skyward Nairobi–Malindi return (2 × KES 8,060)", kes: 16120, src: "airfares" },
        { label: "Watamu 2-night hotel package from price", kes: 20800, src: "snapshot" } ] },
    { id: "lamu", dest: "lamu", tags: ["beach", "fly"], title: "Lamu Swahili Heritage", nights: 3,
      price: 92500,
      includes: ["Return Jambojet flight Nairobi to Lamu", "3 nights Lamu holiday house", "Boat transfer Manda to Lamu"],
      components: [
        { label: "Jambojet Nairobi–Lamu return (2 × KES 9,500)", kes: 19000, src: "airfares" },
        { label: "Lamu 3-night stay (USD 1,380 for 2 guests, pps)", kes: Math.round(1380 / 2 * 129), src: "snapshot" } ] },
    { id: "bush-beach", dest: "mara", tags: ["safari", "beach", "rail", "road"], title: "Bush & Beach Combo", nights: 4,
      price: 36900, badge: "Save the most",
      includes: ["Maasai Mara road safari, 2 nights", "SGR first class to Mombasa and back", "2 nights Diani beach hotel"],
      components: [
        { label: "Maasai Mara road safari, citizen (benchmark)", kes: 16500, src: "authentic-residents" },
        { label: "Diani by SGR, citizen (benchmark)", kes: 27000, src: "authentic-residents" } ] },
    { id: "xmas-mara", dest: "mara", tags: ["safari", "festive", "road"], title: "Festive Maasai Mara", nights: 2,
      price: 20500, badge: "20 Dec–3 Jan",
      includes: ["4x4 from Nairobi", "2 nights camp, full board", "Game drives", "Reserve fees"],
      components: [ { label: "Published festive Mara citizen price (benchmark)", kes: 23000, src: "authentic-xmas" } ] },
    { id: "xmas-naivasha", dest: "naivasha", tags: ["lakes", "festive", "road"], title: "Festive Naivasha", nights: 2,
      price: 21500, badge: "20 Dec–3 Jan",
      includes: ["Return transport from Nairobi", "2 nights resort, full board"],
      components: [ { label: "Published festive Naivasha citizen price (benchmark)", kes: 24000, src: "authentic-xmas" } ] },
    { id: "xmas-diani", dest: "diani", tags: ["beach", "festive", "rail"], title: "Festive Diani by SGR", nights: 2,
      price: 31500, badge: "20 Dec–3 Jan",
      includes: ["SGR return to Mombasa", "Transfers to Diani", "2 nights beach hotel"],
      components: [ { label: "Published festive Diani SGR citizen price (benchmark)", kes: 35000, src: "authentic-xmas" } ] },
  ],

  // Nightly rates. pps = per person sharing in KES (for the trip builder).
  hotels: [
    { name: "Olkinyei Mara Tented Camp", dest: "mara", tier: "Mid-range", rate: "≈ USD 205–235 pp/night, all meals", pps: 205 * 129, src: "mara-cost" },
    { name: "Fig Tree Camp", dest: "mara", tier: "Mid-range", rate: "≈ USD 185–400 pp/night, all meals", pps: 185 * 129, src: "mara-cost" },
    { name: "Basecamp Adventure", dest: "mara", tier: "Mid-range", rate: "From USD 249 pp/night", pps: 249 * 129, src: "kt-lodges" },
    { name: "Basecamp Maasai Mara", dest: "mara", tier: "Upper", rate: "From USD 299 pp/night", pps: 299 * 129, src: "kt-lodges" },
    { name: "Governors' Camp", dest: "mara", tier: "Luxury", rate: "From USD 453 pp/night", pps: 453 * 129, src: "kt-lodges" },
    { name: "Mara Intrepids Tented Camp", dest: "mara", tier: "Luxury", rate: "≈ USD 530–1,018 pp/night, all meals", pps: 530 * 129, src: "mara-cost" },
    { name: "Mara Serena Safari Lodge", dest: "mara", tier: "Luxury", rate: "2027 fly-in 3D/2N package USD 1,670–2,545 pps", pps: null, src: "serena" },
    { name: "Lake Naivasha Sopa Resort", dest: "naivasha", tier: "Upper", rate: "KES 15,100–22,600 pps, full board (resident)", pps: 15100, src: "sopa" },
    { name: "Lake Naivasha Resort", dest: "naivasha", tier: "Mid-range", rate: "KES 17,000–27,000 per double room/night", pps: 12000, src: "lnr" },
    { name: "The Safiya Hotel", dest: "diani", tier: "Upper", rate: "From USD 180 per room/night", pps: Math.round(180.21 / 2 * 129), src: "booking-diani" },
    { name: "Forest Dream Resort", dest: "diani", tier: "Mid-range", rate: "From USD 140 per room/night", pps: Math.round(140 / 2 * 129), src: "booking-diani" },
    { name: "Manyatta Azure Boutique Hotel", dest: "diani", tier: "Mid-range", rate: "From USD 109 per room/night", pps: Math.round(108.9 / 2 * 129), src: "booking-diani" },
    { name: "Galu Inn", dest: "diani", tier: "Budget", rate: "From USD 86 per room/night", pps: Math.round(85.5 / 2 * 129), src: "booking-diani" },
    { name: "Breeze Bay Hotel Diani", dest: "diani", tier: "Budget", rate: "From USD 51 per room/night", pps: Math.round(51 / 2 * 129), src: "booking-diani" },
  ],

  transport: [
    { name: "Kenya Airways", kind: "Airline", hub: "JKIA", routes: [
        ["Nairobi – Mombasa", 8345], ["Nairobi – Kisumu", 8870], ["Kisumu – Mombasa", 15690] ], src: "kq" },
    { name: "Jambojet", kind: "Low-cost airline", hub: "JKIA", routes: [
        ["Nairobi – Kisumu", 5500], ["Nairobi – Lamu", 9500] ], src: "airfares" },
    { name: "Skyward Express", kind: "Airline", hub: "JKIA / Wilson", routes: [
        ["Nairobi – Mombasa", 5980], ["Nairobi – Eldoret", 5980], ["Nairobi – Malindi", 8060], ["Nairobi – Ukunda (Diani)", 8060],
        ["Nairobi – Lamu", 10010], ["Mombasa – Malindi", 3900], ["Mombasa – Lamu", 4550] ], src: "airfares" },
    { name: "Safarilink", kind: "Safari & coastal airline", hub: "Wilson", routes: [
        ["Nairobi – Kisumu", 6750], ["Nairobi – Diani", 9000], ["Nairobi – Mombasa", 9500], ["Nairobi – Lamu", 11500],
        ["Nairobi – Amboseli", 16800], ["Nairobi – Maasai Mara (USD 260 + taxes)", 260 * 129] ], src: "airfares" },
    { name: "AirKenya Express", kind: "Safari airline", hub: "Wilson", routes: [
        ["Nairobi – Maasai Mara (special, USD 221)", 221 * 129] ], src: "mara-cost" },
    { name: "Governors' Aviation", kind: "Safari airline", hub: "Wilson", routes: [
        ["Nairobi – Maasai Mara return (USD 420)", 420 * 129] ], src: "mara-cost" },
    { name: "Mombasa Air Safari", kind: "Safari airline", hub: "Wilson / Moi Intl", routes: [
        ["Nairobi – Maasai Mara (USD 200 + USD 20 fuel)", 220 * 129] ], src: "mara-cost" },
    { name: "Madaraka Express (SGR)", kind: "Train", hub: "Nairobi Terminus", routes: [
        ["Nairobi – Mombasa, economy", 1500], ["Nairobi – Mombasa, first class", 4500], ["Nairobi – Mombasa, premium", 12000] ], src: "sgr" },
  ],

  sources: {
    "kq": { name: "Kenya Airways domestic fares", url: "https://www.kenya-airways.com/en_ke/domestic-flights-in-kenya" },
    "airfares": { name: "The Kenya Times: affordable airline fares 2026", url: "https://thekenyatimes.com/travel/affordable-airlines-fare/" },
    "mara-cost": { name: "masaimara.info: Masai Mara safari cost", url: "https://masaimara.info/masai-mara-safari-cost/" },
    "mara-fees": { name: "masaimara.travel: reserve entry fees 2026", url: "https://www.masaimara.travel/park-entry-fees.php" },
    "kt-lodges": { name: "The Kenya Times: best Masai Mara lodges", url: "https://thekenyatimes.com/travel/best-luxury-lodges-and-camps-in-masai-mara-where-to-stay-in-kenya/" },
    "serena": { name: "African Mecca: Mara Serena rates", url: "https://www.africanmeccasafaris.com/travel-guide/kenya/accommodation/masai-mara/central/mara-serena-safari-lodge/room-rates" },
    "sopa": { name: "Lake Naivasha Sopa 2026 prices", url: "https://naivashahotels.com/kenya/sopa-lodge-naivasha/" },
    "lnr": { name: "Lake Naivasha Resort 2026 rates", url: "https://authenticadventures.co.ke/lake-naivasha-resort/" },
    "booking-diani": { name: "Booking.com: Diani Beach hotels", url: "https://www.booking.com/city/ke/diani-beach.html" },
    "sgr": { name: "The Kenya Times: Madaraka Express fares", url: "https://thekenyatimes.com/latest-kenya-times-news/madaraka-express-train-fares-guide-nairobi-mombasa-ticket-classes-and-routes-explained/" },
    "authentic-residents": { name: "Authentic Adventures: resident packages 2026", url: "https://authenticadventures.co.ke/residents/" },
    "authentic-xmas": { name: "Authentic Adventures: Christmas packages 2026", url: "https://authenticadventures.co.ke/christmas-holiday-packages-kenya/" },
    "snapshot": { name: "Snapshot Tours: Kenya packages 2026/27", url: "https://snapshottoursandsafaris.com/packages/" },
    "estimate": { name: "Florence estimate (confirm with your transport partner)", url: "" },
  },
};
