import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DraftNote, PageHead } from "@/components/site";
import { healthTopics } from "@/content/site/health";

export const dynamicParams = false;
export const generateStaticParams = () => healthTopics.map(({ slug }) => ({ slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return healthTopics.find((t) => t.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = await find(params);
  return { title: topic?.title, description: topic?.lead };
}

const listLink = "inline-flex min-h-11 items-center underline decoration-line decoration-2 underline-offset-4 hover:decoration-red";

export default async function Topic({ params }: Props) {
  const topic = await find(params);
  if (!topic) notFound();
  return (
    <>
      <PageHead title={topic.title} intro={topic.lead} stack />
      <div className="wrap grid gap-x-20 gap-y-12 pb-10 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="max-w-[44rem]">
          <DraftNote />
          {topic.sections.map((s) => (
            <section key={s.heading} className="mt-10">
              <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-3 text-ink2">{p}</p>
              ))}
              {s.points && (
                <ul className="mt-4 border-b border-line">
                  {s.points.map((p) => (
                    <li key={p} className="border-t border-line py-3 text-ink2">{p}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <aside className="grid content-start gap-10 sm:grid-cols-2 lg:grid-cols-1">
          <section>
            <h2 className="text-[1.375rem] font-bold">Sources</h2>
            <ul className="mt-2 text-base">
              {topic.sources.map((s) => (
                <li key={s.href} className="border-t border-line py-1">
                  <a href={s.href} target="_blank" rel="noopener" className={listLink}>{s.label}</a>
                </li>
              ))}
            </ul>
          </section>
          <nav aria-label="More health topics">
            <h2 className="text-[1.375rem] font-bold">More topics</h2>
            <ul className="mt-2 text-base">
              {healthTopics.filter((t) => t.slug !== topic.slug).map((t) => (
                <li key={t.slug} className="border-t border-line py-1">
                  <Link href={`/health/${t.slug}`} className={listLink}>{t.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  );
}
