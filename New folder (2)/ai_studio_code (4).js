// =========================================================================
// 👑 MASTER VISUAL BUILDER & ADMIN CONTROLLER
// ফুটারের কপিরাইট লেখার ওপর ডাবল ক্লিক করলেই এই অ্যাডমিন প্যানেল ওপেন হবে
// =========================================================================

let isLiveVisualEditActive = false;

document.addEventListener('DOMContentLoaded', () => {
  const footerTrigger = document.getElementById('footerAdminTrigger');
  if (footerTrigger) {
    footerTrigger.addEventListener('dblclick', () => {
      const c = getActiveContent();
      const inputPass = prompt('এডমিন প্যানেলে প্রবেশের গোপন পাসওয়ার্ড দিন:');
      if (inputPass === c.admin.password) {
        enableAdminMode();
      } else if (inputPass !== null) {
        alert('ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড দিন।');
      }
    });
  }
});

function enableAdminMode() {
  const plusBtn = document.getElementById('adminHeaderPlusBtn');
  if (plusBtn) plusBtn.style.display = 'inline-flex';

  if (document.getElementById('adminMasterBar')) return;
  const bar = document.createElement('div');
  bar.id = 'adminMasterBar';
  bar.className = 'admin-top-bar';
  bar.innerHTML = `
    <div>👑 <strong>এডমিন প্যানেল</strong></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="admin-btn" style="background:#e67e22" onclick="toggleLiveVisualTextEditor()"><i class="fas fa-edit"></i> স্ক্রিনে ক্লিক করে লেখা এডিট</button>
      <button class="admin-btn" style="background:#2980b9" onclick="openMediaManagerModal()"><i class="fas fa-images"></i> ব্যানার ও ফটো আপলোড</button>
      <button class="admin-btn" onclick="openSectionManagerModal()"><i class="fas fa-eye"></i> সেকশন হাইড/শো</button>
      <button class="admin-btn" onclick="openContactSettingsModal()"><i class="fas fa-phone"></i> যোগাযোগ ও পিক্সেল</button>
      <button class="admin-btn" onclick="openBookingsListModal()"><i class="fas fa-list"></i> সব বুকিং ডেটা</button>
      <button class="admin-btn" style="background:#27ae60" onclick="exportHardSaveFiles()"><i class="fas fa-save"></i> ফাইল ডাউনলোড (স্থায়ী সেভ)</button>
      <button class="admin-btn" style="background:#e74c3c" onclick="location.reload()">লগআউট</button>
    </div>
  `;
  document.body.prepend(bar);
  alert('🎉 এডমিন মোড সক্রিয় হয়েছে!\n\n১. "স্ক্রিনে ক্লিক করে লেখা এডিট" চালু করে সরাসরি যেকোনো লেখায় ক্লিক করে টাইপ করতে পারবেন।\n২. "ব্যানার ও ফটো আপলোড" দিয়ে ছবি বদলাতে পারবেন।');
}

// =========================================================================
// ১. সরাসরি স্ক্রিনে ক্লিক করে লেখা পরিবর্তন (Live Visual Builder)
// =========================================================================
function toggleLiveVisualTextEditor() {
  isLiveVisualEditActive = !isLiveVisualEditActive;
  document.body.contentEditable = isLiveVisualEditActive ? "true" : "false";

  // নোটিফিকেশন বার
  let floatNotice = document.getElementById('adminEditNotice');
  if (isLiveVisualEditActive) {
    if (!floatNotice) {
      floatNotice = document.createElement('div');
      floatNotice.id = 'adminEditNotice';
      floatNotice.style.cssText = 'position:fixed;bottom:20px;left:20px;background:#e67e22;color:#fff;padding:12px 20px;border-radius:10px;z-index:99999;box-shadow:0 4px 15px rgba(0,0,0,0.3);font-size:14px;display:flex;gap:12px;align-items:center;';
      floatNotice.innerHTML = `
        <span>✏️ <strong>লাইভ এডিট মোড চালু:</strong> স্ক্রিনের যেকোনো লেখার ওপর ক্লিক করে কিবোর্ড দিয়ে লিখুন।</span>
        <button class="admin-btn" style="background:#27ae60" onclick="saveLiveVisualEdits()">💾 লেখা সেভ করুন</button>
      `;
      document.body.appendChild(floatNotice);
    }
  } else {
    if (floatNotice) floatNotice.remove();
  }
}

function saveLiveVisualEdits() {
  const c = getActiveContent();

  // স্ক্রিনের পরিবর্তিত টেক্সট সংগ্রহ
  const topText = document.getElementById('topbarText');
  if (topText) c.topbar.text = topText.innerText.trim();

  const brandEl = document.getElementById('brandNameText');
  if (brandEl) c.brandName = brandEl.innerText.trim();

  const aboutTitle = document.getElementById('aboutTitle');
  if (aboutTitle) c.about.title = aboutTitle.innerText.trim();

  const aboutDesc = document.getElementById('aboutDesc');
  if (aboutDesc) c.about.desc = aboutDesc.innerText.trim();

  localStorage.setItem('hundred_site_content', JSON.stringify(c));
  toggleLiveVisualTextEditor();
  alert('✅ স্ক্রিনের সমস্ত বাংলা লেখা সফলভাবে সেভ হয়েছে!');
}

// =========================================================================
// ২. মাল্টি-ব্যানার ও ফটো আপলোড ম্যানেজার
// =========================================================================
function openMediaManagerModal() {
  const m = getActiveMedia();
  const c = getActiveContent();

  let html = `
    <div style="background:#fff3cd;padding:10px;border-radius:8px;font-size:13px;margin-bottom:15px;border:1px solid #ffeeba">
      💡 <strong>সহজ টিপস:</strong> কোনো ফাইলের নাম টাইপ করতে হবে না। <strong>"📁 ছবি নির্বাচন"</strong> বাটনে ক্লিক করে ছবি সিলেক্ট করলেই পাথ স্বয়ংক্রিয়ভাবে বসে যাবে।
    </div>

    <!-- ব্যানারসমূহ -->
    <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 0 6px">
      <h4 style="color:var(--primary-dark);margin:0">১. ব্যানারসমূহ (ইউটিউব ১৬:৯ অটো-ফিট):</h4>
      <button class="admin-btn" style="background:#2980b9" onclick="addNewBannerRow()"><i class="fas fa-plus"></i> ➕ নতুন ব্যানার যোগ</button>
    </div>
    
    <div id="adminBannersList" style="margin-bottom:15px">
      ${m.banners.map((b, idx) => `
        <div class="admin-banner-row" id="banner-row-${idx}" style="display:flex;gap:10px;align-items:center;background:#fff5f7;border:1px solid var(--border);padding:8px;border-radius:8px;margin-bottom:8px;flex-wrap:wrap">
          <img id="prev-banner-${idx}" src="${b.image}" style="width:75px;height:40px;object-fit:cover;border-radius:4px;background:#eee" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 75 40%22><rect width=%2275%22 height=%2240%22 fill=%22%23eee%22/></svg>'"/>
          <input type="text" id="adm-banner-input-${idx}" value="${b.image}" style="flex:1;min-width:160px;padding:6px;border:1px solid #ccc;border-radius:4px" placeholder="assets/banners/banner.jpg"/>
          <label class="admin-btn" style="background:#3498db;cursor:pointer;padding:6px 10px;font-size:12px">
            <i class="fas fa-folder-open"></i> 📁 ছবি নির্বাচন
            <input type="file" accept="image/*" style="display:none" onchange="handleFileSelect(event, 'adm-banner-input-${idx}', 'prev-banner-${idx}', 'assets/banners/')"/>
          </label>
          ${m.banners.length > 1 ? `<button class="admin-btn" style="background:#e74c3c;padding:6px 10px" onclick="deleteBannerRow(${idx})"><i class="fas fa-trash"></i></button>` : ''}
        </div>
      `).join('')}
    </div>

    <!-- ইউটিউব লিঙ্ক -->
    <h4 style="margin:15px 0 6px;color:var(--primary-dark)">২. ইউটিউব ভিডিও লিঙ্ক:</h4>
    <div class="admin-row" style="margin-bottom:15px">
      <span>YouTube URL:</span>
      <input type="text" id="adm-yt-url" value="${m.youtubeVideoUrl || ''}" placeholder="https://www.youtube.com/embed/..."/>
    </div>

    <!-- ১০টি সার্ভিসের ফটো আপলোড বাটন -->
    <h4 style="margin:15px 0 6px;color:var(--primary-dark)">৩. ১০টি সার্ভিসের ফটো পরিবর্তন:</h4>
    <div style="max-height:260px;overflow-y:auto;padding-right:5px">
      ${c.services.map(s => {
        const photoPath = m.servicePhotos[s.id] || '';
        return `
          <div style="display:flex;gap:10px;align-items:center;background:#fff8f9;border:1px solid var(--border);padding:8px;border-radius:8px;margin-bottom:8px;flex-wrap:wrap">
            <img id="prev-svc-${s.id}" src="${photoPath}" style="width:45px;height:45px;object-fit:cover;border-radius:6px;background:#eee" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 45 45%22><rect width=%2245%22 height=%2245%22 fill=%22%23eee%22/></svg>'"/>
            <div style="flex:1;min-width:140px">
              <strong style="font-size:12px;display:block">${s.name.split('—')[0]}</strong>
              <input type="text" id="adm-svc-img-${s.id}" value="${photoPath}" style="width:100%;padding:4px 6px;font-size:12px;border:1px solid #ccc;border-radius:4px" placeholder="assets/photos/image.jpg"/>
            </div>
            <label class="admin-btn" style="background:#3498db;cursor:pointer;font-size:11px;padding:6px 10px">
              <i class="fas fa-folder-open"></i> 📁 ছবি নির্বাচন
              <input type="file" accept="image/*" style="display:none" onchange="handleFileSelect(event, 'adm-svc-img-${s.id}', 'prev-svc-${s.id}', 'assets/photos/')"/>
            </label>
          </div>
        `;
      }).join('')}
    </div>

    <button class="admin-btn" style="width:100%;margin-top:16px;padding:12px;font-size:14px;background:#27ae60" onclick="saveAllMediaPaths()">
      <i class="fas fa-check-circle"></i> সমস্ত ব্যানার ও ছবি সংরক্ষণ করুন
    </button>
  `;

  showModal('ব্যানার ও ফটো আপলোড ম্যানেজার', html);
}

function addNewBannerRow() {
  const m = getActiveMedia();
  m.banners.push({ id: `banner_${Date.now()}`, image: 'assets/banners/banner1.jpg' });
  localStorage.setItem('hundred_site_media', JSON.stringify(m));
  openMediaManagerModal();
}

function deleteBannerRow(idx) {
  const m = getActiveMedia();
  if (m.banners.length <= 1) return alert('কমপক্ষে একটি ব্যানার থাকতে হবে!');
  m.banners.splice(idx, 1);
  localStorage.setItem('hundred_site_media', JSON.stringify(m));
  openMediaManagerModal();
}

function handleFileSelect(event, inputId, previewImgId, defaultFolder) {
  const file = event.target.files[0];
  if (!file) return;

  const inputEl = document.getElementById(inputId);
  if (inputEl) inputEl.value = `${defaultFolder}${file.name}`;

  const reader = new FileReader();
  reader.onload = function(e) {
    const prevEl = document.getElementById(previewImgId);
    if (prevEl) prevEl.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function saveAllMediaPaths() {
  const m = getActiveMedia();
  const c = getActiveContent();

  m.banners.forEach((b, idx) => {
    const input = document.getElementById(`adm-banner-input-${idx}`);
    if (input) b.image = input.value.trim();
  });

  m.youtubeVideoUrl = document.getElementById('adm-yt-url').value.trim();

  c.services.forEach(s => {
    const input = document.getElementById(`adm-svc-img-${s.id}`);
    if (input) m.servicePhotos[s.id] = input.value.trim();
  });

  localStorage.setItem('hundred_site_media', JSON.stringify(m));
  initContent();
  renderCategories();
  renderServices('all');
  renderBanners();
  alert('✅ সমস্ত ব্যানার ও ছবি সফলভাবে সেভ হয়েছে!');
}

// =========================================================================
// ৩. সেকশন হাইড/শো ও উপরে-নিচে সাজানোর ম্যানেজার
// =========================================================================
function openSectionManagerModal() {
  const sections = Array.from(document.querySelectorAll('.sortable-section'));
  const savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');

  const rows = sections.map((sec, idx) => {
    const secId = sec.id;
    const secName = sec.getAttribute('data-sec-name') || secId;
    const isHidden = savedVis[secId] === false || sec.classList.contains('hidden');

    return `
      <div class="sec-toggle-row">
        <span><strong>${idx + 1}. ${secName}</strong></span>
        <div style="display:flex;gap:8px;align-items:center">
          <button class="admin-btn" style="background:${isHidden ? '#95a5a6' : '#2980b9'}" onclick="toggleSectionVisibility('${secId}', this)">
            <i class="fas ${isHidden ? 'fa-eye-slash' : 'fa-eye'}"></i> ${isHidden ? 'লুকানো' : 'দৃশ্যমান'}
          </button>
          <button class="admin-btn" onclick="moveSection('${secId}', -1)" ${idx === 0 ? 'disabled' : ''}><i class="fas fa-arrow-up"></i></button>
          <button class="admin-btn" onclick="moveSection('${secId}', 1)" ${idx === sections.length - 1 ? 'disabled' : ''}><i class="fas fa-arrow-down"></i></button>
        </div>
      </div>
    `;
  }).join('');

  showModal('সেকশন হাইড/শো ও সাজানো', rows);
}

function toggleSectionVisibility(secId, btn) {
  const el = document.getElementById(secId);
  if (!el) return;
  const isHidden = el.classList.toggle('hidden');

  let savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');
  savedVis[secId] = !isHidden;
  localStorage.setItem('hundred_section_vis', JSON.stringify(savedVis));

  btn.innerHTML = `<i class="fas ${isHidden ? 'fa-eye-slash' : 'fa-eye'}"></i> ${isHidden ? 'লুকানো' : 'দৃশ্যমান'}`;
  btn.style.background = isHidden ? '#95a5a6' : '#2980b9';
}

function moveSection(secId, direction) {
  const wrapper = document.getElementById('main-sections-wrapper');
  const el = document.getElementById(secId);
  if (!el || !wrapper) return;

  if (direction === -1 && el.previousElementSibling) {
    wrapper.insertBefore(el, el.previousElementSibling);
  } else if (direction === 1 && el.nextElementSibling) {
    wrapper.insertBefore(el.nextElementSibling, el);
  }

  const newOrder = Array.from(wrapper.querySelectorAll('.sortable-section')).map(s => s.id);
  localStorage.setItem('hundred_section_order', JSON.stringify(newOrder));
  openSectionManagerModal();
}

// =========================================================================
// ৪. যোগাযোগ, পাসওয়ার্ড, গুগল অ্যাপস্ক্রিপ্ট ও মেটা পিক্সেল সেটিংস
// =========================================================================
function openContactSettingsModal() {
  const c = getActiveContent();
  const html = `
    <div class="admin-row"><span>মোবাইল নম্বর:</span><input type="text" id="adm-phone" value="${c.contact.phone}"/></div>
    <div class="admin-row"><span>হোয়াটসঅ্যাপ (88 সহ):</span><input type="text" id="adm-wa" value="${c.contact.whatsapp}"/></div>
    <div class="admin-row"><span>ফেসবুক মেসেঞ্জার ID:</span><input type="text" id="adm-ms" value="${c.contact.messenger}"/></div>
    <div class="admin-row"><span>ইমো নম্বর:</span><input type="text" id="adm-imo" value="${c.contact.imo}"/></div>
    <div class="admin-row"><span>অফিস ঠিকানা:</span><input type="text" id="adm-addr" value="${c.contact.address}"/></div>
    <div class="admin-row"><span>অ্যাডমিন পাসওয়ার্ড:</span><input type="text" id="adm-pass" value="${c.admin.password}"/></div>
    <div class="admin-row"><span>Google Apps Script URL:</span><input type="text" id="adm-sheet-url" value="${c.admin.googleSheetWebAppUrl}"/></div>
    <div style="margin-top:10px">
      <label style="font-size:13px;font-weight:bold;color:var(--primary-dark)">📊 মেটা পিক্সেল / গুগল ট্যাগ ম্যানেজার স্ক্রিপ্ট কোড:</label>
      <textarea id="adm-pixel" rows="3" style="width:100%;margin-top:4px" placeholder="<!-- Meta Pixel Code বা GTM Script এখানে পেস্ট করুন -->">${c.admin.pixelCode || ''}</textarea>
    </div>
    <button class="admin-btn" style="width:100%;margin-top:14px;padding:10px" onclick="saveContactSettings()">সেটিংস সংরক্ষণ করুন</button>
  `;
  showModal('যোগাযোগ তথ্য, পাসওয়ার্ড ও পিক্সেল সেটিংস', html);
}

function saveContactSettings() {
  const c = getActiveContent();
  c.contact.phone = document.getElementById('adm-phone').value.trim();
  c.contact.whatsapp = document.getElementById('adm-wa').value.trim();
  c.contact.messenger = document.getElementById('adm-ms').value.trim();
  c.contact.imo = document.getElementById('adm-imo').value.trim();
  c.contact.address = document.getElementById('adm-addr').value.trim();
  c.admin.password = document.getElementById('adm-pass').value.trim();
  c.admin.googleSheetWebAppUrl = document.getElementById('adm-sheet-url').value.trim();
  c.admin.pixelCode = document.getElementById('adm-pixel').value.trim();

  localStorage.setItem('hundred_site_content', JSON.stringify(c));
  initContent();
  initPixel();
  alert('✅ সেটিংস ও পিক্সেল সফলভাবে সংরক্ষিত হয়েছে!');
}

// =========================================================================
// ৫. নতুন সার্ভিস যোগ (হেডার প্লাস বাটন)
// =========================================================================
function openAddServiceModal() {
  const html = `
    <div class="admin-row"><span>সার্ভিসের নাম:</span><input type="text" id="new-svc-name" placeholder="যেমন: নতুন সিকিউরিটি প্যাকেজ"/></div>
    <div class="admin-row"><span>ক্যাটাগরি:</span>
      <select id="new-svc-cat">
        <option value="guard">সিকিউরিটি গার্ড</option>
        <option value="supervisor">সুপারভাইজার</option>
        <option value="lady">লেডি গার্ড</option>
        <option value="support">অফিস সাপোর্ট</option>
        <option value="armed">আর্মড গার্ড</option>
      </select>
    </div>
    <div class="admin-row"><span>বিবরণ:</span><input type="text" id="new-svc-desc" placeholder="যোগ্যতা ও সংক্ষিপ্ত বিবরণ"/></div>
    <div class="admin-row"><span>৮ ঘণ্টা চার্জ:</span><input type="text" id="new-svc-p8" placeholder="৳১৫,০০০"/></div>
    <div class="admin-row"><span>১২ ঘণ্টা চার্জ:</span><input type="text" id="new-svc-p12" placeholder="৳১৯,০০০"/></div>
    <div class="admin-row"><span>ছবির পাথ:</span><input type="text" id="new-svc-photo" placeholder="assets/photos/new.jpg"/></div>
    <button class="admin-btn" style="width:100%;margin-top:10px" onclick="addNewServiceSubmit()">সার্ভিসটি যুক্ত করুন</button>
  `;
  showModal('নতুন সার্ভিস যুক্ত করুন', html);
}

function addNewServiceSubmit() {
  const c = getActiveContent();
  const m = getActiveMedia();

  const name = document.getElementById('new-svc-name').value.trim();
  const cat = document.getElementById('new-svc-cat').value;
  const desc = document.getElementById('new-svc-desc').value.trim();
  const p8 = document.getElementById('new-svc-p8').value.trim();
  const p12 = document.getElementById('new-svc-p12').value.trim();
  const photo = document.getElementById('new-svc-photo').value.trim();

  if (!name) return alert('সার্ভিসের নাম দিন!');

  const newId = c.services.length ? Math.max(...c.services.map(s => s.id)) + 1 : 1;
  c.services.push({ id: newId, cat, name, desc, price8h: p8, price12h: p12 });
  if (photo) m.servicePhotos[newId] = photo;

  localStorage.setItem('hundred_site_content', JSON.stringify(c));
  localStorage.setItem('hundred_site_media', JSON.stringify(m));
  renderServices('all');
  initContent();
  alert('🎉 নতুন সার্ভিসটি সফলভাবে ওয়েবসাইটে যুক্ত হয়েছে!');
  document.getElementById('adminDynamicModal').remove();
}

// =========================================================================
// ৬. হার্ড সেভ ও ফাইল এক্সপোর্ট (গিটহাব ও লোকাল ফাইল পার্মানেন্ট সেভ)
// =========================================================================
function exportHardSaveFiles() {
  const c = getActiveContent();
  const m = getActiveMedia();

  const contentBlob = new Blob(["const SITE_CONTENT = " + JSON.stringify(c, null, 2) + ";"], { type: 'application/javascript' });
  const a1 = document.createElement('a');
  a1.href = URL.createObjectURL(contentBlob);
  a1.download = 'content.js';
  a1.click();

  setTimeout(() => {
    const mediaBlob = new Blob(["const SITE_MEDIA = " + JSON.stringify(m, null, 2) + ";"], { type: 'application/javascript' });
    const a2 = document.createElement('a');
    a2.href = URL.createObjectURL(mediaBlob);
    a2.download = 'media-paths.js';
    a2.click();
  }, 400);

  alert('🎉 আপনার আপডেটকৃত `content.js` এবং `media-paths.js` ফাইল দুটি ডাউনলোড হয়েছে!\n\nএগুলো প্রজেক্টের `js/` ফোল্ডারে রেখে গিটহাবে পুশ করলেই আজীবনের জন্য যেকোনো ডিভাইস বা ইনকগনিটো মোডে স্থায়ী হয়ে যাবে।');
}

function showModal(title, bodyHtml) {
  let modal = document.getElementById('adminDynamicModal');
  if (modal) modal.remove();

  const html = `
    <div class="admin-modal-overlay" id="adminDynamicModal">
      <div class="admin-modal-box">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px;border-bottom:1px solid #eee;padding-bottom:8px">
          <h3 style="color:var(--primary-dark)">${title}</h3>
          <button style="border:none;background:none;font-size:22px;cursor:pointer" onclick="this.closest('.admin-modal-overlay').remove()">×</button>
        </div>
        ${bodyHtml}
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
}

function openBookingsListModal() {
  const all = JSON.parse(localStorage.getItem('hundred_all_bookings') || '[]');
  const body = all.length === 0 ? '<p style="text-align:center;color:#777">কোনো বুকিং জমা নেই।</p>' : all.map((b,i)=>`
    <div style="background:#fff8f9;padding:8px;border-radius:6px;margin-bottom:6px;border:1px solid #fce4ec;font-size:12px">
      <strong>${i+1}. ${b.name} (${b.phone})</strong> — ${b.service} [${b.shift}]<br/><small>${b.time} | ${b.msg}</small>
    </div>
  `).join('');
  showModal(`সব ক্লায়েন্ট বুকিং (${all.length} টি)`, body);
}