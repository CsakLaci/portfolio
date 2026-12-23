// IDE MÁSOLD BE UGYANAZOKAT A SUPABASE ADATOKAT, MINT A script.js-BE:
const SUPABASE_URL = 'https://rqamdotuygciiylkvoyi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_gHIPGpabw6GfOeXbs7cKxQ_tqsQxtcx';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const loginSection = document.getElementById('login-section');
const dashboardSection = document.getElementById('dashboard-section');
const logoutBtn = document.getElementById('logout-btn');
const loginForm = document.getElementById('login-form');
const loginStatus = document.getElementById('login-status');
const messagesList = document.getElementById('messages-list');
const msgCount = document.getElementById('msg-count');

// Oldal betöltésekor ellenőrizzük, van-e aktív munkamenet (session)
async function checkSession() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) {
    showDashboard();
  } else {
    showLogin();
  }
}

function showLogin() {
  loginSection.style.display = 'block';
  dashboardSection.style.display = 'none';
  logoutBtn.style.display = 'none';
}

function showDashboard() {
  loginSection.style.display = 'none';
  dashboardSection.style.display = 'block';
  logoutBtn.style.display = 'inline-block';
  loadMessages();
}

// Bejelentkezés kezelése
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginStatus.textContent = 'Belépés...';
  loginStatus.style.color = '#94a3b8';

  const email = document.getElementById('admin-email').value.trim();
  const password = document.getElementById('admin-password').value;

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });

  if (error) {
    loginStatus.style.color = '#f87171';
    loginStatus.textContent = 'Hibás e-mail cím vagy jelszó!';
  } else {
    loginStatus.textContent = '';
    loginForm.reset();
    showDashboard();
  }
});

// Kijelentkezés
logoutBtn.addEventListener('click', async () => {
  await supabaseClient.auth.signOut();
  showLogin();
});

// Üzenetek lekérése a PostgreSQL adatbázisból
async function loadMessages() {
  messagesList.innerHTML = '<p>Üzenetek betöltése...</p>';

  const { data, error } = await supabaseClient
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    messagesList.innerHTML = '<p style="color: #f87171;">Hiba az üzenetek lekérésekor!</p>';
    return;
  }

  msgCount.textContent = data.length;

  if (data.length === 0) {
    messagesList.innerHTML = '<p>Még nem érkezett üzenet.</p>';
    return;
  }

  messagesList.innerHTML = '';
  data.forEach(msg => {
    const date = new Date(msg.created_at).toLocaleString('hu-HU');
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
        <div>
          <h3 style="margin-bottom: 2px;">${escapeHTML(msg.name)}</h3>
          <p style="color: var(--accent); font-size: 0.9rem; margin-bottom: 8px;">${escapeHTML(msg.email)} &bull; <span style="color: var(--text-muted);">${date}</span></p>
        </div>
        <button onclick="deleteMessage(${msg.id})" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.85rem; border-color: #f87171; color: #f87171;">Törlés</button>
      </div>
      <p style="white-space: pre-wrap; margin-bottom: 0;">${escapeHTML(msg.message)}</p>
    `;
    messagesList.appendChild(card);
  });
}

// Üzenet törlése
async function deleteMessage(id) {
  if (!confirm('Biztosan törlöd ezt az üzenetet?')) return;

  const { error } = await supabaseClient
    .from('messages')
    .delete()
    .eq('id', id);

  if (!error) {
    loadMessages();
  } else {
    alert('Hiba a törlés során!');
  }
}

// XSS védelem (hogy a beírt HTML kód ne fusson le az oldalon)
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, tag => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[tag]));
}

document.getElementById('refresh-btn').addEventListener('click', loadMessages);

// Indítás
checkSession();
