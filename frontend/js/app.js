
const API_BASE = 'http://localhost:5000/api';

const FALLBACK_VENDORS = [
  { id:1, name:"Royal Celebration Venue", category:"Venues", city:"Mumbai", rating:4.8, reviews:124, price:"₹1,50,000 onwards", image:"https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=400&h=300&fit=crop", tags:["Wedding","Corporate","Birthday"], featured:true, description:"Luxury banquet hall with state-of-the-art facilities for all events." },
  { id:2, name:"Kapoor Photography", category:"Photography", city:"Delhi", rating:4.9, reviews:89, price:"₹50,000 onwards", image:"https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=400&h=300&fit=crop", tags:["Wedding","Pre-Wedding","Events"], featured:true, description:"Award-winning photographers capturing your most precious moments." },
  { id:3, name:"Spice Garden Caterers", category:"Catering", city:"Bangalore", rating:4.7, reviews:203, price:"₹800 per plate", image:"https://images.unsplash.com/photo-1555244162-803834f70033?w=400&h=300&fit=crop", tags:["Wedding","Corporate","Birthday"], featured:true, description:"Multi-cuisine catering service with 20+ years of experience." },
  { id:4, name:"Dream Decor Studio", category:"Decoration", city:"Jaipur", rating:4.6, reviews:156, price:"₹30,000 onwards", image:"https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=300&fit=crop", tags:["Wedding","Birthday","Sangeet"], featured:false, description:"Creative floral and thematic decorations for every occasion." },
  { id:5, name:"Meera Bridal Makeup", category:"Makeup & Beauty", city:"Chennai", rating:4.9, reviews:311, price:"₹15,000 onwards", image:"https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=400&h=300&fit=crop", tags:["Bridal","Engagement","Pre-Wedding"], featured:true, description:"Professional bridal makeup artist with international certifications." },
  { id:6, name:"Beats & Melodies DJ", category:"DJ & Music", city:"Hyderabad", rating:4.5, reviews:78, price:"₹20,000 onwards", image:"https://images.unsplash.com/photo-1571266028027-da98fa73a9e9?w=400&h=300&fit=crop", tags:["Wedding","Birthday","Corporate"], featured:false, description:"Top DJ service with premium sound systems and lighting." },
  { id:7, name:"Golden Moments Films", category:"Videography", city:"Pune", rating:4.8, reviews:95, price:"₹40,000 onwards", image:"https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop", tags:["Wedding","Pre-Wedding","Events"], featured:true, description:"Cinematic wedding films that tell your love story beautifully." },
  { id:8, name:"Petal & Bloom Florists", category:"Decoration", city:"Mumbai", rating:4.7, reviews:142, price:"₹10,000 onwards", image:"https://images.unsplash.com/photo-1487530811015-780c7a1ddbf2?w=400&h=300&fit=crop", tags:["Wedding","Sangeet","Birthday"], featured:false, description:"Exotic floral arrangements and stage decoration specialists." },
  { id:9, name:"Star Events Management", category:"Event Planner", city:"Delhi", rating:4.9, reviews:267, price:"₹2,00,000 onwards", image:"https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop", tags:["Wedding","Corporate","Birthday"], featured:true, description:"End-to-end event planning and management for all occasions." },
  { id:10, name:"Zara Fashion House", category:"Bridal Wear", city:"Surat", rating:4.6, reviews:189, price:"₹25,000 onwards", image:"https://images.unsplash.com/photo-1594938298603-c8148c4b4745?w=400&h=300&fit=crop", tags:["Bridal","Engagement","Sangeet"], featured:false, description:"Exclusive bridal lehengas and designer wear for every celebration." },
  { id:11, name:"Sweet Moments Bakery", category:"Cakes & Sweets", city:"Kolkata", rating:4.8, reviews:334, price:"₹2,500 onwards", image:"https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400&h=300&fit=crop", tags:["Wedding","Birthday","Anniversary"], featured:false, description:"Custom wedding cakes and dessert tables crafted with love." },
  { id:12, name:"Sharma Tent House", category:"Tent & Furniture", city:"Lucknow", rating:4.4, reviews:112, price:"₹50,000 onwards", image:"https://images.unsplash.com/photo-1478146059778-26028b07395a?w=400&h=300&fit=crop", tags:["Wedding","Corporate","Birthday"], featured:false, description:"Premium tents, furniture, and lighting setup for all events." },
];

let allVendors = [];
let filteredVendors = [];
let activeFilters = { event: '', category: '', city: '', search: '' };

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  loadStats();
  loadVendors();
  initHeaderSearch();
});

function initHeader() {
  window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 10);
  });

  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
}

function initHeaderSearch() {
  const input = document.getElementById('headerSearch');
  const dropdown = document.getElementById('searchDropdown');

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q || !allVendors.length) { dropdown.classList.remove('open'); return; }

    const matches = allVendors
      .filter(v => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q))
      .slice(0, 7);

    if (!matches.length) { dropdown.classList.remove('open'); return; }

    dropdown.innerHTML = matches.map(v => `
      <li onclick="openVendorModal(${v.id})">
        <span>${highlightMatch(v.name, q)}</span>
        <span class="cat-badge">${v.category}</span>
      </li>`).join('');
    dropdown.classList.add('open');
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.header__search')) dropdown.classList.remove('open');
  });
}

function highlightMatch(text, q) {
  const idx = text.toLowerCase().indexOf(q);
  if (idx === -1) return text;
  return text.slice(0, idx) + '<strong>' + text.slice(idx, idx + q.length) + '</strong>' + text.slice(idx + q.length);
}

function handleHeaderSearch() {
  const q = document.getElementById('headerSearch').value.trim();
  if (!q) return;
  activeFilters.search = q;
  document.getElementById('searchDropdown').classList.remove('open');
  applyFilters();
  document.getElementById('vendors').scrollIntoView({ behavior: 'smooth' });
}

async function loadStats() {
  try {
    const res = await fetch(`${API_BASE}/stats`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    animateCount('statVendors', data.totalVendors, '+');
    animateCount('statCities', data.totalCities, '+');
    animateCount('statCategories', data.totalCategories, '+');
    animateCount('statEvents', data.totalEvents, '+');
  } catch {
  }
}

function animateCount(id, target, suffix = '') {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start.toLocaleString('en-IN') + suffix;
    if (start >= target) clearInterval(timer);
  }, 20);
}
async function loadVendors() {
  showLoading(true);
  try {
    const res = await fetch(`${API_BASE}/vendors`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    allVendors = data.vendors;
  } catch {
    allVendors = FALLBACK_VENDORS;
  }

  filteredVendors = [...allVendors];
  renderTopVendors();
  renderVendorGrid();
  showLoading(false);
}

function applyFilters() {
  activeFilters.event    = document.getElementById('filterEvent').value;
  activeFilters.category = document.getElementById('filterCategory').value;
  activeFilters.city     = document.getElementById('filterCity').value;

  runFilter();
  renderActiveFilterChips();
  document.getElementById('vendors').scrollIntoView({ behavior: 'smooth' });
}

function filterByCategory(cat) {
  document.getElementById('filterCategory').value = cat;
  activeFilters.category = cat;
  runFilter();
  renderActiveFilterChips();
  document.getElementById('vendors').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  activeFilters = { event: '', category: '', city: '', search: '' };
  document.getElementById('filterEvent').value = '';
  document.getElementById('filterCategory').value = '';
  document.getElementById('filterCity').value = '';
  document.getElementById('inlineSearch').value = '';
  document.getElementById('headerSearch').value = '';
  document.getElementById('sortSelect').value = '';
  filteredVendors = [...allVendors];
  renderVendorGrid();
  renderActiveFilterChips();
}

function runFilter() {
  filteredVendors = allVendors.filter(v => {
    const matchEvent    = !activeFilters.event    || v.tags.some(t => t.toLowerCase().includes(activeFilters.event.toLowerCase()));
    const matchCategory = !activeFilters.category || v.category.toLowerCase() === activeFilters.category.toLowerCase();
    const matchCity     = !activeFilters.city     || v.city.toLowerCase() === activeFilters.city.toLowerCase();
    const matchSearch   = !activeFilters.search   || v.name.toLowerCase().includes(activeFilters.search.toLowerCase()) || v.category.toLowerCase().includes(activeFilters.search.toLowerCase());
    return matchEvent && matchCategory && matchCity && matchSearch;
  });
  renderVendorGrid();
}

function handleInlineSearch() {
  activeFilters.search = document.getElementById('inlineSearch').value.trim();
  runFilter();
}

function handleSort() {
  const sort = document.getElementById('sortSelect').value;
  if (sort === 'rating')  filteredVendors.sort((a, b) => b.rating - a.rating);
  if (sort === 'reviews') filteredVendors.sort((a, b) => b.reviews - a.reviews);
  if (sort === 'name')    filteredVendors.sort((a, b) => a.name.localeCompare(b.name));
  renderVendorGrid();
}
function renderTopVendors() {
  const featured = allVendors.filter(v => v.featured);
  const track = document.getElementById('topVendorTrack');
  track.innerHTML = featured.map(v => vendorCardHTML(v)).join('');
}

function renderVendorGrid() {
  const grid = document.getElementById('vendorsGrid');
  const empty = document.getElementById('emptyState');
  const count = document.getElementById('vendorCount');

  if (!filteredVendors.length) {
    grid.innerHTML = '';
    empty.style.display = 'flex';
    count.textContent = 'No vendors found';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = filteredVendors.map(v => vendorCardHTML(v)).join('');

  const total = allVendors.length;
  const shown = filteredVendors.length;
  count.textContent = shown === total
    ? `Showing all ${total} vendors`
    : `Showing ${shown} of ${total} vendors`;
}

function vendorCardHTML(v) {
  const stars = renderStars(v.rating);
  return `
    <div class="vendor-card" onclick="openVendorModal(${v.id})">
      <div class="vendor-card__img">
        <img src="${v.image}" alt="${v.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop'" />
        ${v.featured ? '<span class="vendor-card__badge"><i class="fas fa-bolt"></i> Featured</span>' : ''}
        <span class="vendor-card__cat">${v.category}</span>
      </div>
      <div class="vendor-card__body">
        <h3 class="vendor-card__name">${v.name}</h3>
        <div class="vendor-card__meta">
          <i class="fas fa-map-marker-alt"></i> ${v.city}
        </div>
        <div class="vendor-card__rating">
          <span class="stars">${stars}</span>
          <span class="rating-num">${v.rating}</span>
          <span class="review-count">(${v.reviews} reviews)</span>
        </div>
        <p class="vendor-card__price">Starting from <strong>${v.price}</strong></p>
        <div class="vendor-card__tags">
          ${v.tags.slice(0, 3).map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="vendor-card__footer">
          <button class="btn btn--outline" onclick="event.stopPropagation(); whatsappContact('${v.name}')">
            <i class="fab fa-whatsapp"></i> WhatsApp
          </button>
          <button class="btn btn--primary" onclick="event.stopPropagation(); openVendorModal(${v.id})">
            View Details
          </button>
        </div>
      </div>
    </div>`;
}

function renderStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) stars += '<i class="fas fa-star"></i>';
    else if (i - rating < 1)     stars += '<i class="fas fa-star-half-alt"></i>';
    else                         stars += '<i class="far fa-star"></i>';
  }
  return stars;
}

function renderActiveFilterChips() {
  const container = document.getElementById('activeFilters');
  const chips = [];

  if (activeFilters.event)    chips.push({ label: `Event: ${activeFilters.event}`,    key: 'event' });
  if (activeFilters.category) chips.push({ label: `Category: ${activeFilters.category}`, key: 'category' });
  if (activeFilters.city)     chips.push({ label: `City: ${activeFilters.city}`,       key: 'city' });
  if (activeFilters.search)   chips.push({ label: `Search: "${activeFilters.search}"`, key: 'search' });

  container.innerHTML = chips.map(c => `
    <div class="filter-chip">
      ${c.label}
      <button onclick="removeFilter('${c.key}')"><i class="fas fa-times"></i></button>
    </div>`).join('');
}

function removeFilter(key) {
  activeFilters[key] = '';
  if (key === 'event')    document.getElementById('filterEvent').value = '';
  if (key === 'category') document.getElementById('filterCategory').value = '';
  if (key === 'city')     document.getElementById('filterCity').value = '';
  if (key === 'search') {
    document.getElementById('inlineSearch').value = '';
    document.getElementById('headerSearch').value = '';
  }
  runFilter();
  renderActiveFilterChips();
}

function openVendorModal(id) {
  const v = allVendors.find(x => x.id === id);
  if (!v) return;

  const stars = renderStars(v.rating);
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-vendor">
      <img class="modal-vendor__img" src="${v.image}" alt="${v.name}" />
      <div class="modal-vendor__body">
        <div class="modal-vendor__header">
          <div>
            <h2 class="modal-vendor__name">${v.name}</h2>
            <p class="modal-vendor__cat">${v.category}</p>
          </div>
          <div class="modal-vendor__price">${v.price}</div>
        </div>
        <div class="modal-vendor__meta">
          <div class="modal-vendor__meta-item"><i class="fas fa-map-marker-alt"></i> ${v.city}</div>
          <div class="modal-vendor__meta-item"><span class="stars">${stars}</span> &nbsp;${v.rating} (${v.reviews} reviews)</div>
          ${v.featured ? '<div class="modal-vendor__meta-item"><i class="fas fa-bolt"></i> Featured Vendor</div>' : ''}
        </div>
        <p class="modal-vendor__desc">${v.description}</p>
        <div class="modal-vendor__tags">
          ${v.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="modal-vendor__actions">
          <a href="https://wa.me/919876543210?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(v.name)}" target="_blank" class="btn btn--outline">
            <i class="fab fa-whatsapp"></i> WhatsApp
          </a>
          <button class="btn btn--primary" onclick="closeModal()">
            <i class="fas fa-calendar-check"></i> Book Now
          </button>
        </div>
      </div>
    </div>`;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function whatsappContact(vendorName) {
  const msg = encodeURIComponent(`Hi, I found ${vendorName} on HarEvent and I'm interested in their services!`);
  window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
}

function showLoading(show) {
  document.getElementById('loadingState').style.display = show ? 'flex' : 'none';
  document.getElementById('vendorsGrid').style.display  = show ? 'none' : 'grid';
}
