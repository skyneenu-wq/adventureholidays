/* =====================================================================
   ADVENTURE HOLIDAYS — SOLANG VALLEY, MANALI
   Application Logic & State Management
   ===================================================================== */

// ---------------------------------------------------------------------
// 1. DATA REPOSITORY (PACKAGES, TAXI TARIFFS, ADVENTURE SPORTS)
// ---------------------------------------------------------------------
const tourPackages = [
    {
        id: 'pkg-solang-rohtang',
        category: 'luxury',
        badge: 'Bestseller • 4D / 3N',
        title: 'Solang & Rohtang Alpine Escape',
        duration: '4 Days / 3 Nights',
        price: '₹18,500',
        priceNote: 'per person (twin sharing)',
        image: 'Rohtang.jpg',
        highlights: [
            'Boutique valley-view chalet in Solang / Old Manali',
            'Private SUV for Atal Tunnel, Sissu & Rohtang Snow Point',
            'Guided Solang Ropeway & Old Manali café trail'
        ]
    },
    {
        id: 'pkg-spiti-circuit',
        category: 'expedition',
        badge: 'High-Altitude • 7D / 6N',
        title: 'Spiti Valley Overlanding Circuit',
        duration: '7 Days / 6 Nights',
        price: '₹32,900',
        priceNote: 'per explorer (4x4 / Innova)',
        image: 'spiti.jpg',
        highlights: [
            'Shimla → Kinnaur → Kaza → Key Monastery → Shimla',
            'Oxygen-monitored SUV with veteran Spiti captain',
            'Handpicked heritage homestays & all inner-line permits'
        ]
    },
    {
        id: 'pkg-honeymoon-boutique',
        category: 'luxury',
        badge: 'Romantic • 5D / 4N',
        title: 'Manali Honeymoon & Boutique Stay',
        duration: '5 Days / 4 Nights',
        price: '₹24,800',
        priceNote: 'per couple (all-inclusive)',
        image: 'honeymoon.jpg',
        highlights: [
            'Luxury cedarwood suite with private Himalayan balcony',
            'Candlelight alpine dinner, floral bed setup & apple orchard walk',
            'Private Dzire/Crysta transfers & Naggar Castle excursion'
        ]
    },
    {
        id: 'pkg-kasol-kheerganga',
        category: 'trek',
        badge: 'Trail & Springs • 4D / 3N',
        title: 'Kasol, Tosh & Kheerganga Trek',
        duration: '4 Days / 3 Nights',
        price: '₹12,400',
        priceNote: 'per trekker',
        image: 'kasol.jfif',
        highlights: [
            'Guided summit trek to Kheerganga natural hot springs (9,700 ft)',
            'Riverside glamping in Parvati Valley & Chalal forest walk',
            'Manali/Bhuntar pickup & drop with certified trek leader'
        ]
    }
];

const taxiRoutes = {
    bhuntar_manali: {
        name: 'Bhuntar Airport (KUU) ↔ Manali / Solang Valley',
        shortName: 'Bhuntar Airport ↔ Manali',
        rates: { sedan: 2200, suv: 3400, tempo: 5800 }
    },
    chandigarh_manali: {
        name: 'Chandigarh Airport / Station ↔ Manali (310 km)',
        shortName: 'Chandigarh ↔ Manali',
        rates: { sedan: 6200, suv: 8900, tempo: 14500 }
    },
    manali_atal_sissu: {
        name: 'Manali → Solang → Atal Tunnel → Sissu Valley',
        shortName: 'Manali → Atal Tunnel & Sissu',
        rates: { sedan: 3200, suv: 4600, tempo: 7500 }
    },
    manali_rohtang: {
        name: 'Manali → Gulaba → Rohtang Pass Snow Point (Permit Incl.)',
        shortName: 'Manali → Rohtang Pass',
        rates: { sedan: 4500, suv: 6200, tempo: 9500 }
    },
    manali_local: {
        name: 'Manali & Solang Full-Day Local Sightseeing (8 Hrs)',
        shortName: 'Manali & Solang Local Sightseeing',
        rates: { sedan: 2600, suv: 3800, tempo: 6200 }
    },
    manali_kasol: {
        name: 'Manali ↔ Kullu → Kasol & Manikaran Sahib',
        shortName: 'Manali ↔ Kasol & Manikaran',
        rates: { sedan: 3800, suv: 5400, tempo: 8400 }
    }
};

const vehicleLabels = {
    sedan: 'Sedan / Dzire (4 Pax)',
    suv: 'Innova Crysta (6–7 Pax)',
    tempo: 'Force Urbania / Tempo (12–17 Pax)'
};

const adventureActivities = [
    {
        id: 'adv-paragliding',
        category: 'aerial',
        title: 'High-Fly Tandem Paragliding',
        location: 'Solang Valley (8,400 ft Launch)',
        duration: '12–18 Mins Airtime',
        difficulty: '8,400 ft • Thrill',
        price: '₹3,500',
        icon: 'fa-parachute-box',
        image: 'paragliding.jpg',
        desc: 'Soar above snow-dusted deodar ridges with licensed solo-certified pilots & HD GoPro footage.'
    },
    {
        id: 'adv-rafting',
        category: 'river_trail',
        title: 'White-Water River Rafting',
        location: 'Beas River (Pirdi to Jhiri Stretch)',
        duration: '45 Mins • 14 km Rapids',
        difficulty: 'Grade II–III Rapids',
        price: '₹1,400',
        icon: 'fa-water',
        image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=800&q=80',
        desc: 'Navigate crystal-clear Himalayan glacial rapids with dry-suits, helmets & rescue kayakers.'
    },
    {
        id: 'adv-skiing',
        category: 'snow',
        title: 'Alpine Skiing & Snowboard Coaching',
        location: 'Solang Valley Slopes',
        duration: '2 Hours (Gear Included)',
        difficulty: 'Beginner to Pro',
        price: '₹1,800',
        icon: 'fa-person-skiing',
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=800&q=80',
        desc: 'Carve fresh Himalayan powder on Solang’s premier slopes with European skis and private instructors.'
    },
    {
        id: 'adv-zipline',
        category: 'aerial',
        title: 'Twin-Valley Giant Zipline',
        location: 'Solang /Kothi Gorge Crossing',
        duration: '05 Mins • 600m Span',
        difficulty: '300 ft Height • All Ages',
        price: '₹1,000',
        icon: 'fa-cable-car',
        image: 'zipline.jfif',
        desc: 'Glide across the rushing Solang stream with dual-pulley Petzl safety gear and panoramic peak views.'
    },
    {
        id: 'adv-snowbike',
        category: 'snow',
        title: '4x4 Snowmobile / Snow Bike Tour',
        location: 'Upper Solang & Anjani Mahadev',
        duration: '10 Mins Trail Joy Ride',
        difficulty: '9,200 ft • Guided',
        price: '₹1,000',
        icon: 'fa-snowflake',
        image: 'snowmobile.jpg',
        desc: 'Power across deep alpine snowfields toward the sacred Anjani Mahadev ice Shivling.'
    },
    {
        id: 'adv-mtb',
        category: 'river_trail',
        title: 'Himalayan Mountain Biking Tour',
        location: 'Solang → Old Manali Forest Trail',
        duration: 'Half Hours Joy Ride • 5 km Distance',
        difficulty: 'Moderate • Enduro MTB',
        price: '₹1,000',
        icon: 'fa-bicycle',
        image: 'atv.jfif',
        desc: 'Ride hydraulic-disc full-suspension ATVs through pable single tracks, Muddy Trails & river side trails.'
    },
    {
        id: 'adv-short-trek',
        category: 'river_trail',
        title: 'Jogini Waterfall & Lama Dugh Trek',
        location: 'Vashisht / Solang Ridge',
        duration: '4 Hours Guided Hike',
        difficulty: 'Easy–Moderate • Scenic',
        price: '₹1,500',
        icon: 'fa-person-hiking',
        image: 'Jogini.jfif',
        desc: 'Curated half-day alpine meadow hike with packed organic picnic lunch and naturalists. Jogini Water fall is one of the kind where u can walk behind it'
    },
    {
    id: 'adv-hot-air-balloon',
    category: 'aerial',
    title: 'Himalayan Hot Air Ballooning',
    location: 'Solang Valley (9,000 ft Launch)',
    duration: '30–45 Mins Sunrise Flight',
    difficulty: '9,000 ft • Scenic',
    price: '₹ 800',
    icon: 'fa-fire',
    image: 'baloon.jfif',
    desc: 'Drift silently above Manali\'s snow-dusted mountains and Beas Valley at sunrise or dawn. Certified pilots, HD GoPro footage included.'
}
];

// ---------------------------------------------------------------------
// 2. APPLICATION STATE
// ---------------------------------------------------------------------
const state = {
    taxi: {
        route: 'bhuntar_manali',
        vehicle: 'sedan',
        tripType: 'oneway',
        date: '',
        calculatedFare: 2200
    },
    currentBooking: {
        category: '',
        title: '',
        price: '',
        details: ''
    },
    lastGeneratedVoucherText: ''
};

// ---------------------------------------------------------------------
// 3. RENDER TOUR PACKAGES & ADVENTURE ACTIVITIES
// ---------------------------------------------------------------------
function renderPackages(filter = 'all') {
    const grid = document.getElementById('packages-grid');
    const filtered = filter === 'all' ? tourPackages : tourPackages.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(pkg => `
        <article class="group bg-white rounded-3xl border border-gold/20 overflow-hidden shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
            <div>
                <div class="relative h-52 overflow-hidden">
                    <img src="${pkg.image}"
                         onerror="this.src='https://placehold.co/800x600/1E293B/FAF8F5?text=${encodeURIComponent(pkg.title)}'"
                         alt="${pkg.title}"
                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-alpine/85 backdrop-blur-md text-gold text-[11px] font-semibold tracking-wide">
                        ${pkg.badge}
                    </div>
                </div>

                <div class="p-6">
                    <h3 class="font-serif-display text-xl font-bold text-alpine leading-snug group-hover:text-gold-dark transition-colors">
                        ${pkg.title}
                    </h3>
                    <ul class="mt-4 space-y-2 text-xs text-slateMuted">
                        ${pkg.highlights.map(h => `
                            <li class="flex items-start">
                                <i class="fa-solid fa-sparkles text-gold mt-0.5 mr-2 text-[10px]"></i>
                                <span>${h}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>

            <div class="px-6 pb-6 pt-4 border-t border-alpine/10 flex items-center justify-between">
                <div>
                    <span class="text-[10px] uppercase tracking-wider text-slateMuted block">Starting From</span>
                    <span class="font-serif-display text-2xl font-bold text-alpine">${pkg.price}</span>
                    <span class="text-[10px] text-slateMuted block">${pkg.priceNote}</span>
                </div>
                <button onclick="openBookingModal({
                    category: 'Tour Package',
                    title: '${pkg.title.replace(/'/g, "\\'")}',
                    price: '${pkg.price}',
                    details: '${pkg.duration} • ${pkg.highlights[0].replace(/'/g, "\\'")}'
                })" class="px-4 py-2.5 rounded-xl bg-alpine text-alabaster text-xs font-semibold hover:bg-gold hover:text-alpine transition-all shadow-sm">
                    Enquire Now
                </button>
            </div>
        </article>
    `).join('');
}

function renderAdventures(filter = 'all') {
    const grid = document.getElementById('adventures-grid');
    const filtered = filter === 'all' ? adventureActivities : adventureActivities.filter(a => a.category === filter);

    grid.innerHTML = filtered.map(act => `
        <div class="group bg-white rounded-3xl border border-gold/20 overflow-hidden shadow-soft hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
            <div>
                <div class="relative h-44 overflow-hidden">
                    <img src="${act.image}"
                         onerror="this.src='https://placehold.co/800x500/1E293B/FAF8F5?text=${encodeURIComponent(act.title)}'"
                         alt="${act.title}"
                         class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-alpine/70 via-transparent to-transparent"></div>
                    <span class="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-alabaster/95 text-alpine text-[10px] font-bold uppercase tracking-wider shadow-sm">
                        ${act.difficulty}
                    </span>
                    <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span class="font-medium"><i class="fa-regular fa-clock text-gold mr-1"></i> ${act.duration}</span>
                    </div>
                </div>

                <div class="p-5">
                    <div class="text-[11px] font-semibold text-gold-dark flex items-center">
                        <i class="fa-solid ${act.icon} mr-1.5"></i> ${act.location}
                    </div>
                    <h3 class="font-serif-display text-lg font-bold text-alpine mt-1">${act.title}</h3>
                    <p class="text-xs text-slateMuted mt-2 leading-relaxed">${act.desc}</p>
                </div>
            </div>

            <div class="px-5 pb-5 pt-3 border-t border-alpine/10 flex items-center justify-between">
                <div>
                    <span class="font-serif-display text-xl font-bold text-alpine">${act.price}</span>
                    <span class="text-[10px] text-slateMuted block">per person</span>
                </div>
                <button onclick="openBookingModal({
                    category: 'Adventure Activity',
                    title: '${act.title.replace(/'/g, "\\'")}',
                    price: '${act.price}',
                    details: '${act.location} • ${act.duration}'
                })" class="px-4 py-2 rounded-xl bg-gold-subtle text-alpine border border-gold/40 hover:bg-gold hover:text-alpine text-xs font-bold transition-all">
                    Enquire Now
                </button>
            </div>
        </div>
    `).join('');
}

// ---------------------------------------------------------------------
// 4. TAXI FARE ESTIMATOR LOGIC
// ---------------------------------------------------------------------
function updateTaxiEstimator() {
    const routeObj = taxiRoutes[state.taxi.route];
    const baseRate = routeObj.rates[state.taxi.vehicle];
    // Round trip adds 80% return fare discount vs 2x separate one-ways
    const finalFare = state.taxi.tripType === 'round' ? Math.round(baseRate * 1.8) : baseRate;
    state.taxi.calculatedFare = finalFare;

    document.getElementById('taxi-fare-display').textContent = `₹${finalFare.toLocaleString('en-IN')}`;
    document.getElementById('summary-route').textContent = routeObj.shortName;
    document.getElementById('summary-vehicle').textContent = vehicleLabels[state.taxi.vehicle];
    document.getElementById('summary-triptype').textContent = state.taxi.tripType === 'round' ? 'Round Trip (Return Incl.)' : 'One-Way Transfer';
    document.getElementById('summary-date').textContent = state.taxi.date ? formatReadableDate(state.taxi.date) : 'Flexible / Next Available';
}

function initTaxiControls() {
    const routeSelect = document.getElementById('taxi-route');
    const dateInput = document.getElementById('taxi-date');
    const todayStr = new Date().toISOString().split('T')[0];
    dateInput.min = todayStr;
    dateInput.value = todayStr;
    state.taxi.date = todayStr;

    routeSelect.addEventListener('change', (e) => {
        state.taxi.route = e.target.value;
        updateTaxiEstimator();
    });

    dateInput.addEventListener('change', (e) => {
        state.taxi.date = e.target.value;
        updateTaxiEstimator();
    });

    // Vehicle Selection Cards
    document.querySelectorAll('.vehicle-card').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.vehicle-card').forEach(b => {
                b.classList.remove('active', 'border-2', 'border-gold', 'bg-gold-subtle/50');
                b.classList.add('border', 'border-alpine/15', 'bg-white');
            });
            btn.classList.remove('border', 'border-alpine/15', 'bg-white');
            btn.classList.add('active', 'border-2', 'border-gold', 'bg-gold-subtle/50');
            state.taxi.vehicle = btn.dataset.vehicle;
            updateTaxiEstimator();
        });
    });

    // Trip Type Toggle
    const oneWayBtn = document.getElementById('trip-oneway');
    const roundBtn = document.getElementById('trip-round');

    oneWayBtn.addEventListener('click', () => {
        state.taxi.tripType = 'oneway';
        oneWayBtn.classList.add('bg-alpine', 'text-alabaster', 'shadow-sm');
        oneWayBtn.classList.remove('text-alpine');
        roundBtn.classList.remove('bg-alpine', 'text-alabaster', 'shadow-sm');
        roundBtn.classList.add('text-alpine');
        updateTaxiEstimator();
    });

    roundBtn.addEventListener('click', () => {
        state.taxi.tripType = 'round';
        roundBtn.classList.add('bg-alpine', 'text-alabaster', 'shadow-sm');
        roundBtn.classList.remove('text-alpine');
        oneWayBtn.classList.remove('bg-alpine', 'text-alabaster', 'shadow-sm');
        oneWayBtn.classList.add('text-alpine');
        updateTaxiEstimator();
    });

    // Book Taxi Trigger
    document.getElementById('book-taxi-btn').addEventListener('click', () => {
        const routeObj = taxiRoutes[state.taxi.route];
        openBookingModal({
            category: 'Chauffeur Taxi Transfer',
            title: routeObj.shortName,
            price: `₹${state.taxi.calculatedFare.toLocaleString('en-IN')}`,
            details: `${vehicleLabels[state.taxi.vehicle]} • ${state.taxi.tripType === 'round' ? 'Round Trip' : 'One-Way'}`,
            prefillDate: state.taxi.date
        });
    });

    updateTaxiEstimator();
}

// ---------------------------------------------------------------------
// 5. REAL-TIME BOOKING MODAL & VOUCHER GENERATOR
// ---------------------------------------------------------------------
function openBookingModal({ category, title, price, details, prefillDate = '' }) {
    state.currentBooking = { category, title, price, details };

    document.getElementById('modal-category-badge').textContent = category;
    document.getElementById('modal-service-title').textContent = title;
    document.getElementById('modal-service-price').textContent = price;
    document.getElementById('modal-service-details').textContent = details;

    const guestDateInput = document.getElementById('guest-date');
    const todayStr = new Date().toISOString().split('T')[0];
    guestDateInput.min = todayStr;
    guestDateInput.value = prefillDate || state.taxi.date || todayStr;

    // Reset Modal View to Form Step
    document.getElementById('booking-form').classList.remove('hidden');
    document.getElementById('booking-confirmation').classList.add('hidden');
    document.getElementById('booking-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    document.getElementById('booking-modal').classList.add('hidden');
    document.body.style.overflow = '';
}

document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('guest-name').value.trim();
    const whatsapp = document.getElementById('guest-whatsapp').value.trim();
    const travelDate = document.getElementById('guest-date').value;
    const guests = document.getElementById('guest-count').value;
    const notes = document.getElementById('guest-notes').value.trim();

    // Generate Live Booking Reference ID: AH-2026-XXXX
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const refId = `AH-2026-${randomNum}`;
    const formattedDate = formatReadableDate(travelDate);

    document.getElementById('conf-ref-id').textContent = refId;

    const summaryHTML = `
        <div class="flex justify-between"><span class="text-slateMuted">Guest Name:</span><span class="font-semibold">${escapeHTML(name)}</span></div>
        <div class="flex justify-between"><span class="text-slateMuted">WhatsApp:</span><span class="font-semibold">${escapeHTML(whatsapp)}</span></div>
        <div class="flex justify-between"><span class="text-slateMuted">Service:</span><span class="font-semibold text-right max-w-[62%]">${escapeHTML(state.currentBooking.title)}</span></div>
        <div class="flex justify-between"><span class="text-slateMuted">Package/Fleet:</span><span class="font-medium text-right max-w-[62%]">${escapeHTML(state.currentBooking.details)}</span></div>
        <div class="flex justify-between"><span class="text-slateMuted">Travel Date &amp; Pax:</span><span class="font-semibold">${formattedDate} • ${escapeHTML(guests)}</span></div>
        <div class="flex justify-between pt-2 border-t border-alpine/10"><span class="text-slateMuted">Estimated Tariff:</span><span class="font-bold text-gold-dark text-sm">${escapeHTML(state.currentBooking.price)}</span></div>
    `;
    document.getElementById('conf-summary-box').innerHTML = summaryHTML;

    // Plain-text voucher for Copy & WhatsApp
    const voucherText = [
        `*ADVENTURE HOLIDAYS — SOLANG VALLEY, MANALI*`,
        `Booking Ref: *${refId}*`,
        `Service: ${state.currentBooking.title} (${state.currentBooking.category})`,
        `Details: ${state.currentBooking.details}`,
        `Guest: ${name} (${guests})`,
        `Contact: ${whatsapp}`,
        `Date: ${formattedDate}`,
        `Estimated Tariff: ${state.currentBooking.price}`,
        notes ? `Notes: ${notes}` : ''
    ].filter(Boolean).join('\n');

    state.lastGeneratedVoucherText = voucherText;

    // Configure Direct WhatsApp Dispatch Link
               // 1. Format the client's number (removes spaces/+, adds 91 if missing)
            let clientPhone = whatsapp.replace(/\D/g, ''); 
            if (clientPhone.length === 10) {
                clientPhone = '91' + clientPhone;
            }

            // 2. Create the encoded message
            const encodedMessage = encodeURIComponent(voucherText);
            const agencyWhatsApp = '919816166045'; // YOUR NUMBER

            // 3. Set Link for Admin (YOU receive the booking)
            const waAdminUrl = `https://wa.me/${agencyWhatsApp}?text=${encodedMessage}`;
            document.getElementById('whatsapp-admin-btn').href = waAdminUrl;

            // 4. Set Link for Client (THEY receive the receipt)
            const waClientUrl = `https://wa.me/${clientPhone}?text=${encodedMessage}`;
            document.getElementById('whatsapp-client-btn').href = waClientUrl;
    // Switch to Confirmation Screen
    document.getElementById('booking-form').classList.add('hidden');
    document.getElementById('booking-confirmation').classList.remove('hidden');

    // Also log confirmation notice inside Live Chat Desk
    appendBotMessage(
        `Your reservation slot <strong>${refId}</strong> for <strong>${escapeHTML(state.currentBooking.title)}</strong> (${formattedDate}) is locked! Our Solang dispatch captain has queued your itinerary.`
    );
});

function copyBookingSummary() {
    if (!state.lastGeneratedVoucherText) return;
    const tempTextarea = document.createElement('textarea');
    tempTextarea.value = state.lastGeneratedVoucherText;
    document.body.appendChild(tempTextarea);
    tempTextarea.select();
    document.execCommand('copy');
    document.body.removeChild(tempTextarea);

    const copyText = document.getElementById('copy-btn-text');
    copyText.textContent = 'Copied!';
    showToast('Booking voucher copied to clipboard!');
    setTimeout(() => { copyText.textContent = 'Copy Voucher'; }, 2500);
}

// ---------------------------------------------------------------------
// 6. REAL-TIME INTERACTIVE CONCIERGE CHAT ENGINE
// ---------------------------------------------------------------------
const chatWindow = document.getElementById('chat-window');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
let chatInitialized = false;

function toggleChat(forceState = null) {
    const isHidden = chatWindow.classList.contains('hidden');
    const shouldOpen = forceState !== null ? forceState : isHidden;

    if (shouldOpen) {
        chatWindow.classList.remove('hidden');
        if (!chatInitialized) {
            initChatGreeting();
            chatInitialized = true;
        }
        setTimeout(() => chatInput.focus(), 100);
    } else {
        chatWindow.classList.add('hidden');
    }
}

function initChatGreeting() {
    appendBotMessage(
        `Namaste from <strong>Solang Valley, Manali</strong>! I'm your Adventure Holidays Live Concierge. How may I assist with your Himalayan trip today?`,
        [
            {
                label: 'Book Solang Paragliding (₹3,500)',
                action: () => openBookingModal({
                    category: 'Adventure Activity',
                    title: 'High-Fly Tandem Paragliding',
                    price: '₹3,500',
                    details: 'Solang Valley (8,400 ft Launch) • 12–18 Mins Airtime'
                })
            },
            {
                label: 'Book Atal Tunnel & Sissu SUV',
                action: () => openBookingModal({
                    category: 'Chauffeur Taxi Transfer',
                    title: 'Manali → Atal Tunnel & Sissu',
                    price: '₹4,600',
                    details: 'Innova Crysta (6–7 Pax) • Full Day Sightseeing'
                })
            }
        ]
    );
}

function appendUserMessage(text) {
    const bubble = document.createElement('div');
    bubble.className = 'flex justify-end';
    bubble.innerHTML = `
        <div class="bg-alpine text-alabaster text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tr-sm max-w-[82%] shadow-sm">
            ${escapeHTML(text)}
        </div>
    `;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendBotMessage(htmlText, actionButtons = []) {
    const wrapper = document.createElement('div');
    wrapper.className = 'flex flex-col items-start space-y-2';

    const bubble = document.createElement('div');
    bubble.className = 'bg-white border border-gold/25 text-alpine text-xs sm:text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-[88%] shadow-sm leading-relaxed';
    bubble.innerHTML = htmlText;
    wrapper.appendChild(bubble);

    if (actionButtons.length > 0) {
        const btnGroup = document.createElement('div');
        btnGroup.className = 'flex flex-wrap gap-1.5 max-w-[90%]';
        actionButtons.forEach(btnObj => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'px-3 py-1.5 rounded-xl bg-gold text-alpine font-semibold text-xs hover:bg-gold-light transition-colors shadow-sm inline-flex items-center';
            b.innerHTML = `<i class="fa-solid fa-bolt mr-1.5 text-[10px]"></i> ${btnObj.label}`;
            b.addEventListener('click', btnObj.action);
            btnGroup.appendChild(b);
        });
        wrapper.appendChild(btnGroup);
    }

    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function processConciergeQuery(query) {
    const q = query.toLowerCase();

    // Simulate natural live desk typing delay
    const typingId = 'typing-' + Date.now();
    const typingEl = document.createElement('div');
    typingEl.id = typingId;
    typingEl.className = 'text-[11px] text-slateMuted italic px-2';
    typingEl.textContent = 'Solang Concierge is typing...';
    chatMessages.appendChild(typingEl);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const el = document.getElementById(typingId);
        if (el) el.remove();

        if (q.includes('weather') || q.includes('snow') || q.includes('temperature') || q.includes('atal') || q.includes('rohtang')) {
            appendBotMessage(
                `<strong>Live Solang &amp; Manali Update:</strong> Clear crisp alpine skies (6°C). Fresh snow patches are active at Upper Solang, Anjani Mahadev &amp; Sissu (via Atal Tunnel). All 4x4 taxis and snow activities are operating smoothly!`,
                [
                    {
                        label: 'Book Snow Bike Tour (₹2,200)',
                        action: () => openBookingModal({
                            category: 'Adventure Activity',
                            title: '4x4 Snowmobile / Snow Bike Tour',
                            price: '₹2,200',
                            details: 'Upper Solang & Anjani Mahadev • 30 Mins Guided'
                        })
                    },
                    {
                        label: 'Book Atal Tunnel Taxi',
                        action: () => openBookingModal({
                            category: 'Chauffeur Taxi Transfer',
                            title: 'Manali → Atal Tunnel & Sissu',
                            price: '₹4,600',
                            details: 'Innova Crysta (6–7 Pax) • Snow-Ready SUV'
                        })
                    }
                ]
            );
        } else if (q.includes('paragliding') || q.includes('fly') || q.includes('rafting') || q.includes('ski') || q.includes('zipline') || q.includes('adventure')) {
            appendBotMessage(
                `<strong>Solang Adventure Sports Status:</strong> Wind thermals at our 8,400 ft Solang ridge are ideal right now! Tandem Paragliding (₹3,500), Skiing (₹1,800), and Beas River Rafting (₹1,400) have immediate slots open.`,
                [
                    {
                        label: 'Instant Book Paragliding',
                        action: () => openBookingModal({
                            category: 'Adventure Activity',
                            title: 'High-Fly Tandem Paragliding',
                            price: '₹3,500',
                            details: 'Solang Valley (8,400 ft) • Certified Pilot + GoPro'
                        })
                    },
                    {
                        label: 'Book River Rafting (₹1,400)',
                        action: () => openBookingModal({
                            category: 'Adventure Activity',
                            title: 'White-Water River Rafting',
                            price: '₹1,400',
                            details: 'Beas River • 14 km Grade II-III Rapids'
                        })
                    }
                ]
            );
        } else if (q.includes('taxi') || q.includes('cab') || q.includes('chandigarh') || q.includes('bhuntar') || q.includes('airport') || q.includes('fare')) {
            appendBotMessage(
                `Our hill-certified fleet runs 24/7:<br>• <strong>Bhuntar Airport ↔ Manali:</strong> ₹2,200 (Dzire) / ₹3,400 (Crysta)<br>• <strong>Chandigarh ↔ Manali:</strong> ₹6,200 (Dzire) / ₹8,900 (Crysta)<br>You can lock a cab right here or adjust routes in the estimator.`,
                [
                    {
                        label: 'Book Chandigarh → Manali SUV',
                        action: () => openBookingModal({
                            category: 'Chauffeur Taxi Transfer',
                            title: 'Chandigarh ↔ Manali',
                            price: '₹8,900',
                            details: 'Innova Crysta (6–7 Pax) • One-Way Transfer'
                        })
                    },
                    {
                        label: 'Book Bhuntar Pickup (₹2,200)',
                        action: () => openBookingModal({
                            category: 'Chauffeur Taxi Transfer',
                            title: 'Bhuntar Airport ↔ Manali',
                            price: '₹2,200',
                            details: 'Sedan / Dzire (4 Pax) • Airport Arrival Pickup'
                        })
                    }
                ]
            );
        } else if (q.includes('package') || q.includes('honeymoon') || q.includes('spiti') || q.includes('custom') || q.includes('hotel')) {
            appendBotMessage(
                `We specialize in bespoke Manali &amp; Spiti itineraries! Popular choices include our <strong>4D/3N Solang Alpine Escape (₹18,500)</strong> and <strong>5D/4N Luxury Honeymoon Suite (₹24,800)</strong>. Would you like to lock a custom quote?`,
                [
                    {
                        label: 'Book Honeymoon Package',
                        action: () => openBookingModal({
                            category: 'Tour Package',
                            title: 'Manali Honeymoon & Boutique Stay',
                            price: '₹24,800',
                            details: '5 Days / 4 Nights • Luxury Cedarwood Suite & Private Cab'
                        })
                    },
                    {
                        label: 'Request Bespoke Itinerary',
                        action: () => openBookingModal({
                            category: 'Custom Package Inquiry',
                            title: 'Bespoke Manali & Solang Package',
                            price: 'Tailored Quote',
                            details: 'Custom boutique hotel, private SUV & activities'
                        })
                    }
                ]
            );
        } else {
            appendBotMessage(
                `I can help you check live Solang weather, calculate Chandigarh/Bhuntar taxi fares, or reserve Paragliding, Skiing &amp; Tour Packages with instant WhatsApp vouchers. Select an option below or tell me your dates:`,
                [
                    {
                        label: 'Book Custom Trip',
                        action: () => openBookingModal({
                            category: 'Concierge Booking',
                            title: 'Custom Manali & Solang Experience',
                            price: 'Custom Quote',
                            details: 'Priority concierge assistance from Solang Desk'
                        })
                    }
                ]
            );
        }
    }, 450);
}

function sendQuickPrompt(promptText) {
    appendUserMessage(promptText);
    processConciergeQuery(promptText);
}

chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = '';
    appendUserMessage(text);
    processConciergeQuery(text);
});

// ---------------------------------------------------------------------
// 7. FILTER TABS, MOBILE MENU & UTILITY HELPERS
// ---------------------------------------------------------------------
function initFilterListeners() {
    // Tour Package Filter Tabs
    document.querySelectorAll('.pkg-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.pkg-filter-btn').forEach(b => {
                b.classList.remove('active', 'bg-alpine', 'text-alabaster');
                b.classList.add('bg-ivory', 'text-alpine');
            });
            btn.classList.remove('bg-ivory', 'text-alpine');
            btn.classList.add('active', 'bg-alpine', 'text-alabaster');
            renderPackages(btn.dataset.filter);
        });
    });

    // Adventure Filter Tabs
    document.querySelectorAll('.adv-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.adv-filter-btn').forEach(b => {
                b.classList.remove('active', 'bg-alpine', 'text-alabaster');
                b.classList.add('bg-ivory', 'text-alpine');
            });
            btn.classList.remove('bg-ivory', 'text-alpine');
            btn.classList.add('active', 'bg-alpine', 'text-alabaster');
            renderAdventures(btn.dataset.advFilter);
        });
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

function formatReadableDate(isoDate) {
    if (!isoDate) return 'Flexible';
    const dateObj = new Date(isoDate + 'T00:00:00');
    return dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function showToast(msg) {
    const toast = document.getElementById('toast-notification');
    document.getElementById('toast-message').textContent = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookingModal();
        toggleChat(false);
    }
});

// Initialize Page
window.addEventListener('DOMContentLoaded', () => {
    renderPackages('all');
    renderAdventures('all');
    initTaxiControls();
    initFilterListeners();
});