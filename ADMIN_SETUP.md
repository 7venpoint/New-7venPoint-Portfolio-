# Admin setup
1. Create a Supabase project. In SQL Editor run the file in supabase/migrations (already applied to the 7venpoint project).
2. Authentication: turn off public sign-ups; add your user. Then run:
   `insert into cms_admins select id from auth.users where email='YOU@EXAMPLE.COM';`
3. Authentication > URL configuration: add https://7venpoint.netlify.app/admin/login as a redirect URL.
4. Netlify environment variables: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY (never the service_role key). Redeploy.
5. Open /admin/login (the dashboard is shown at /admin/dashboard too).

Notes: security is enforced by database row-level rules. Built-in services/projects show until you publish your own. Pages live at /p/slug, the blog at /blog. Back up via Supabase (check what your plan includes).
