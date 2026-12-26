import { optimized } from "@/lib/img";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { db } from "@/lib/supabase";

export default function Posts({ type }: { type: "post" | "page" }) {
  const { slug } = useParams();
  const [rows, setRows] = useState<any[] | null>(null);
  useEffect(() => {
    setRows(null);
    db(`cms_items?type=eq.${type}&published=is.true&or=(publish_at.is.null,publish_at.lte.${new Date().toISOString()})&order=created_at.desc${slug ? `&slug=eq.${encodeURIComponent(slug)}` : ""}`).then(setRows).catch(() => setRows([]));
  }, [type, slug]);
  useEffect(() => { if (slug && rows?.[0]) document.title = rows[0].seo_title || rows[0].title; }, [rows, slug]);
  return <div className="mx-auto max-w-3xl space-y-6 px-4 py-28">
    {!rows ? "Loading…" : !rows.length ? "Nothing here yet." : rows.map(r => <article key={r.id} className="space-y-3">
      {r.image && <img src={optimized(r.image, 1200)} loading="lazy" decoding="async" alt="" className="rounded-xl" />}
      <h1 className="text-3xl font-bold">{slug ? r.title : <Link to={`/blog/${r.slug}`}>{r.title}</Link>}</h1>
      <div className="whitespace-pre-wrap">{slug ? r.body : r.summary}</div></article>)}
  </div>;
}
