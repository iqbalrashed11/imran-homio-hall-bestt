// =========================================================================
// 🚀 HUNDRED SECURITY — মূল ফ্রন্টএন্ড রেন্ডারিং ইঞ্জিন
// =========================================================================

let currentBannerIndex = 0;
let bannerTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  applySectionOrderAndVisibility();
  initContent();
  renderCategories();
  renderServices('all');
  renderBanners();
  initPixel();
});

function getActiveContent() {
  const saved = localStorage.getItem('hundred_site_content');
  return saved ? JSON.parse(saved) : SITE_CONTENT;
}

function getActiveMedia() {
  const saved = localStorage.getItem('hundred_site_media');
  return saved ? JSON.parse(saved) : SITE_MEDIA;
}

function applySectionOrderAndVisibility() {
  const wrapper = document.getElementById('main-sections-wrapper');
  const savedOrder = JSON.parse(localStorage.getItem('hundred_section_order') || 'null');
  const savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');

  if (savedOrder && wrapper) {
    savedOrder.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) wrapper.appendChild(el);
    });
  }

  Object.keys(savedVis).forEach(secId => {
    const el = document.getElementById(secId);
    if (el) {
      if (savedVis[secId] === false) el.classList.add('hidden');
      else el.classList.remove('hidden');
    }
  });
}

function initContent() {
  const c = getActiveContent();
  const m = getActiveMedia();

  // Topbar
  document.getElementById('topbarText').innerText = c.topbar.text;
  document.getElementById('topbarBtn').innerText = c.topbar.btnText;

  // Navbar Brand
  document.getElementById('brandLogoMark').innerText = m.logoSvg || '🛡️';
  document.getElementById('brandNameText').innerText = c.brandName;
  document.getElementById('footBrandName').innerText = `${m.logoSvg || '🛡️'} ${c.brandName}`;

  // ডাইনামিক হেডার মেনু রেন্ডার
  const navBox = document.getElementById('mainNavLinks');
  if (navBox && c.navMenu) {
    navBox.innerHTML = c.navMenu.map((n, i) => `
      <li><a href="#${n.id}" class="${i===0?'active':''}">${n.name}</a></li>
    `).join('') + `<li><a href="javascript:void(0)" onclick="openVisitorBookingsModal()" style="color:var(--primary);font-weight:700;"><i class="fas fa-calendar-check"></i> আমার বুকিং</a></li>`;
  }

  // Nav Contact
  document.getElementById('navPhone').innerHTML = `<i class="fas fa-phone"></i> ${c.contact.phone}`;
  document.getElementById('navPhone').href = `tel:+88${c.contact.phone}`;
  document.getElementById('navWa').href = `https://wa.me/${c.contact.whatsapp}`;

  // About & Video
  document.getElementById('aboutTag').innerText = c.about.tag;
  document.getElementById('aboutTitle').innerText = c.about.title;
  document.getElementById('aboutDesc').innerText = c.about.desc;
  document.getElementById('aboutVideoIframe').src = m.youtubeVideoUrl;
  document.getElementById('aboutFeatures').innerHTML = c.about.features.map(f => `
    <div class="cf"><span>${f.icon}</span><div><h4>${f.title}</h4><p>${f.desc}</p></div></div>
  `).join('');

  // Reviews
  document.getElementById('reviewsGrid').innerHTML = c.reviews.map(r => `
    <div class="rc"><p>"${r.text}"</p><strong>— ${r.name}, ${r.location}</strong></div>
  `).join('');

  // Contact info
  document.getElementById('infoPhone').innerText = c.contact.phone;
  document.getElementById('infoWa').innerText = c.contact.whatsapp;
  document.getElementById('infoMs').innerText = c.contact.messenger;
  document.getElementById('infoImo').innerText = c.contact.imo;
  document.getElementById('infoAddress').innerText = c.contact.address;
  document.getElementById('mapAddressText').innerText = `📍 ${c.contact.address}`;
  document.getElementById('footPhone').innerText = `ফোন: ${c.contact.phone}`;
  document.getElementById('footAddress').innerText = `ঠিকানা: ${c.contact.address}`;

  // Populate Dropdown
  const sel = document.getElementById('custService');
  sel.innerHTML = '<option value="">-- সেবা বেছে নিন --</option>' + c.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
}

// মাল্টি-ব্যানার রেন্ডার
function renderBanners() {
  const m = getActiveMedia();
  const track = document.getElementById('bannerSliderTrack');
  const dotsBox = document.getElementById('bannerDots');
  if (!track || !m.banners || m.banners.length === 0) return;

  track.innerHTML = m.banners.map((b, i) => `
    <div class="banner-slide">
      <img src="${b.image || 'assets/banners/banner1.jpg'}" alt="Banner ${i + 1}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 1200 500%22><rect width=%221200%22 height=%22500%22 fill=%22%23222%22/><text x=%2250%25%22 y=%2250%25%22 fill=%22%23ffd700%22 font-size=%2240%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>HUNDRED SECURITY</text></svg>'"/>
    </div>
  `).join('');

  dotsBox.innerHTML = m.banners.map((_, i) => `
    <span class="bdot ${i === 0 ? 'active' : ''}" onclick="goToBannerSlide(${i})"></span>
  `).join('');

  clearInterval(bannerTimer);
  if (m.banners.length > 1) {
    bannerTimer = setInterval(() => slideBannerManual(1), 3500);
  }
}

function slideBannerManual(dir) {
  const m = getActiveMedia();
  if (!m.banners || m.banners.length <= 1) return;
  currentBannerIndex = (currentBannerIndex + dir + m.banners.length) % m.banners.length;
  updateBannerTrack();
}

function goToBannerSlide(idx) {
  currentBannerIndex = idx;
  updateBannerTrack();
}

function updateBannerTrack() {
  const track = document.getElementById('bannerSliderTrack');
  if (track) track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
  document.querySelectorAll('.bdot').forEach((d, i) => {
    d.classList.toggle('active', i === currentBannerIndex);
  });
}

// ক্যাটাগরি ও সার্ভিস
function renderCategories() {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('categoryRow');
  box.innerHTML = c.categories.map((cat, i) => `
    <div class="cpill ${i === 0 ? 'active' : ''}" onclick="filterServices('${cat.id}', this)">
      <img src="${m.categories[cat.id] || ''}" onerror="this.style.display='none'"/> ${cat.name}
    </div>
  `).join('');
}

function renderServices(catId) {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('sg');
  const items = catId === 'all' ? c.services : c.services.filter(s => s.cat === catId);

  box.innerHTML = items.map(s => {
    const photo = m.servicePhotos[s.id] || '';
    return `
      <div class="sc">
        <div class="sc-img-wrap">
          ${photo ? `<img src="${photo}" alt="${s.name}" onerror="this.parentElement.innerHTML='<span class=\\'sc-img-placeholder\\'>🛡️</span>';"/>` : `<span class="sc-img-placeholder">🛡️</span>`}
        </div>
        <div class="sc-body">
          <div>
            <h3>${s.name}</h3>
            <p class="sc-desc">${s.desc}</p>
          </div>
          <div>
            <div class="sc-price">
              <div><span>৮ ঘণ্টা:</span><strong>${s.price8h}</strong></div>
              <div><span>১২ ঘণ্টা:</span><strong>${s.price12h}</strong></div>
            </div>
            <button class="btn-appt" style="width:100%;justify-content:center" onclick="quickBook('${s.name}')">
              বুক করুন
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterServices(catId, el) {
  document.querySelectorAll('.cpill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  renderServices(catId);
}

function quickBook(name) {
  document.getElementById('custService').value = name;
  document.getElementById('sec-appointment').scrollIntoView({ behavior: 'smooth' });
}

// ডুয়েল সাবমিশন: GOOGLE SHEETS + WHATSAPP
async function handleAppointmentSubmit(e) {
  e.preventDefault();
  const c = getActiveContent();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const service = document.getElementById('custService').value;
  const shift = document.getElementById('custShift').value;
  const msg = document.getElementById('custMsg').value.trim();
  const time = new Date().toLocaleString('bn-BD');

  const booking = { name, phone, service, shift, msg, time };

  let myBookings = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  myBookings.unshift(booking);
  localStorage.setItem('hundred_my_bookings', JSON.stringify(myBookings));

  let allBookings = JSON.parse(localStorage.getItem('hundred_all_bookings') || '[]');
  allBookings.unshift(booking);
  localStorage.setItem('hundred_all_bookings', JSON.stringify(allBookings));

  if (c.admin.googleSheetWebAppUrl) {
    try {
      fetch(c.admin.googleSheetWebAppUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
      });
    } catch(err){}
  }

  const waText = `নতুন বুকিং:\nনাম: ${name}\nফোন: ${phone}\nসার্ভিস: ${service}\nডিউটি: ${shift}\nবিস্তারিত: ${msg}\nসময়: ${time}`;
  const waUrl = `https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
  
  document.getElementById('bookingStatus').innerText = "✅ বুকিং সম্পন্ন হয়েছে! হোয়াটসঅ্যাপে পাঠানো হচ্ছে...";
  setTimeout(() => window.open(waUrl, '_blank'), 500);
}

function initPixel() {
  const c = getActiveContent();
  if (c.admin.pixelCode) {
    document.getElementById('pixel-container').innerHTML = c.admin.pixelCode;
  }
}

function openVisitorBookingsModal() {
  const list = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  alert(`📋 আপনার বুকিং তালিকা:\n\n${list.length ? list.map((b,i)=>`${i+1}. ${b.service} (${b.time})`).join('\n') : 'কোনো বুকিং জমা নেই।'}`);
}