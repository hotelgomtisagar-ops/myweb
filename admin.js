/* ══════════════════════════════════════════════
   Hotel Gomti Sagar — Admin Panel Logic
   ══════════════════════════════════════════════ */

"use strict";

// ─── CONFIG ───────────────────────────────────
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'hgs@2025';     // change as needed
const LS_BOOKINGS  = 'hgs_bookings';
const LS_ENQUIRIES = 'hgs_enquiries';
const LS_SESSION   = 'hgs_admin_session';

// ─── STATE ────────────────────────────────────
let currentSection = 'dashboard';
let bookings  = [];
let enquiries = [];
let filteredBookings  = [];
let filteredEnquiries = [];

// ─── DOM REFS ──────────────────────────────────
const loginScreen  = document.getElementById('loginScreen');
const adminWrapper = document.getElementById('adminWrapper');
const loginForm    = document.getElementById('loginForm');
const loginError   = document.getElementById('loginError');

// ═══════════════════════════════════════════════
//  AUTH
// ═══════════════════════════════════════════════
function checkSession() {
  const s = sessionStorage.getItem(LS_SESSION);
  if (s === 'true') { showAdmin(); }
  else { showLogin(); }
}

function showLogin() {
  loginScreen.classList.remove('hidden');
  adminWrapper.classList.add('hidden');
}

function showAdmin() {
  loginScreen.classList.add('hidden');
  adminWrapper.classList.remove('hidden');
  loadAllData();
  navigateTo('dashboard');
  updateTopbarDate();
}

loginForm && loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const u = document.getElementById('loginUser').value.trim();
  const p = document.getElementById('loginPass').value;
  if (u === ADMIN_USER && p === ADMIN_PASS) {
    sessionStorage.setItem(LS_SESSION, 'true');
    loginError.classList.remove('show');
    showAdmin();
  } else {
    loginError.textContent = 'Invalid username or password. Please try again.';
    loginError.classList.add('show');
    document.getElementById('loginPass').value = '';
    document.getElementById('loginPass').focus();
  }
});

function logout() {
  if (!confirm('Are you sure you want to logout?')) return;
  sessionStorage.removeItem(LS_SESSION);
  showLogin();
}

// ═══════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════
function navigateTo(section) {
  currentSection = section;
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));

  const sec = document.getElementById('sec-' + section);
  if (sec) sec.classList.add('active');
  const navLink = document.querySelector(`.sidebar-nav a[data-section="${section}"]`);
  if (navLink) navLink.classList.add('active');

  document.querySelector('.topbar-title').textContent = getSectionTitle(section);

  // Close sidebar on mobile
  document.querySelector('.sidebar').classList.remove('open');

  // Render relevant section
  if (section === 'dashboard')  renderDashboard();
  if (section === 'bookings')   renderBookings();
  if (section === 'enquiries')  renderEnquiries();
  if (section === 'settings')   renderSettings();
}

function getSectionTitle(s) {
  const map = {
    dashboard: 'Dashboard',
    bookings:  'Booking Requests',
    enquiries: 'Contact Enquiries',
    settings:  'Settings'
  };
  return map[s] || s;
}

document.querySelectorAll('.sidebar-nav a[data-section]').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    navigateTo(this.dataset.section);
  });
});

// Mobile sidebar toggle
const menuBtn = document.getElementById('sidebarToggle');
menuBtn && menuBtn.addEventListener('click', () => {
  document.querySelector('.sidebar').classList.toggle('open');
});

// ═══════════════════════════════════════════════
//  DATA LAYER
// ═══════════════════════════════════════════════
function loadAllData() {
  bookings  = JSON.parse(localStorage.getItem(LS_BOOKINGS)  || '[]');
  enquiries = JSON.parse(localStorage.getItem(LS_ENQUIRIES) || '[]');
  // Seed demo data if empty
  if (bookings.length === 0 && enquiries.length === 0) seedDemoData();
  filteredBookings  = [...bookings];
  filteredEnquiries = [...enquiries];
}

function saveBookings()  { localStorage.setItem(LS_BOOKINGS,  JSON.stringify(bookings));  }
function saveEnquiries() { localStorage.setItem(LS_ENQUIRIES, JSON.stringify(enquiries)); }

function seedDemoData() {
  bookings = [
    { id:'BK-001', name:'Rahul Sharma', phone:'9876543210', email:'rahul@email.com', checkin:'2025-10-15', checkout:'2025-10-18', roomType:'Mountain View Room', guests:2, message:'Please arrange late check-out if possible.', status:'Confirmed', timestamp:'2025-10-10T09:30:00Z' },
    { id:'BK-002', name:'Priya Verma',  phone:'8765432109', email:'priya@email.com', checkin:'2025-10-20', checkout:'2025-10-22', roomType:'Standard Double',     guests:2, message:'Anniversary trip. Need a quiet room.', status:'Pending',   timestamp:'2025-10-11T14:20:00Z' },
    { id:'BK-003', name:'Amit Joshi',   phone:'7654321098', email:'',               checkin:'2025-11-01', checkout:'2025-11-05', roomType:'Dormitory (4 Beds)',  guests:4, message:'Group of trekkers.', status:'New', timestamp:'2025-10-12T08:00:00Z' },
    { id:'BK-004', name:'Sunita Rawat', phone:'9543210987', email:'sunita@email.com', checkin:'2025-11-10', checkout:'2025-11-12', roomType:'Standard Double',   guests:2, message:'', status:'Cancelled', timestamp:'2025-10-08T16:45:00Z' },
  ];
  enquiries = [
    { id:'ENQ-001', name:'Deepak Negi', phone:'9812345678', email:'deepak@email.com', subject:'banquet', checkin:'', checkout:'', message:'We need the banquet hall for a wedding on Nov 25. Expected 800 guests. Please share package details.', status:'Replied', timestamp:'2025-10-09T11:00:00Z' },
    { id:'ENQ-002', name:'Kavita Singh', phone:'8901234567', email:'kavita@email.com', subject:'room', checkin:'2025-10-28', checkout:'2025-10-30', message:'Do you have a mountain facing room for 2 adults?', status:'New', timestamp:'2025-10-12T10:30:00Z' },
    { id:'ENQ-003', name:'Rohit Bisht', phone:'7890123456', email:'', subject:'travel', checkin:'', checkout:'', message:'How far is Kasar Devi from your hotel? Is it walkable?', status:'Read', timestamp:'2025-10-11T07:15:00Z' },
  ];
  saveBookings();
  saveEnquiries();
  filteredBookings  = [...bookings];
  filteredEnquiries = [...enquiries];
}

// ═══════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════
function renderDashboard() {
  const total    = bookings.length;
  const newBk    = bookings.filter(b => b.status === 'New').length;
  const confirmed= bookings.filter(b => b.status === 'Confirmed').length;
  const newEnq   = enquiries.filter(e => e.status === 'New').length;

  document.getElementById('stat-total').textContent    = total;
  document.getElementById('stat-new').textContent      = newBk;
  document.getElementById('stat-confirmed').textContent= confirmed;
  document.getElementById('stat-enquiries').textContent= newEnq;

  // Recent 5 bookings
  const recent = [...bookings].slice(0, 5);
  const tbody = document.getElementById('recent-bookings-body');
  if (tbody) {
    tbody.innerHTML = recent.length === 0
      ? `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-calendar-times"></i><h4>No bookings yet</h4><p>Bookings submitted via the website will appear here.</p></div></td></tr>`
      : recent.map(b => `
          <tr>
            <td><span class="guest-cell"><span class="guest-avatar">${getInitials(b.name)}</span><div><div class="guest-name">${esc(b.name)}</div><div class="guest-sub">${esc(b.phone)}</div></div></span></td>
            <td>${esc(b.roomType)}</td>
            <td>${formatDate(b.checkin)}</td>
            <td>${formatDate(b.checkout)}</td>
            <td><span class="status-badge status-${b.status.toLowerCase()}">${b.status}</span></td>
            <td><div class="action-group">
              <button class="btn btn-sm btn-outline btn-icon" onclick="viewBooking('${b.id}')" title="View"><i class="fas fa-eye"></i></button>
            </div></td>
          </tr>`).join('');
  }

  updateBadges();
}

// ═══════════════════════════════════════════════
//  BOOKINGS
// ═══════════════════════════════════════════════
function renderBookings(data) {
  const rows = data || filteredBookings;
  const tbody = document.getElementById('bookings-body');
  if (!tbody) return;

  document.getElementById('bookings-count').textContent = rows.length + ' record' + (rows.length !== 1 ? 's' : '');

  tbody.innerHTML = rows.length === 0
    ? `<tr><td colspan="7"><div class="empty-state"><i class="fas fa-calendar-times"></i><h4>No bookings found</h4><p>Try adjusting your filters.</p></div></td></tr>`
    : rows.map(b => `
        <tr>
          <td><code style="font-size:.75rem;color:var(--green)">${esc(b.id)}</code></td>
          <td><span class="guest-cell"><span class="guest-avatar">${getInitials(b.name)}</span><div><div class="guest-name">${esc(b.name)}</div><div class="guest-sub">${esc(b.phone)}</div></div></span></td>
          <td>${esc(b.roomType)}</td>
          <td>${formatDate(b.checkin)} → ${formatDate(b.checkout)}</td>
          <td>${b.guests || '—'}</td>
          <td>
            <select class="status-select" onchange="updateBookingStatus('${b.id}', this.value)" style="border:1px solid #e5e7eb;border-radius:6px;padding:4px 8px;font-size:.78rem;outline:none;background:#fff;">
              ${['New','Pending','Confirmed','Cancelled'].map(s => `<option value="${s}" ${b.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td><div class="action-group">
            <button class="btn btn-sm btn-outline btn-icon" onclick="viewBooking('${b.id}')" title="View Details"><i class="fas fa-eye"></i></button>
            <button class="btn btn-sm btn-outline btn-icon" onclick="whatsappBooking('${b.id}')" title="WhatsApp Guest"><i class="fab fa-whatsapp" style="color:#25d366"></i></button>
            <button class="btn btn-sm btn-danger btn-icon" onclick="deleteBooking('${b.id}')" title="Delete"><i class="fas fa-trash"></i></button>
          </div></td>
        </tr>`).join('');
}

function filterBookings() {
  const search = document.getElementById('booking-search')?.value.toLowerCase() || '';
  const status = document.getElementById('booking-status-filter')?.value || '';
  filteredBookings = bookings.filter(b => {
    const matchSearch = !search ||
      b.name.toLowerCase().includes(search) ||
      b.phone.includes(search) ||
      b.id.toLowerCase().includes(search) ||
      (b.roomType || '').toLowerCase().includes(search);
    const matchStatus = !status || b.status === status;
    return matchSearch && matchStatus;
  });
  renderBookings();
}

function updateBookingStatus(id, status) {
  const b = bookings.find(x => x.id === id);
  if (!b) return;
  b.status = status;
  saveBookings();
  filteredBookings = filteredBookings.map(x => x.id === id ? {...x, status} : x);
  updateBadges();
  showToast(`Booking ${id} marked as <strong>${status}</strong>`);
}

function deleteBooking(id) {
  if (!confirm('Delete this booking record? This cannot be undone.')) return;
  bookings = bookings.filter(b => b.id !== id);
  filteredBookings = filteredBookings.filter(b => b.id !== id);
  saveBookings();
  renderBookings();
  updateBadges();
  showToast('Booking deleted.', 'warning');
}

function viewBooking(id) {
  const b = bookings.find(x => x.id === id);
  if (!b) return;
  const content = `
    <div class="detail-grid">
      <div class="detail-field"><label>Booking ID</label><p><code>${esc(b.id)}</code></p></div>
      <div class="detail-field"><label>Status</label><p><span class="status-badge status-${b.status.toLowerCase()}">${b.status}</span></p></div>
      <div class="detail-field"><label>Guest Name</label><p>${esc(b.name)}</p></div>
      <div class="detail-field"><label>Phone</label><p><a href="tel:${esc(b.phone)}">${esc(b.phone)}</a></p></div>
      <div class="detail-field"><label>Email</label><p>${b.email ? `<a href="mailto:${esc(b.email)}">${esc(b.email)}</a>` : '—'}</p></div>
      <div class="detail-field"><label>Guests</label><p>${b.guests || '—'}</p></div>
      <div class="detail-field"><label>Room Type</label><p>${esc(b.roomType)}</p></div>
      <div class="detail-field"><label>Received On</label><p>${formatDateTime(b.timestamp)}</p></div>
      <div class="detail-field"><label>Check-in</label><p>${formatDate(b.checkin)}</p></div>
      <div class="detail-field"><label>Check-out</label><p>${formatDate(b.checkout)}</p></div>
      <div class="detail-field full"><label>Message / Special Request</label><div class="detail-message">${esc(b.message) || '<em style="color:#aaa">No message provided.</em>'}</div></div>
    </div>
  `;
  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Close</button>
    <a href="tel:${esc(b.phone)}" class="btn btn-primary"><i class="fas fa-phone"></i> Call Guest</a>
    <a href="https://wa.me/91${b.phone.replace(/\D/g,'')}?text=Hello%20${encodeURIComponent(b.name)}%2C%20this%20is%20Hotel%20Gomti%20Sagar.%20Regarding%20your%20booking%20request%20${encodeURIComponent(b.id)}." target="_blank" class="btn btn-gold"><i class="fab fa-whatsapp"></i> WhatsApp</a>
  `;
  openModal(`Booking Details — ${b.id}`, content, footer);
}

function whatsappBooking(id) {
  const b = bookings.find(x => x.id === id);
  if (!b) return;
  const text = `Hello ${b.name}, this is Hotel Gomti Sagar. Regarding your booking request ${b.id} for ${b.roomType} (${formatDate(b.checkin)} to ${formatDate(b.checkout)}). `;
  window.open(`https://wa.me/91${b.phone.replace(/\D/g,'')}?text=${encodeURIComponent(text)}`, '_blank');
}

// ═══════════════════════════════════════════════
//  ENQUIRIES
// ═══════════════════════════════════════════════
function renderEnquiries(data) {
  const rows = data || filteredEnquiries;
  const tbody = document.getElementById('enquiries-body');
  if (!tbody) return;

  document.getElementById('enquiries-count').textContent = rows.length + ' record' + (rows.length !== 1 ? 's' : '');

  tbody.innerHTML = rows.length === 0
    ? `<tr><td colspan="6"><div class="empty-state"><i class="fas fa-inbox"></i><h4>No enquiries found</h4><p>Try adjusting your filters.</p></div></td></tr>`
    : rows.map(e => `
        <tr>
          <td><code style="font-size:.75rem;color:var(--green)">${esc(e.id)}</code></td>
          <td><span class="guest-cell"><span class="guest-avatar">${getInitials(e.name)}</span><div><div class="guest-name">${esc(e.name)}</div><div class="guest-sub">${esc(e.phone)}</div></div></span></td>
          <td><span class="status-badge" style="background:#f0f0f0;color:#555">${formatSubject(e.subject)}</span></td>
          <td style="max-width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.82rem;color:#666">${esc(e.message)}</td>
          <td>
            <select class="status-select" onchange="updateEnquiryStatus('${e.id}', this.value)" style="border:1px solid #e5e7eb;border-radius:6px;padding:4px 8px;font-size:.78rem;outline:none;background:#fff;">
              ${['New','Read','Replied'].map(s => `<option value="${s}" ${e.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td><div class="action-group">
            <button class="btn btn-sm btn-outline btn-icon" onclick="viewEnquiry('${e.id}')" title="View"><i class="fas fa-eye"></i></button>
            <button class="btn btn-sm btn-outline btn-icon" onclick="replyEnquiry('${e.id}')" title="Reply via WhatsApp"><i class="fab fa-whatsapp" style="color:#25d366"></i></button>
            <button class="btn btn-sm btn-danger btn-icon" onclick="deleteEnquiry('${e.id}')" title="Delete"><i class="fas fa-trash"></i></button>
          </div></td>
        </tr>`).join('');
}

function filterEnquiries() {
  const search  = document.getElementById('enq-search')?.value.toLowerCase() || '';
  const subject = document.getElementById('enq-subject-filter')?.value || '';
  const status  = document.getElementById('enq-status-filter')?.value || '';
  filteredEnquiries = enquiries.filter(e => {
    const matchSearch  = !search  || e.name.toLowerCase().includes(search) || e.phone.includes(search) || e.message.toLowerCase().includes(search);
    const matchSubject = !subject || e.subject === subject;
    const matchStatus  = !status  || e.status === status;
    return matchSearch && matchSubject && matchStatus;
  });
  renderEnquiries();
}

function updateEnquiryStatus(id, status) {
  const e = enquiries.find(x => x.id === id);
  if (!e) return;
  e.status = status;
  saveEnquiries();
  filteredEnquiries = filteredEnquiries.map(x => x.id === id ? {...x, status} : x);
  updateBadges();
  showToast(`Enquiry ${id} marked as <strong>${status}</strong>`);
}

function deleteEnquiry(id) {
  if (!confirm('Delete this enquiry? This cannot be undone.')) return;
  enquiries = enquiries.filter(e => e.id !== id);
  filteredEnquiries = filteredEnquiries.filter(e => e.id !== id);
  saveEnquiries();
  renderEnquiries();
  updateBadges();
  showToast('Enquiry deleted.', 'warning');
}

function viewEnquiry(id) {
  const e = enquiries.find(x => x.id === id);
  if (!e) return;
  // Auto-mark as read
  if (e.status === 'New') { e.status = 'Read'; saveEnquiries(); updateBadges(); }
  const content = `
    <div class="detail-grid">
      <div class="detail-field"><label>Enquiry ID</label><p><code>${esc(e.id)}</code></p></div>
      <div class="detail-field"><label>Status</label><p><span class="status-badge status-${e.status.toLowerCase()}">${e.status}</span></p></div>
      <div class="detail-field"><label>Name</label><p>${esc(e.name)}</p></div>
      <div class="detail-field"><label>Phone</label><p><a href="tel:${esc(e.phone)}">${esc(e.phone)}</a></p></div>
      <div class="detail-field"><label>Email</label><p>${e.email ? `<a href="mailto:${esc(e.email)}">${esc(e.email)}</a>` : '—'}</p></div>
      <div class="detail-field"><label>Subject</label><p>${formatSubject(e.subject)}</p></div>
      ${e.checkin ? `<div class="detail-field"><label>Check-in</label><p>${formatDate(e.checkin)}</p></div>` : ''}
      ${e.checkout ? `<div class="detail-field"><label>Check-out</label><p>${formatDate(e.checkout)}</p></div>` : ''}
      <div class="detail-field"><label>Received On</label><p>${formatDateTime(e.timestamp)}</p></div>
      <div class="detail-field full"><label>Message</label><div class="detail-message">${esc(e.message)}</div></div>
    </div>
  `;
  const footer = `
    <button class="btn btn-outline" onclick="closeModal()">Close</button>
    <a href="tel:${esc(e.phone)}" class="btn btn-primary"><i class="fas fa-phone"></i> Call</a>
    <a href="https://wa.me/91${e.phone.replace(/\D/g,'')}?text=Hello%20${encodeURIComponent(e.name)}%2C%20this%20is%20Hotel%20Gomti%20Sagar.%20Thank%20you%20for%20your%20enquiry." target="_blank" class="btn btn-gold"><i class="fab fa-whatsapp"></i> WhatsApp Reply</a>
  `;
  openModal(`Enquiry Details — ${e.id}`, content, footer);
}

function replyEnquiry(id) {
  const e = enquiries.find(x => x.id === id);
  if (!e) return;
  const text = `Hello ${e.name}, thank you for contacting Hotel Gomti Sagar. `;
  window.open(`https://wa.me/91${e.phone.replace(/\D/g,'')}?text=${encodeURIComponent(text)}`, '_blank');
  if (e.status !== 'Replied') {
    e.status = 'Replied';
    saveEnquiries();
    updateBadges();
    renderEnquiries();
  }
}

// ═══════════════════════════════════════════════
//  SETTINGS
// ═══════════════════════════════════════════════
function renderSettings() {
  // Populate from localStorage if saved
  const saved = JSON.parse(localStorage.getItem('hgs_settings') || '{}');
  const fields = ['hotel-name','hotel-phone','hotel-whatsapp','hotel-email','hotel-address','hotel-checkin','hotel-checkout'];
  fields.forEach(f => {
    const el = document.getElementById('setting-' + f.replace('hotel-',''));
    if (el && saved[f]) el.value = saved[f];
  });
}

function saveSettings() {
  const saved = {};
  ['hotel-name','hotel-phone','hotel-whatsapp','hotel-email','hotel-address','hotel-checkin','hotel-checkout'].forEach(f => {
    const el = document.getElementById('setting-' + f.replace('hotel-',''));
    if (el) saved[f] = el.value;
  });
  localStorage.setItem('hgs_settings', JSON.stringify(saved));
  showToast('Settings saved successfully!');
}

function exportBookings() {
  const rows = [
    ['ID','Name','Phone','Email','Room','Check-in','Check-out','Guests','Status','Message','Timestamp'],
    ...bookings.map(b => [b.id, b.name, b.phone, b.email, b.roomType, b.checkin, b.checkout, b.guests, b.status, b.message, b.timestamp])
  ];
  downloadCSV(rows, 'hgs-bookings.csv');
}

function exportEnquiries() {
  const rows = [
    ['ID','Name','Phone','Email','Subject','Status','Message','Timestamp'],
    ...enquiries.map(e => [e.id, e.name, e.phone, e.email, e.subject, e.status, e.message, e.timestamp])
  ];
  downloadCSV(rows, 'hgs-enquiries.csv');
}

function downloadCSV(rows, filename) {
  const csv = rows.map(r => r.map(c => `"${String(c || '').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
  showToast(`${filename} exported!`);
}

function clearAllData() {
  if (!confirm('⚠️ This will delete ALL bookings and enquiries from local storage. This is irreversible.\n\nAre you absolutely sure?')) return;
  if (!confirm('Last chance — DELETE all data?')) return;
  localStorage.removeItem(LS_BOOKINGS);
  localStorage.removeItem(LS_ENQUIRIES);
  bookings = enquiries = filteredBookings = filteredEnquiries = [];
  loadAllData();
  renderDashboard();
  showToast('All data cleared.', 'warning');
}

// ═══════════════════════════════════════════════
//  MODAL
// ═══════════════════════════════════════════════
function openModal(title, content, footer) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML   = content;
  document.getElementById('modalFooter').innerHTML = footer || '';
  document.getElementById('mainModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('mainModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('mainModal')?.addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ═══════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════
function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const t = document.createElement('div');
  t.className = `toast ${type === 'success' ? '' : type}`;
  t.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'times-circle'}"></i> <span>${msg}</span>`;
  container.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ═══════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════
function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function getInitials(name) {
  if (!name) return '?';
  return name.trim().split(' ').slice(0,2).map(n => n[0]).join('').toUpperCase();
}

function formatDate(d) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
  } catch { return d; }
}

function formatDateTime(d) {
  if (!d) return '—';
  try {
    return new Date(d).toLocaleString('en-IN', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' });
  } catch { return d; }
}

function formatSubject(s) {
  const map = { room:'Room Enquiry', banquet:'Banquet / Event', general:'General Info', travel:'Travel Help', feedback:'Feedback', other:'Other' };
  return map[s] || s || '—';
}

function updateBadges() {
  const newBk  = bookings.filter(b => b.status === 'New').length;
  const newEnq = enquiries.filter(e => e.status === 'New').length;
  const bBadge = document.getElementById('badge-bookings');
  const eBadge = document.getElementById('badge-enquiries');
  if (bBadge) { bBadge.textContent = newBk;  bBadge.style.display = newBk  ? '' : 'none'; }
  if (eBadge) { eBadge.textContent = newEnq; eBadge.style.display = newEnq ? '' : 'none'; }
}

function updateTopbarDate() {
  const el = document.querySelector('.topbar-date');
  if (el) el.textContent = new Date().toLocaleDateString('en-IN', { weekday:'long', day:'2-digit', month:'long', year:'numeric' });
}

// ═══════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', checkSession);
