import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import PostCard from "@/components/post-card";
import ContactCta from "@/components/sections/contact-cta";
import { Container } from "@/components/ui";
import { POSTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog | Dental Brooklin",
  description:
    "Dicas e informações sobre saúde bucal, tratamentos e cuidados com o sorriso, direto da equipe da Dental Brooklin.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        pill="Blog"
        title="Informação que cuida do seu sorriso"
        subtitle="Dicas, novidades e orientações da nossa equipe para você cuidar melhor da sua saúde bucal."
      />
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {POSTS.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Container>
      </section>
      <ContactCta />
    </>
  );
}
