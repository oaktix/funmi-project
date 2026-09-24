import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function verifyAdminSession() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  // If credentials are empty during development preview, allow local admin testing
  if (!supabaseUrl || !supabaseAnonKey) {
    return { user: { email: 'admin@funmi60.com' } };
  }

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Can happen in Server Components
        }
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  // Check designated admin email if configured
  const designatedAdminEmail = process.env.ADMIN_EMAIL;
  if (designatedAdminEmail && user.email?.toLowerCase() !== designatedAdminEmail.toLowerCase()) {
    redirect('/admin/login?error=unauthorized');
  }

  return { user };
}
