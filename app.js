const members = [
  { name: 'Ariana Brooks', team: 'U16 Eagles', role: 'Player', payment: 'Paid', gdpr: 'Accepted', attendance: '96%' },
  { name: 'Mila Santos', team: 'U16 Eagles', role: 'Coach', payment: 'Paid', gdpr: 'Accepted', attendance: '—' },
  { name: 'Jordan Park', team: 'Senior A', role: 'Player', payment: 'Unpaid', gdpr: 'Accepted', attendance: '88%' },
  { name: 'Nina Cruz', team: 'U12 Sparks', role: 'Coach', payment: 'Paid', gdpr: 'Accepted', attendance: '—' },
  { name: 'Leo Kim', team: 'U14 Wolves', role: 'Player', payment: 'Overdue', gdpr: 'Accepted', attendance: '82%' },
  { name: 'Elena Rossi', team: 'Senior B', role: 'Player', payment: 'Paid', gdpr: 'Accepted', attendance: '91%' },
  { name: 'Sofia Morgan', team: 'U18 Royals', role: 'Player', payment: 'Paid', gdpr: 'Accepted', attendance: '94%' },
];

const teams = [
  { name: 'U12 Sparks', coach: 'Nina Cruz', players: 22, venue: 'Training Hall', attendance: '89%', mood: 'rookie energy' },
  { name: 'U14 Wolves', coach: 'Jon Kim', players: 26, venue: 'Court B', attendance: '91%', mood: 'fast rotations' },
  { name: 'U16 Eagles', coach: 'Mira Santos', players: 24, venue: 'Court A', attendance: '93%', mood: 'elite prep' },
  { name: 'U18 Royals', coach: 'Sam Park', players: 21, venue: 'Court C', attendance: '87%', mood: 'rising squad' },
  { name: 'Senior A', coach: 'Alex Chen', players: 18, venue: 'Main Arena', attendance: '95%', mood: 'performance team' },
  { name: 'Senior B', coach: 'Hana Lee', players: 19, venue: 'Community Gym', attendance: '90%', mood: 'community core' },
];

const sessions = [
  { title: 'U16 Eagles Training', time: 'Today · 5:30 PM', venue: 'Court A', coach: 'Mira Santos', status: 'Venue change', tone: 'orange' },
  { title: 'Senior A Performance Session', time: 'Today · 7:00 PM', venue: 'Main Arena', coach: 'Alex Chen', status: 'On track', tone: 'green' },
  { title: 'U12 Sparks Fundamentals', time: 'Tomorrow · 4:30 PM', venue: 'Training Hall', coach: 'Nina Cruz', status: 'Roster ready', tone: 'blue' },
  { title: 'Senior B Recovery Practice', time: 'Tomorrow · 6:00 PM', venue: 'Community Gym', coach: 'Hana Lee', status: '2 absences', tone: 'orange' },
];

const schedule = [
  { when: 'Mon · 5:30 PM', title: 'U16 Eagles Training', desc: 'Court A · Coach Mira Santos · Attendance check + tactical scrimmage.' },
  { when: 'Tue · 4:30 PM', title: 'U12 Sparks Fundamentals', desc: 'Training Hall · Coach Nina Cruz · Footwork, balance, and team rotation.' },
  { when: 'Wed · 7:00 PM', title: 'Senior A Conditioning', desc: 'Main Arena · Coach Alex Chen · Strength + pace-control session.' },
  { when: 'Thu · 6:00 PM', title: 'Senior B Team Practice', desc: 'Community Gym · Coach Hana Lee · Match prep and lineup rotation.' },
  { when: 'Sat · 9:00 AM', title: 'U18 Royals Scrimmage', desc: 'Court C · Coach Sam Park · Friendly match and attendance review.' },
];

const attendanceRows = [
  { name: 'Ariana Brooks', note: 'Arrived early', present: true },
  { name: 'Emma Tan', note: 'Needs ankle support', present: true },
  { name: 'Riley Chen', note: 'Absent — family reason', present: false },
  { name: 'Sofia Park', note: 'Present', present: true },
  { name: 'Lia Morgan', note: 'Late 10 min', present: true },
];

const payments = [
  { name: 'Jordan Park', team: 'Senior A', amount: '$95', status: 'Unpaid', note: 'Due before Friday practice' },
  { name: 'Leo Kim', team: 'U14 Wolves', amount: '$80', status: 'Overdue', note: '2 cycles pending' },
  { name: 'Ariana Brooks', team: 'U16 Eagles', amount: '$95', status: 'Paid', note: 'Up to date' },
  { name: 'Elena Rossi', team: 'Senior B', amount: '$95', status: 'Paid', note: 'Auto-confirmed' },
];

const substitutions = [
  { session: 'U14 Wolves · Fri 5:00 PM', from: 'Jon Kim', to: 'Sam Park', status: 'Pending', detail: 'Coach Jon is unavailable after 4 PM.' },
  { session: 'Senior B · Sat 9:00 AM', from: 'Hana Lee', to: 'Alex Chen', status: 'Accepted', detail: 'Confirmed and notification prepared.' },
  { session: 'U12 Sparks · Wed 4:30 PM', from: 'Nina Cruz', to: 'Mira Santos', status: 'Requested', detail: 'Awaiting management approval.' },
];

const documents = [
  { title: 'GDPR Consent Pack', type: 'Policy', note: 'Registration and privacy acceptance form.' },
  { title: 'Medical Information Form', type: 'Form', note: 'Emergency and health details for players.' },
  { title: 'Coach Rotation Guide', type: 'Internal', note: 'Rules for training substitutions and approvals.' },
  { title: 'Season Payment Summary', type: 'Report', note: 'Current payment status export for management.' },
];

const notifications = [
  { title: 'Venue change: U16 Eagles', desc: 'Email + push-style draft prepared for players and parents.', type: 'Schedule' },
  { title: 'Payment reminder batch', desc: '18 unpaid members queued for reminder outreach.', type: 'Payments' },
  { title: 'Substitution accepted', desc: 'Senior B Saturday training now assigned to Alex Chen.', type: 'Coach' },
  { title: 'New document published', desc: 'Medical information update ready for U14 and U16 teams.', type: 'Document' },
];

const chartData = [88, 91, 86, 94, 90, 92];
const chartLabels = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

function statusClass(value) {
  const v = value.toLowerCase();
  if (v.includes('overdue')) return 'overdue';
  if (v.includes('unpaid') || v.includes('pending') || v.includes('requested')) return 'unpaid';
  return 'paid';
}

function renderMembers(data = members) {
  const tbody = document.getElementById('memberRows');
  if (!tbody) return;
  tbody.innerHTML = data.map(member => `
    <tr>
      <td><strong>${member.name}</strong></td>
      <td>${member.team}</td>
      <td>${member.role}</td>
      <td><span class="tag ${statusClass(member.payment)}">${member.payment}</span></td>
      <td><span class="tag gdpr">${member.gdpr}</span></td>
      <td>${member.attendance}</td>
    </tr>
  `).join('');
}

function renderSessions() {
  const container = document.getElementById('sessionList');
  if (!container) return;
  container.innerHTML = sessions.map(item => `
    <div class="session-item">
      <div class="session-icon"></div>
      <div class="session-copy">
        <strong>${item.title}</strong>
        <span>${item.time} · ${item.venue} · Coach ${item.coach}</span>
      </div>
      <span class="pill ${item.tone}">${item.status}</span>
    </div>
  `).join('');
}

function renderTeams() {
  const container = document.getElementById('teamCards');
  if (!container) return;
  container.innerHTML = teams.map((team, index) => `
    <article class="team-card team-${index % 3}">
      <div class="team-art"><div class="team-ball"></div></div>
      <span class="mini-label">${team.mood}</span>
      <h3>${team.name}</h3>
      <p>Assigned coach: <strong>${team.coach}</strong></p>
      <div class="team-meta"><span>${team.players} players</span><span>${team.venue}</span><span>${team.attendance} attendance</span></div>
    </article>
  `).join('');
}

function renderSchedule() {
  const container = document.getElementById('scheduleRows');
  if (!container) return;
  container.innerHTML = schedule.map((item, index) => `
    <article class="timeline-row">
      <div class="timeline-date"><span>${item.when}</span></div>
      <div class="timeline-card">
        <span class="mini-label">Training ${String(index + 1).padStart(2, '0')}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
    </article>
  `).join('');
}

function renderAttendance() {
  const container = document.getElementById('attendanceRows');
  if (!container) return;
  container.innerHTML = attendanceRows.map(row => `
    <div class="attendance-row">
      <div><strong>${row.name}</strong><span>${row.note}</span></div>
      <button class="attendance-toggle ${row.present ? 'present' : ''}">${row.present ? 'Present' : 'Absent'}</button>
    </div>
  `).join('');
}

function renderPayments() {
  const container = document.getElementById('paymentCards');
  if (!container) return;
  container.innerHTML = payments.map(item => `
    <article class="list-card">
      <div><span class="mini-label">${item.team}</span><h3>${item.name}</h3><p>${item.note}</p></div>
      <div class="amount-block"><strong>${item.amount}</strong><span class="tag ${statusClass(item.status)}">${item.status}</span></div>
    </article>
  `).join('');
}

function renderSubstitutions() {
  const container = document.getElementById('subCards');
  if (!container) return;
  container.innerHTML = substitutions.map(item => `
    <article class="sub-card">
      <span class="tag ${statusClass(item.status)}">${item.status}</span>
      <h3>${item.session}</h3>
      <p>${item.from} → ${item.to}</p>
      <small>${item.detail}</small>
    </article>
  `).join('');
}

function renderDocuments() {
  const container = document.getElementById('docCards');
  if (!container) return;
  container.innerHTML = documents.map(item => `
    <article class="doc-card">
      <div class="doc-icon"></div>
      <span class="mini-label">${item.type}</span>
      <h3>${item.title}</h3>
      <p>${item.note}</p>
    </article>
  `).join('');
}

function renderNotifications() {
  const container = document.getElementById('notificationCards');
  if (!container) return;
  container.innerHTML = notifications.map(item => `
    <article class="notify-card">
      <span>${item.type}</span>
      <div><h3>${item.title}</h3><p>${item.desc}</p></div>
      <button class="tiny-btn">Preview</button>
    </article>
  `).join('');
}

function renderChart() {
  const container = document.getElementById('bars');
  if (!container) return;
  container.innerHTML = chartData.map((value, index) => `
    <div class="bar-wrap"><div class="bar" style="height:${value}%"><span>${value}%</span></div><small>${chartLabels[index]}</small></div>
  `).join('');
}

function showToast(message = 'Copied client wording.') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

function copyText(text) {
  navigator.clipboard?.writeText(text).then(() => showToast()).catch(() => showToast('Copy unavailable.'));
}

function activatePage(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const page = document.getElementById(pageId);
  if (page) page.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.page === pageId));
  const title = page?.dataset.title || 'Overview';
  document.getElementById('pageTitle').textContent = title;
  if (window.innerWidth < 900) document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

const pitch = `I built this as a sport-agnostic club management system. The sample data uses basketball, but the operational structure is the same for a volleyball club: players, coaches, teams, training sessions, attendance tracking, payment status, documents, notifications, and admin management all follow the same core workflow. The main goal is to replace scattered spreadsheets with one centralized system where club management and coaches can work from the same source of truth.`;

window.addEventListener('DOMContentLoaded', () => {
  renderMembers();
  renderSessions();
  renderTeams();
  renderSchedule();
  renderAttendance();
  renderPayments();
  renderSubstitutions();
  renderDocuments();
  renderNotifications();
  renderChart();

  document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', () => activatePage(item.dataset.page)));
  document.querySelectorAll('[data-jump]').forEach(button => button.addEventListener('click', () => activatePage(button.dataset.jump)));
  document.querySelectorAll('.role-btn').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.role-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    showToast(`${button.dataset.role} view selected.`);
  }));

  document.getElementById('copyPitch')?.addEventListener('click', () => copyText(pitch));
  document.getElementById('copyVolleyball')?.addEventListener('click', () => copyText(pitch));
  document.getElementById('menuBtn')?.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));

  const search = document.getElementById('memberSearch');
  search?.addEventListener('input', () => {
    const q = search.value.toLowerCase();
    renderMembers(members.filter(member => Object.values(member).join(' ').toLowerCase().includes(q)));
  });
});
