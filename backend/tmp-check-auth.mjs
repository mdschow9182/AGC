import { serviceSupabase } from './config/supabase.js';

const run = async () => {
  const { data, error } = await serviceSupabase.auth.admin.listUsers();

  if (error) {
    console.error(error.message);
    process.exit(1);
  }

  console.log(JSON.stringify(data.users.slice(-3).map((user) => ({
    id: user.id,
    email: user.email,
    confirmed: Boolean(user.email_confirmed_at),
  })), null, 2));
};

run();
