// =========================================================================
// 💬 ইমরান হোমিও হল — ৫-সেকেন্ড অটো-পপআপ চ্যাট উইন্ডো মডিউল
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
  init5SecAutoChat();
});

function init5SecAutoChat() {
  const c = getActiveContent();
  const callBtn = document.getElementById('chatCallLink');
  const waBtn = document.getElementById('chatWaLink');
  const msBtn = document.getElementById('chatMsLink');

  if (callBtn) callBtn.href = `tel:+88${c.contact.phone}`;
  if (waBtn) waBtn.href = `https://wa.me/${c.contact.whatsapp}`;
  if (msBtn) msBtn.href = `https://m.me/${c.contact.messenger}`;

  // ভিজিটর ঢোকার ঠিক ৫ সেকেন্ড পর চ্যাট উইন্ডো ওপেন হবে
  setTimeout(() => {
    const win = document.getElementById('chat-window');
    if (win && win.classList.contains('hidden')) {
      win.classList.remove('hidden');
    }
  }, 5000);
}

function toggleChatWindow() {
  const win = document.getElementById('chat-window');
  if (win) win.classList.toggle('hidden');
}

function sendChatMessage() {
  const inp = document.getElementById('chatInput');
  const txt = inp ? inp.value.trim() : '';
  if (!txt) return;

  const body = document.getElementById('chatBody');
  body.innerHTML += `<div class="cmsg user">${txt}</div>`;
  inp.value = '';

  setTimeout(() => {
    body.innerHTML += `<div class="cmsg bot">ধন্যবাদ। আপনার উপসর্গ বা স্বাস্থ্য-সংক্রান্ত প্রশ্ন নিয়ে পরামর্শের জন্য ফোন বা WhatsApp-এ যোগাযোগ করুন।</div>`;
    body.scrollTop = body.scrollHeight;
  }, 600);
}