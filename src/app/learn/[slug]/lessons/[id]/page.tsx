import { notFound } from "next/navigation";
import Link from "next/link";
import { requireUser } from "@/lib/session";
import * as lms from "@/lib/services/lms";
import { withUserDb } from "@/lib/supabase/rls-db";
import { embedUrl } from "@/lib/lms-utils";
import { ActionForm } from "@/components/ActionForm";
import { Panel, ProgressBar } from "@/components/Account";
import { markLessonAction, noteAction } from "@/app/actions/lms";

export default async function LessonPlayer({ params }: { params: { slug: string; id: string } }) {
  const user = await requireUser(`/learn/${params.slug}/lessons/${params.id}`);
  if (!/^[0-9a-f-]{36}$/.test(params.id)) notFound();
  const state = await withUserDb(user.id, async (db) => {
    const open = await lms.openLesson(db, user, params.id);
    if (!open || open.slug !== params.slug) return null;
    const enrolled = await lms.isEnrolled(db, user.id, params.slug);
    if (enrolled) await lms.visitLesson(db, user.id, params.id);
    const outline = await lms.getOutline(db, params.slug, { publishedOnly: !open.teacher, userId: user.id });
    const flat = lms.flatLessons(outline), i = flat.findIndex((l) => l.id === params.id);
    return { open, enrolled, outline, prev: flat[i - 1], next: flat[i + 1], progress: await lms.progressFor(db, user.id, params.slug) };
  });
  if (!state) notFound();
  const { open, enrolled, outline, prev, next, progress: p } = state;
  const { lesson: l } = open, video = l.videoUrl ? embedUrl(l.videoUrl) : null;
  const done = enrolled && open.completed;
  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <aside className="order-2 lg:order-1">
        <Panel className="p-5"><Link href={`/learn/${params.slug}`} className="text-sm font-semibold text-evin-blue underline">← Course outline</Link><div className="my-3"><ProgressBar value={p.pct} /></div>
          {outline.map((c) => c.modules.map((m) => (<div key={m.id} className="mt-4"><div className="mb-1 text-xs font-semibold uppercase tracking-[.1em] text-evin-soft">{m.title}</div>
            <ul>{m.lessons.map((x) => <li key={x.id}><Link href={`/learn/${params.slug}/lessons/${x.id}`} aria-current={x.id === params.id ? "page" : undefined} className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[15px] ${x.id === params.id ? "bg-evin-tint2 font-semibold text-evin-blue" : "hover:bg-evin-tint"}`}><span aria-hidden className={x.done ? "text-evin-amber" : "text-evin-line"}>●</span>{x.title}</Link></li>)}</ul></div>)))}
        </Panel>
      </aside>
      <main className="order-1 grid gap-6 lg:order-2">
        <div><div className="text-sm font-semibold text-evin-soft">{open.course.title}</div><h1 className="font-display text-3xl font-extrabold text-evin-blue">{l.title}</h1>{open.teacher && !l.published && <p className="mt-2 inline-block rounded-lg bg-amber-100 px-3 py-1 text-sm text-amber-900">Draft preview: learners cannot see this lesson yet.</p>}</div>
        {video && <div className="aspect-video overflow-hidden rounded-2xl bg-black"><iframe src={video} title={l.title} className="h-full w-full" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen sandbox="allow-scripts allow-same-origin allow-presentation" referrerPolicy="strict-origin" /></div>}
        {l.body && <Panel><div className="whitespace-pre-wrap text-[17px] leading-[1.75] text-evin-ink">{l.body}</div></Panel>}
        {l.linkUrl && <Panel><a href={l.linkUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-evin-blue underline">Open the external resource ↗</a></Panel>}
        {open.resources.length > 0 && <Panel><h2 className="mb-3 font-display text-lg font-bold text-evin-blue">Downloads</h2><ul className="grid gap-2">{open.resources.map((r) => <li key={r.id}><a href={`/api/resources/${r.id}`} className="font-semibold text-evin-blue underline">{r.filename}</a> <span className="text-sm text-evin-soft">({Math.round(r.size / 1024)} KB)</span></li>)}</ul></Panel>}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-3">{prev && <Link href={`/learn/${params.slug}/lessons/${prev.id}`} className="rounded-lg border border-evin-blue px-4 py-2.5 font-semibold text-evin-blue">← Previous</Link>}{next && <Link href={`/learn/${params.slug}/lessons/${next.id}`} className="rounded-lg border border-evin-blue px-4 py-2.5 font-semibold text-evin-blue">Next →</Link>}</div>
          {enrolled && <form action={markLessonAction.bind(null, params.id, params.slug, !done)}><button className={`rounded-lg px-5 py-2.5 font-semibold ${done ? "border border-evin-blue text-evin-blue" : "bg-evin-blue text-white"}`}>{done ? "✓ Completed (undo)" : "Mark as complete"}</button></form>}
        </div>
        <Panel><h2 className="mb-3 font-display text-lg font-bold text-evin-blue">My notes</h2><p className="mb-3 text-sm text-evin-soft">Only you can see your notes.</p>
          <ActionForm action={noteAction.bind(null, params.id)} cta="Save notes" fields={[{ name: "body", label: "Notes", type: "textarea", rows: 5, defaultValue: open.note }]} /></Panel>
      </main>
    </div>
  );
}
