import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const anon = process.env.SUPABASE_ANON_KEY;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !anon || !service) {
  console.error('Missing SUPABASE_URL, SUPABASE_ANON_KEY, or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const admin = createClient(url, service, { auth: { persistSession: false, autoRefreshToken: false } });
const stamp = Date.now();
const password = 'PreviewTest-' + stamp;
const userA = { email: `rls.a.${stamp}@ascendantcareer.com`, password };
const userB = { email: `rls.b.${stamp}@ascendantcareer.com`, password };

async function ensureUser(user) {
  const created = await admin.auth.admin.createUser({
    email: user.email,
    password: user.password,
    email_confirm: true,
    user_metadata: { full_name: 'RLS Tester' },
  });
  if (created.error) throw created.error;
  return created.data.user.id;
}

async function clientFor(user) {
  const client = createClient(url, anon, { auth: { persistSession: false, autoRefreshToken: false } });
  const signed = await client.auth.signInWithPassword({ email: user.email, password: user.password });
  if (signed.error) throw signed.error;
  return client;
}

const idA = await ensureUser(userA);
const idB = await ensureUser(userB);
const clientA = await clientFor(userA);
const clientB = await clientFor(userB);

const inserted = await clientA.from('resumes').insert({
  user_id: idA,
  title: 'RLS isolation resume',
  template_id: 'professional',
  data: { summary: 'Owned by user A' },
}).select('id, title, user_id').single();
if (inserted.error) throw inserted.error;

const own = await clientA.from('resumes').select('id, title').eq('id', inserted.data.id).maybeSingle();
if (own.error || !own.data) throw new Error('User A could not read their own resume');

const other = await clientB.from('resumes').select('id, title').eq('id', inserted.data.id);
if (other.error) throw other.error;
if ((other.data ?? []).length !== 0) throw new Error('User B could read user A resume');

const hijack = await clientB.from('resumes').update({ title: 'Hijacked' }).eq('id', inserted.data.id).select('id');
if ((hijack.data ?? []).length !== 0) throw new Error('User B could update user A resume');

const listedB = await clientB.from('resumes').select('id');
if ((listedB.data ?? []).some(row => row.id === inserted.data.id)) {
  throw new Error('User B list included user A resume');
}

await clientA.auth.signOut();
const afterLogout = await clientA.from('resumes').select('id').eq('id', inserted.data.id);
if ((afterLogout.data ?? []).length !== 0) throw new Error('Logged-out client could still read the resume');

await admin.from('resumes').delete().eq('id', inserted.data.id);
await admin.auth.admin.deleteUser(idA);
await admin.auth.admin.deleteUser(idB);

console.log(JSON.stringify({
  registered: true,
  login: true,
  saved: true,
  retrieved: true,
  isolated: true,
  logoutBlocked: true,
}));
