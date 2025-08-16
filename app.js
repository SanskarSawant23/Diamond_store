
// Simple i18n + inventory filter
const STRINGS = {
  en: {
    nav_collections: "Collections",
    nav_why: "Why Eterna",
    nav_process: "Our Process",
    nav_certs: "Certifications",
    nav_contact: "Contact",
    cta_pricelist: "Request Price List",
    hero_title: "Brilliance you can trust. Delivered worldwide.",
    hero_copy: "Eterna Diamonds supplies consistent, certified lab-grown and natural diamonds to jewelers and manufacturers across the US, Europe, Middle East and APAC. Precise grading, reliable availability, and transparent pricing.",
    view_collections: "View Collections",
    kpi_countries: "Countries Served",
    kpi_stock: "Stones in Stock",
    kpi_dispatch: "Global Dispatch",
    kpi_insured: "Insured Shipments",
    featured: "Featured Collections",
    featured_sub: "Popular shapes and sizes ready for export. Custom cuts available on request.",
    why: "Why Eterna",
    why_sub: "We combine strict grading with dependable fulfillment so your programs run on time and on spec.",
    certified_quality: "Certified Quality",
    certified_quality_copy: "IGI/GIA certifications and in-house QC for every outgoing stone.",
    reliable_supply: "Reliable Supply",
    reliable_supply_copy: "Strong upstream relationships to secure volume and continuity.",
    transparent_pricing: "Transparent Pricing",
    transparent_pricing_copy: "Clear quotes, no surprises. Tiered pricing for long-term partners.",
    process: "Our Process",
    process_sub: "From sourcing to shipment, built for consistency and traceability.",
    certifications: "Certifications & Compliance",
    certifications_sub: "IGI, GIA, GCAL support. KP (lab-grown exempt) declaration, HS codes and country-of-origin paperwork provided for every shipment.",
    request_catalog: "Request Catalog & Prices",
    request_catalog_sub: "Tell us what you need. We’ll send matching inventory and quotes.",
    full_name: "Full Name",
    business_email: "Business Email",
    company: "Company",
    requirement: "Requirement (shape/size/cert)",
    send_inquiry: "Send Inquiry",
    or_email: "Or email: sales@eternadiamonds.com",
    pricing: "B2B Pricing (Indicative)",
    pricing_sub: "Volume-tier, sample-only prices. Request a quote for current rates.",
    shape: "Shape",
    size_ct: "Size (ct)",
    color: "Color",
    clarity: "Clarity",
    price_ct: "Price / ct (USD)",
    tier: "Tier",
    inventory: "Live Inventory (Demo)",
    inventory_sub: "Filter by shape, size and color to preview typical availability.",
    filter_shape: "Shape",
    filter_color: "Color (D–J)",
    filter_size_from: "Size From (ct)",
    filter_size_to: "Size To (ct)",
    filter_btn: "Filter",
    reset_btn: "Reset"
  },
  hi: {
    nav_collections: "कलेक्शन्स",
    nav_why: "क्यों चुनें Eterna",
    nav_process: "हमारी प्रक्रिया",
    nav_certs: "प्रमाणन",
    nav_contact: "संपर्क",
    cta_pricelist: "प्राइस लिस्ट माँगें",
    hero_title: "भरोसेमंद चमक। पूरी दुनिया में डिलीवरी।",
    hero_copy: "Eterna Diamonds अमेरिका, यूरोप, मध्य-पूर्व और एपीएसी के ज्वैलर्स व मैन्युफैक्चरर्स को प्रमाणित लैब-ग्रोन् और नेचुरल डायमंड सप्लाई करता है। सटीक ग्रेडिंग, भरोसेमंद सप्लाई और पारदर्शी मूल्य।",
    view_collections: "कलेक्शन्स देखें",
    kpi_countries: "देश",
    kpi_stock: "स्टोन्स स्टॉक",
    kpi_dispatch: "वैश्विक डिस्पैच",
    kpi_insured: "इंश्योर्ड शिपमेंट",
    featured: "चयनित कलेक्शन्स",
    featured_sub: "लोकप्रिय शेप्स और साइज तुरंत उपलब्ध। कस्टम कट पर भी।",
    why: "क्यों Eterna",
    why_sub: "कठोर ग्रेडिंग और भरोसेमंद फुलफिलमेंट—ताकि आपके प्रोग्राम समय और स्पेसिफिकेशन के अनुसार चलें।",
    certified_quality: "सर्टिफाइड क्वालिटी",
    certified_quality_copy: "हर स्टोन पर IGI/GIA प्रमाणन और इन-हाउस QC।",
    reliable_supply: "विश्वसनीय सप्लाई",
    reliable_supply_copy: "वॉल्यूम और कंटिन्यूटी सुनिश्चित करने के लिए स्ट्रॉन्ग अपस्ट्रीम रिलेशन।",
    transparent_pricing: "पारदर्शी मूल्य",
    transparent_pricing_copy: "स्पष्ट कोट—कोई सरप्राइज़ नहीं। लॉन्ग-टर्म पार्टनर्स के लिए टियर प्राइसिंग।",
    process: "हमारी प्रक्रिया",
    process_sub: "सोर्सिंग से शिपमेंट तक—कंसिस्टेंसी और ट्रेसएबिलिटी के साथ।",
    certifications: "प्रमाणन व अनुपालन",
    certifications_sub: "IGI, GIA, GCAL सपोर्ट। KP (लैब-ग्रोन् मुक्त) डिक्लेरेशन, HS कोड और मूल देश के दस्तावेज़।",
    request_catalog: "कैटलॉग और प्राइस माँगें",
    request_catalog_sub: "अपनी जरूरत बताइए—हम मैचिंग इन्वेंटरी और कोट भेजेंगे।",
    full_name: "पूरा नाम",
    business_email: "बिज़नेस ईमेल",
    company: "कंपनी",
    requirement: "आवश्यकता (शेप/साइज/सर्ट)",
    send_inquiry: "इनक्वायरी भेजें",
    or_email: "या ईमेल करें: sales@eternadiamonds.com",
    pricing: "B2B मूल्य (संकेतात्मक)",
    pricing_sub: "वॉल्यूम के अनुसार—सैंपल मात्र। मौजूदा रेट के लिए कोट माँगें।",
    shape: "शेप",
    size_ct: "साइज (ct)",
    color: "कलर",
    clarity: "क्लैरिटी",
    price_ct: "कीमत / ct (USD)",
    tier: "टियर",
    inventory: "लाइव इन्वेंटरी (डेमो)",
    inventory_sub: "शेप, साइज और कलर के अनुसार फ़िल्टर करें।",
    filter_shape: "शेप",
    filter_color: "कलर (D–J)",
    filter_size_from: "शुरू (ct)",
    filter_size_to: "तक (ct)",
    filter_btn: "फ़िल्टर",
    reset_btn: "रीसेट"
  }
};

function setLang(lang) {
  localStorage.setItem('lang', lang);
  document.documentElement.setAttribute('lang', lang === 'hi' ? 'hi' : 'en');
  for (const el of document.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    if (STRINGS[lang][key]) el.textContent = STRINGS[lang][key];
  }
}

function initLang() {
  const saved = localStorage.getItem('lang') || 'en';
  const select = document.getElementById('lang-select');
  if (select) { select.value = saved; select.addEventListener('change', e => setLang(e.target.value)); }
  setLang(saved);
}

const INVENTORY = [
  {shape:'Round', size:0.5, color:'F', clarity:'VS2', cert:'IGI', price: 480},
  {shape:'Round', size:1.0, color:'E', clarity:'VS1', cert:'IGI', price: 950},
  {shape:'Oval', size:1.2, color:'G', clarity:'VS2', cert:'IGI', price: 780},
  {shape:'Emerald', size:1.5, color:'H', clarity:'SI1', cert:'IGI', price: 620},
  {shape:'Princess', size:0.9, color:'D', clarity:'VVS2', cert:'GIA', price: 1100},
  {shape:'Pear', size:1.1, color:'I', clarity:'SI1', cert:'IGI', price: 540},
  {shape:'Cushion', size:2.0, color:'E', clarity:'VS1', cert:'GCAL', price: 1200},
];

function renderInventory(rows) {
  const tbody = document.getElementById('inv-body');
  tbody.innerHTML = '';
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.shape}</td><td>${r.size.toFixed(2)}</td><td>${r.color}</td><td>${r.clarity}</td><td>${r.cert}</td><td>$${r.price}/ct</td>`;
    tbody.appendChild(tr);
  });
}

function filterInventory() {
  const s = document.getElementById('f-shape').value;
  const c = document.getElementById('f-color').value;
  const f = parseFloat(document.getElementById('f-from').value || '0');
  const t = parseFloat(document.getElementById('f-to').value || '99');
  const out = INVENTORY.filter(r => 
    (s==='any' || r.shape===s) &&
    (c==='any' || r.color===c) &&
    (r.size>=f && r.size<=t)
  );
  renderInventory(out);
}

function resetInventory() {
  document.getElementById('f-shape').value = 'any';
  document.getElementById('f-color').value = 'any';
  document.getElementById('f-from').value = '';
  document.getElementById('f-to').value = '';
  renderInventory(INVENTORY);
}

document.addEventListener('DOMContentLoaded', () => {
  initLang();
  renderInventory(INVENTORY);
  document.getElementById('f-apply').addEventListener('click', filterInventory);
  document.getElementById('f-reset').addEventListener('click', resetInventory);
});
