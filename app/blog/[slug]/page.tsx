import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Pill } from "@/components/ui";
import ContactCta from "@/components/sections/contact-cta";
import PostCard from "@/components/post-card";
import { POSTS } from "@/lib/content";
import { ARTICLES } from "@/lib/articles";
import { IMG } from "@/lib/images";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Blog Dental Brooklin`,
    description: post.excerpt,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  const blocks = ARTICLES[slug];
  if (!post || !blocks) notFound();

  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="py-16 md:py-20">
        <Container className="max-w-[820px]">
          <Pill>Blog</Pill>
          <h1 className="mt-5 text-[36px] leading-tight md:text-[52px]">
            {post.title}
          </h1>
          <p className="mt-4 text-[17px] text-ink-soft">{post.excerpt}</p>
          <div className="mt-8 overflow-hidden rounded-[24px] ring-1 ring-line">
            <img
              src={IMG[post.img]}
              alt={post.title}
              className="h-[360px] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-5">
            {blocks.map((b, i) =>
              b.t === "h" ? (
                <h2 key={i} className="pt-3 text-[26px] md:text-[30px]">
                  {b.v}
                </h2>
              ) : (
                <p key={i} className="text-[17px] leading-relaxed text-ink-soft">
                  {b.v}
                </p>
              )
            )}
          </div>
        </Container>
      </article>

      <section className="py-16 md:py-20">
        <Container>
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-[28px] md:text-[36px]">Posts relacionados</h2>
            <Link href="/blog" className="text-sm font-semibold text-ink hover:opacity-70">
              Ver todos →
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
