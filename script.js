const speakers = [
  {
    id: 1,
    name: 'Ava Morgan',
    title: 'Head of Applied AI',
    company: 'NeuralStack',
    topic: 'AI',
    popularity: 5,
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    bio: 'Ava leads multimodal systems that power enterprise copilots and edge inference products.',
    fullBio:
      'Ava has spent 12 years shipping AI products across healthcare, fintech, and education. She is currently focused on safe autonomous workflows and model optimization.',
    session: 'Day 1 • 10:00',
    related: ['AgentOps at Scale', 'Human-in-the-loop ML'],
    social: { linkedin: '#', twitter: '#' }
  },
  {
    id: 2,
    name: 'Liam Park',
    title: 'Principal Frontend Engineer',
    company: 'Vercraft',
    topic: 'Web',
    popularity: 4,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
    bio: 'Liam builds hyper-performant design systems for global SaaS platforms.',
    fullBio: 'Creator of several open-source animation libraries and an advocate for UX performance budgets.',
    session: 'Day 1 • 13:30',
    related: ['Composable Design Systems', 'Micro-interactions that Convert'],
    social: { linkedin: '#', twitter: '#' }
  },
  {
    id: 3,
    name: 'Nora Silva',
    title: 'Design Director',
    company: 'PixelFlow',
    topic: 'Design',
    popularity: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80',
    bio: 'Nora merges brand strategy with product interaction systems.',
    fullBio: 'Nora has led design teams across three unicorn startups, focusing on accessibility and behavior-driven interfaces.',
    session: 'Day 2 • 11:10',
    related: ['Designing Trust', 'Motion for Meaning'],
    social: { linkedin: '#', twitter: '#' }
  },
  {
    id: 4,
    name: 'Ethan Rhee',
    title: 'CTO',
    company: 'CloudLine',
    topic: 'AI',
    popularity: 3,
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
    bio: 'Ethan helps distributed teams deliver resilient AI infrastructure.',
    fullBio: 'Ethan specializes in scalable inference, observability, and high-availability platform architecture.',
    session: 'Day 2 • 14:00',
    related: ['Kubernetes for LLMs', 'Serverless AI Economics'],
    social: { linkedin: '#', twitter: '#' }
  }
];

const scheduleData = [
  { day: 'Day 1', time: '09:00', title: 'Opening Keynote', speaker: 'Ava Morgan', track: 'AI', room: 'Main Hall', desc: 'Conference kickoff and future tech trends.' },
  { day: 'Day 1', time: '11:30', title: 'Interactive Web Futures', speaker: 'Liam Park', track: 'Web', room: 'Room B', desc: 'Building engaging, adaptive frontends.' },
  { day: 'Day 1', time: '15:00', title: 'Designing with Motion', speaker: 'Nora Silva', track: 'Design', room: 'Studio 4', desc: 'How motion drives comprehension and delight.' },
  { day: 'Day 2', time: '10:10', title: 'AI Agent Reliability', speaker: 'Ethan Rhee', track: 'AI', room: 'Main Hall', desc: 'Operational playbook for agentic systems.' },
  { day: 'Day 2', time: '13:20', title: 'Performance-led UX', speaker: 'Liam Park', track: 'Web', room: 'Room C', desc: 'Practical optimizations for conversion-heavy pages.' },
  { day: 'Day 2', time: '16:00', title: 'Design Systems Roundtable', speaker: 'Nora Silva', track: 'Design', room: 'Studio 2', desc: 'Cross-team design governance at scale.' }
];

const tickets = [
  { tier: 'Basic', regular: 199, early: 139, features: ['Access to talks', 'Expo floor', 'Digital swag'], left: 68, badge: 'Available' },
  { tier: 'Pro', regular: 399, early: 299, features: ['Everything in Basic', 'Workshops', 'Session replays'], left: 42, badge: 'Popular', recommended: true },
  { tier: 'VIP', regular: 799, early: 649, features: ['Everything in Pro', 'VIP lounge', 'Speaker dinner'], left: 17, badge: 'Limited' },
  { tier: 'Early Bird', regular: 249, early: 159, features: ['Fast-track check-in', 'Reserved seating', 'VIP networking'], left: 23, badge: 'Ending Soon' }
];

const speakerGrid = document.getElementById('speakerGrid');
const speakerFilters = document.getElementById('speakerFilters');
const modal = document.getElementById('speakerModal');
const modalContent = document.getElementById('modalContent');
let speakerFilter = 'All';

const speakerTopics = ['All', 'AI', 'Web', 'Design', 'Popular'];
speakerTopics.forEach((topic) => {
  const btn = document.createElement('button');
  btn.textContent = topic;
  btn.classList.toggle('active', topic === speakerFilter);
  btn.onclick = () => {
    speakerFilter = topic;
    [...speakerFilters.children].forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    renderSpeakers();
  };
  speakerFilters.append(btn);
});

function renderSpeakers() {
  speakerGrid.innerHTML = '';
  speakers
    .filter((s) => {
      if (speakerFilter === 'All') return true;
      if (speakerFilter === 'Popular') return s.popularity >= 4;
      return s.topic === speakerFilter;
    })
    .forEach((s) => {
      const card = document.createElement('article');
      card.className = 'speaker-card';
      card.innerHTML = `
      <img src="${s.image}" alt="${s.name}" loading="lazy" />
      <div class="speaker-body">
        <h3>${s.name}</h3>
        <p>${s.title}</p>
        <p class="company">${s.company}</p>
      </div>
      <div class="hover-panel">
        <strong>${s.topic} • ${'★'.repeat(s.popularity)}</strong>
        <p>${s.bio}</p>
        <small>Topic: ${s.related[0]}</small>
        <div class="socials">
          <a href="${s.social.linkedin}">LinkedIn</a>
          <a href="${s.social.twitter}">Twitter</a>
        </div>
      </div>
      `;
      card.onclick = () => openSpeakerModal(s);
      speakerGrid.append(card);
    });
}

function openSpeakerModal(s) {
  modalContent.innerHTML = `
    <h3>${s.name}</h3>
    <p><strong>${s.title}</strong> • ${s.company}</p>
    <p>${s.fullBio}</p>
    <p><strong>Session:</strong> ${s.session}</p>
    <p><strong>Related talks:</strong> ${s.related.join(', ')}</p>
    <p><strong>Popularity:</strong> ${'★'.repeat(s.popularity)}</p>
    <button onclick="document.getElementById('speakerModal').close()">Close</button>
  `;
  modal.showModal();
}

modal.addEventListener('click', (e) => {
  const box = modalContent.getBoundingClientRect();
  const inCard = e.clientX >= box.left && e.clientX <= box.right && e.clientY >= box.top && e.clientY <= box.bottom;
  if (!inCard) modal.close();
});

const tabs = document.getElementById('scheduleTabs');
const trackFilters = document.getElementById('trackFilters');
const timeline = document.getElementById('timeline');
let selectedDay = 'Day 1';
let selectedTrack = 'All';

['Day 1', 'Day 2'].forEach((day) => {
  const btn = document.createElement('button');
  btn.textContent = day;
  btn.classList.toggle('active', day === selectedDay);
  btn.onclick = () => {
    selectedDay = day;
    [...tabs.children].forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    renderTimeline();
  };
  tabs.append(btn);
});

['All', 'AI', 'Web', 'Design'].forEach((track) => {
  const btn = document.createElement('button');
  btn.textContent = track;
  btn.classList.toggle('active', track === selectedTrack);
  btn.onclick = () => {
    selectedTrack = track;
    [...trackFilters.children].forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    renderTimeline();
  };
  trackFilters.append(btn);
});

function renderTimeline() {
  timeline.innerHTML = '';
  const now = new Date();
  scheduleData
    .filter((s) => s.day === selectedDay && (selectedTrack === 'All' || s.track === selectedTrack))
    .forEach((s) => {
      const item = document.createElement('article');
      const current = selectedDay === 'Day 1' && now.getHours() >= Number(s.time.slice(0, 2)) && now.getHours() < Number(s.time.slice(0, 2)) + 1;
      item.className = `timeline-item ${current ? 'current' : ''}`;
      item.innerHTML = `
        <div class="tl-head">
          <strong>${s.time} — ${s.title}</strong>
          <span class="track ${s.track.toLowerCase()}">${s.track}</span>
        </div>
        <p>${s.speaker}</p>
        <button>Details + Add to My Schedule</button>
        <div class="expand">
          <p>${s.desc}</p>
          <p><strong>Room:</strong> ${s.room}</p>
        </div>
      `;
      item.querySelector('button').onclick = () => item.classList.toggle('open');
      timeline.append(item);
    });
}

const ticketGrid = document.getElementById('ticketGrid');
const priceToggle = document.getElementById('priceToggle');

function renderTickets() {
  ticketGrid.innerHTML = '';
  tickets.forEach((ticket) => {
    const price = priceToggle.checked ? ticket.early : ticket.regular;
    const card = document.createElement('article');
    card.className = `ticket-card ${ticket.recommended ? 'recommended' : ''}`;
    card.innerHTML = `
      <span class="badge">${ticket.badge}</span>
      <h3>${ticket.tier}</h3>
      <p class="price">$${price}</p>
      <ul class="feature-list">
        ${ticket.features.map((f) => `<li title="${f} included">${f}</li>`).join('')}
      </ul>
      <p>${ticket.left}% tickets remaining</p>
      <div class="progress"><span style="width:${ticket.left}%;"></span></div>
      <button>Purchase</button>
    `;
    ticketGrid.append(card);
  });
}
priceToggle.addEventListener('change', renderTickets);

const eventDate = new Date('2027-10-12T09:00:00');
const countdown = document.getElementById('countdown');
setInterval(() => {
  const diff = eventDate - Date.now();
  const d = Math.max(0, Math.floor(diff / 86400000));
  const h = Math.max(0, Math.floor((diff % 86400000) / 3600000));
  const m = Math.max(0, Math.floor((diff % 3600000) / 60000));
  countdown.textContent = `${d}d ${h}h ${m}m until kickoff`;
}, 1000);

let attendeeCount = 1248;
const attendeeNode = document.getElementById('attendeeCount');
const statLive = document.getElementById('statLive');
setInterval(() => {
  attendeeCount += Math.random() > 0.5 ? 1 : 0;
  const text = attendeeCount.toLocaleString();
  attendeeNode.textContent = `${text} attendees registered`;
  statLive.textContent = text;
}, 2200);

const avatars = document.getElementById('avatarStream');
const avatarPool = [
  'https://i.pravatar.cc/40?img=3',
  'https://i.pravatar.cc/40?img=5',
  'https://i.pravatar.cc/40?img=9',
  'https://i.pravatar.cc/40?img=12',
  'https://i.pravatar.cc/40?img=24',
  'https://i.pravatar.cc/40?img=31'
];
setInterval(() => {
  const img = document.createElement('img');
  img.src = avatarPool[Math.floor(Math.random() * avatarPool.length)] + `&t=${Date.now()}`;
  img.alt = 'New attendee';
  avatars.prepend(img);
  while (avatars.children.length > 7) avatars.removeChild(avatars.lastChild);
}, 1600);

const themeToggle = document.getElementById('themeToggle');
themeToggle.onclick = () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === 'dark' ? 'light' : 'dark';
};

window.addEventListener('scroll', () => {
  document.querySelectorAll('.parallax').forEach((el) => {
    const speed = Number(el.dataset.speed || 0.1);
    el.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});

renderSpeakers();
renderTimeline();
renderTickets();
