import { Container, Pill, DarkButton } from "@/components/ui";
import { POSTS } from "@/lib/content";
import PostCard from "@/components/post-card";

export default function BlogTeaser() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Pill>Blog</Pill>
          <h2 className="mt-5 text-[36px] md:text-[52px]">Últimas novidades</h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <DarkButton href="/blog">Ver todos</DarkButton>
        </div>
      </Container>
    </section>
  );
}
