import { useEffect, useState, type FormEvent } from "react";
import * as s from "@/lib/supabase";
import { toast } from "sonner";
import { useContent } from "@/context/ContentContext";
import { ADDITIONAL_SERVICES, SERVICES, PROJECT_IMAGES, NIGERIAN_FAQ, TESTIMONIALS } from "@/lib/constants";

const ORIGINALS: Record<string, any[]> = {
  service: [...SERVICES.map(x => ({ title: x.title, summary: x.description, price: x.price, category: null as string | null })),
    ...ADDITIONAL_SERVICES.map(x => ({ title: x.name, summary: "", price: x.price, category: "Additional" }))],
  project: PROJECT_IMAGES.projects.map(x => ({ title: x.title, summary: x.description, image: x.image, url: x.link, tags: x.tags.join(",") })),
  faq: NIGERIAN_FAQ.map(x => ({ title: x.question, body: x.answer })),
  testimonial: TESTIMONIALS.map(x => ({ title: x.name, category: x.role, body: x.content, image: x.avatar })),
};
const slugify = (t: string) => t.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");

const box = "w-full rounded-lg border border-border bg-background p-2";
const btn = "rounded-lg bg-[#0b2a6f] px-4 py-2 text-white";
const run = async (f: () => Promise<unknown>, ok = "Saved") => { try { await f(); toast.success(ok); } catch (e: any) { toast.error(e.message); } };
const TYPES = { service: "Services", project: "Portfolio", faq: "FAQ", testimonial: "Testimonials", post: "Blog", page: "Pages" } as const;
const SECTIONS: Record<string, string[]> = { headings: ["servicesHeading", "servicesHeadingAccent", "servicesIntro", "skillsHeading", "skillsHeadingAccent", "skillsIntro"], home: ["heroTitle", "heroSubtitle", "heroDescription", "founderName", "founderRole", "locationBadge", "portrait"], about: ["aboutTitle", "aboutHighlight", "aboutText", "aboutQuote"], skills: ["skillsFrontend", "skillsBackend", "skillsMobile", "skillsTools"] };
const FIELDS = ["title", "slug", "summary", "body", "image", "price", "url", "category", "tags", "publish_at", "seo_title", "seo_description"];
const SETTINGS = ["businessName", "logo", "email", "phone", "whatsapp", "location", "facebook", "instagram", "twitter", "linkedin", "github", "siteDescription"];

export default function Admin() {
  const [state, setState] = useState<"load" | "out" | "in" | "reset">("load");
  const check = () => s.isAdmin().then(a => setState(a ? "in" : "out")).catch(() => setState("out"));
  useEffect(() => {
    const h = new URLSearchParams(location.hash.slice(1));
    if (h.get("type") === "recovery") { s.saveSession(Object.fromEntries(h)); history.replaceState(null, "", "/admin/login"); setState("reset"); }
    else check();
  }, []);
  if (state === "load") return <p className="p-24">Loading…</p>;
  if (state === "in") return <Dashboard out={() => run(async () => { await s.logout(); setState("out"); }, "Signed out")} />;
  return <Login reset={state === "reset"} done={check} />;
}

function Login({ reset, done }: { reset: boolean; done: () => void }) {
  const [email, setEmail] = useState(""), [pw, setPw] = useState("");
  const submit = (e: FormEvent) => { e.preventDefault(); run(async () => { reset ? await s.setPassword(pw) : await s.login(email, pw); done(); }, "Welcome"); };
  return <form onSubmit={submit} className="mx-auto max-w-sm space-y-3 px-4 py-32">
    <h1 className="text-2xl font-bold">{reset ? "Set new password" : "7venPoint Admin"}</h1>
    {!reset && <input className={box} type="email" required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />}
    <input className={box} type="password" required minLength={8} placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} />
    <button className={btn}>{reset ? "Update" : "Sign in"}</button>
    {!reset && <button type="button" className="ml-4 underline" onClick={() => run(() => s.recover(email), "Reset email sent")}>Forgot password?</button>}
  </form>;
}

function Dashboard({ out }: { out: () => void }) {
  const [tab, setTab] = useState("overview");
  const { content } = useContent();
  const [items, setItems] = useState<any[]>([]), [enq, setEnq] = useState<any[]>([]), [files, setFiles] = useState<any[]>([]);
  const [cfg, setCfg] = useState<any>({}), [edit, setEdit] = useState<any>(null);
  const load = () => Promise.all([
    s.db("cms_items?order=created_at.desc").then(setItems), s.db("cms_enquiries?order=created_at.desc").then(setEnq),
    s.db("cms_settings?id=eq.1").then((r: any) => setCfg(r[0]?.data || {})), s.listFiles().then(setFiles),
  ]).catch(e => toast.error(e.message));
  useEffect(() => { load(); }, []);
  const act = (f: () => Promise<unknown>) => run(async () => { await f(); await load(); });
  const patch = (q: string, method: string, body?: unknown) => s.db(q, { method, body: body ? JSON.stringify(body) : undefined });
  const original = (): Record<string, string> => {
    const { contact: c, settings: g, hero: h, about: a, skills: k } = content;
    return { businessName: g.businessName, logo: g.logo || "", siteDescription: g.siteDescription, email: c.email, phone: c.phone, whatsapp: c.whatsapp, location: c.location,
      facebook: c.facebook, instagram: c.instagram, twitter: c.twitter, linkedin: c.linkedin, github: c.github,
      founderName: g.founderName || h.title, founderRole: g.founderRole || "Lead Developer", locationBadge: g.locationBadge || "Based in Lagos", portrait: content.projects.portrait,
      heroTitle: h.title, heroSubtitle: h.subtitle, heroDescription: h.description,
      aboutTitle: a.title, aboutHighlight: a.highlight, aboutText: a.description.join("\n\n"), aboutQuote: a.quote,
      skillsFrontend: k.frontend.join(", "), skillsBackend: k.backend.join(", "), skillsMobile: k.mobile.join(", "), skillsTools: k.tools.join(", ") };
  };
  const importSettings = () => act(() => patch("cms_settings?id=eq.1", "PATCH", { data: { ...original(), ...Object.fromEntries(Object.entries(cfg).filter(([, v]) => v)) } }));
  const save = (e: FormEvent) => {
    e.preventDefault();
    const { id, created_at, ...row } = edit;
    row.slug = (row.slug || row.title).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-");
    row.publish_at = row.publish_at ? new Date(row.publish_at).toISOString() : null;
    act(async () => { await patch(id ? `cms_items?id=eq.${id}` : "cms_items", id ? "PATCH" : "POST", row); setEdit(null); });
  };
  return <div className="mx-auto max-w-5xl space-y-4 px-4 pb-16 pt-28">
    <nav className="flex flex-wrap gap-2">{["overview", "home", "headings", "about", "skills", ...Object.keys(TYPES), "enquiries", "media", "settings"].map(t =>
      <button key={t} onClick={() => { setTab(t); setEdit(null); }} className={t === tab ? btn : "rounded-lg border border-border px-4 py-2"}>{TYPES[t as keyof typeof TYPES] || t}</button>)}
      <button onClick={out}>Log out</button></nav>
    {tab === "overview" && <><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[
      ["Published posts", items.filter(i => i.type === "post" && i.published).length], ["Services", items.filter(i => i.type === "service").length],
      ["Projects", items.filter(i => i.type === "project").length], ["Enquiries", enq.length]].map(([k, v]) =>
      <div key={k} className="rounded-xl border-l-4 border-lime-400 bg-muted p-4"><b className="text-3xl">{v}</b><p>{k}</p></div>)}</div>
      <h2 className="font-bold">Recent enquiries</h2>{enq.slice(0, 5).map(q => <p key={q.id}>{q.name}: {q.subject}</p>)}</>}
    {tab in TYPES && (edit ? <form onSubmit={save} className="space-y-2">
      {FIELDS.filter(f => tab === "faq" ? ["title", "body"].includes(f) : tab === "testimonial" ? ["title", "category", "body", "image"].includes(f) : true).map(f => <label key={f} className="block text-sm">{(tab === "faq" ? { title: "question", body: "answer" } : tab === "testimonial" ? { title: "name", category: "role", body: "quote" } : {} as any)[f] || f.replace("_", " ")}
        {f === "body" ? <textarea rows={12} className={box} value={edit[f] || ""} onChange={e => setEdit({ ...edit, [f]: e.target.value })} />
          : <input className={box} required={f === "title"} type={f === "publish_at" ? "datetime-local" : "text"} list={f === "image" ? "media" : undefined} value={edit[f] || ""} onChange={e => setEdit({ ...edit, [f]: e.target.value })} />}</label>)}
      {tab !== "faq" && <label className="block text-sm">Upload image <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) act(async () => { const r = await s.upload(f); setEdit((x: any) => ({ ...x, image: s.fileUrl(r.Key.replace("portfolio/", "")) })); }); }} /></label>}
      <datalist id="media">{files.map(f => <option key={f.name} value={s.fileUrl(f.name)}>{f.name}</option>)}</datalist>
      {["published", "featured"].map(f => <label key={f} className="mr-4"><input type="checkbox" checked={!!edit[f]} onChange={e => setEdit({ ...edit, [f]: e.target.checked })} /> {f}</label>)}
      <div><button className={btn}>Save</button> <button type="button" onClick={() => setEdit(null)}>Cancel</button></div>
    </form> : <><button className={btn} onClick={() => setEdit({ type: tab, title: "", published: false, featured: false })}>Add new</button>
      {ORIGINALS[tab] && <button className="ml-3 underline" onClick={() => act(() => s.db("cms_items?on_conflict=type,slug", { method: "POST", headers: { Prefer: "resolution=ignore-duplicates" }, body: JSON.stringify(ORIGINALS[tab].map(o => ({ ...o, type: tab, slug: slugify((o.category === "Additional" ? "extra " : "") + o.title), published: true }))) }))}>Import original content</button>}
      {items.filter(i => i.type === tab).map(i => <div key={i.id} className="flex justify-between gap-2 border-b border-border py-2"><span>{i.title}{i.category === "Additional" ? " [Additional]" : ""} {i.published ? "" : "(draft)"}</span>
        <span className="flex gap-3"><button onClick={() => { const d = i.publish_at && new Date(i.publish_at); setEdit({ ...i, publish_at: d ? new Date(+d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16) : "" }); }}>Edit</button>
          <button onClick={() => confirm("Delete?") && act(() => patch(`cms_items?id=eq.${i.id}`, "DELETE"))}>Delete</button></span></div>)}</>)}
    {tab === "enquiries" && enq.map(q => <div key={q.id} className="space-y-1 rounded-xl border border-border p-3">
      <b>{q.name}</b> · <a className="underline" href={`mailto:${q.email}?subject=Re: ${encodeURIComponent(q.subject || "")}`}>{q.email}</a>
      <p><a className={btn + " inline-block"} href={`mailto:${q.email}?subject=${encodeURIComponent("Re: " + (q.subject || "Your enquiry"))}&body=${encodeURIComponent("Hello " + q.name + ",\n\n")}`}>Reply by email</a> <button type="button" className="ml-3 underline" onClick={() => run(() => navigator.clipboard.writeText(q.email), "Email copied")}>Copy email</button></p>
      <p className="text-sm">{new Date(q.created_at).toLocaleString()} · {q.subject}</p><p className="whitespace-pre-wrap">{q.message}</p>
      <select className="bg-background" value={q.status} onChange={e => act(() => patch(`cms_enquiries?id=eq.${q.id}`, "PATCH", { status: e.target.value }))}>{["new", "read", "pending", "resolved"].map(o => <option key={o}>{o}</option>)}</select>
      <button className="ml-4" onClick={() => confirm("Delete?") && act(() => patch(`cms_enquiries?id=eq.${q.id}`, "DELETE"))}>Delete</button></div>)}
    {tab === "media" && <><input type="file" accept="image/png,image/jpeg,image/webp,application/pdf" onChange={e => { const f = e.target.files?.[0]; if (f) act(() => s.upload(f)); }} />
      {files.map(f => <div key={f.name} className="flex justify-between gap-2"><a className="truncate underline" href={s.fileUrl(f.name)} target="_blank">{f.name}</a>
        <button onClick={() => { const used = items.some(i => `${i.image} ${i.body}`.includes(f.name)) || JSON.stringify(cfg).includes(f.name); used ? toast.error("File is in use") : confirm("Delete?") && act(() => s.removeFile(f.name)); }}>Delete</button></div>)}</>}
    {(tab === "settings" || tab in SECTIONS) && <form className="space-y-2" onSubmit={e => { e.preventDefault(); act(() => patch("cms_settings?id=eq.1", "PATCH", { data: cfg })); }}>
      <button type="button" className="underline" onClick={importSettings}>Import original content</button>
      {tab === "home" && <label className="block">Upload founder photo <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if (f) run(async () => { const r = await s.upload(f); setCfg((x: any) => ({ ...x, portrait: s.fileUrl(r.Key.replace("portfolio/", "")) })); }, "Uploaded. Now tap Save"); }} /></label>}
      {(SECTIONS[tab] || SETTINGS).map(k => <label key={k} className="block text-sm">{k}<textarea rows={k === "aboutText" ? 8 : k.endsWith("Intro") ? 4 : 1} className={box} value={cfg[k] || ""} onChange={e => setCfg({ ...cfg, [k]: e.target.value })} /></label>)}
      <button className={btn}>Save</button></form>}
  </div>;
}
