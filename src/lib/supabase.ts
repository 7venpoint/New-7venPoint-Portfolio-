const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const configured = !!(URL_ && KEY);
type Session = { access_token: string; refresh_token: string; expires_at: number };
const SK = "sb_session";
export const session = (): Session | null => JSON.parse(localStorage.getItem(SK) || "null");
export const saveSession = (s: any) => s ? localStorage.setItem(SK, JSON.stringify({ ...s, expires_at: Date.now() / 1000 + Number(s.expires_in) })) : localStorage.removeItem(SK);
async function call(path: string, init: RequestInit = {}, token?: string) {
  if (!configured) throw new Error("Supabase is not configured");
  const r = await fetch(URL_ + path, { ...init, headers: { apikey: KEY!, Authorization: `Bearer ${token || KEY}`, ...(typeof init.body === "string" ? { "Content-Type": "application/json" } : {}), ...init.headers } });
  const t = await r.text(); const d = t ? JSON.parse(t) : null;
  if (!r.ok) throw new Error(d?.message || d?.msg || d?.error_description || "Request failed");
  return d;
}
const post = (body: unknown) => ({ method: "POST", body: JSON.stringify(body) });
async function token() {
  let s = session(); if (!s) return undefined;
  if (s.expires_at < Date.now() / 1000 + 60) {
    try { saveSession(await call("/auth/v1/token?grant_type=refresh_token", post({ refresh_token: s.refresh_token }))); } catch { saveSession(null); }
    s = session();
  }
  return s?.access_token;
}
export const db = async (q: string, init: RequestInit = {}) => call("/rest/v1/" + q, init, await token());
export const publicInsert = (table: string, row: unknown) => call("/rest/v1/" + table, post(row));
export const login = async (email: string, password: string) => saveSession(await call("/auth/v1/token?grant_type=password", post({ email, password })));
export const logout = async () => { try { await call("/auth/v1/logout", { method: "POST" }, await token()); } finally { saveSession(null); } };
export const recover = (email: string) => call("/auth/v1/recover?redirect_to=" + encodeURIComponent(location.origin + "/admin/login"), post({ email }));
export const setPassword = async (password: string) => call("/auth/v1/user", { method: "PUT", body: JSON.stringify({ password }) }, await token());
export const isAdmin = async () => !!(await token()) && (await db("rpc/cms_is_admin", post({}))) === true;
export const fileUrl = (n: string) => `${URL_}/storage/v1/object/public/portfolio/${n}`;
export const listFiles = async () => call("/storage/v1/object/list/portfolio", post({ prefix: "", limit: 500 }), await token());
async function shrink(f: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return f;
  try {
    const bmp = await createImageBitmap(f), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = bmp.width * k; c.height = bmp.height * k;
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    const b = await new Promise<Blob | null>(r => c.toBlob(r, "image/webp", 0.8));
    return b && b.type === "image/webp" && b.size < f.size ? new File([b], f.name.replace(/\.\w+$/, ".webp"), { type: b.type }) : f;
  } catch { return f; }
}
export const upload = async (file: File) => { const f = await shrink(file); return call(`/storage/v1/object/portfolio/${Date.now()}-${f.name.replace(/[^\w.-]/g, "_")}`, { method: "POST", body: f, headers: { "Content-Type": f.type } }, await token()); };
export const removeFile = async (n: string) => call(`/storage/v1/object/portfolio/${n}`, { method: "DELETE" }, await token());
