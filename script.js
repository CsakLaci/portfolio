const SUPABASE_URL = 'https://rqamdotuygciiylkvoyi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_gHIPGpabw6GfOeXbs7cKxQ_tqsQxtcx';

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById('contact-form');
const statusMsg = document.getElementById('form-status');
const submitBtn = document.getElementById('submit-btn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  submitBtn.disabled = true;
  submitBtn.textContent = 'Küldés folyamatban...';
  statusMsg.textContent = '';

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const { error } = await supabaseClient
    .from('messages')
    .insert([{ name, email, message }]);

  if (error) {
    console.error('Supabase hiba:', error);
    statusMsg.style.color = '#f87171';
    statusMsg.textContent = 'Hiba történt az üzenet küldésekor. Kérlek, próbáld újra később!';
  } else {
    statusMsg.style.color = '#4ade80';
    statusMsg.textContent = 'Köszönöm! Az üzeneted sikeresen elmentve az adatbázisba.';
    form.reset();
  }

  submitBtn.disabled = false;
  submitBtn.textContent = 'Üzenet küldése';
});
