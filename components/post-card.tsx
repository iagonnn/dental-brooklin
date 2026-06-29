import Link from "next/link";
import { Post } from "@/lib/content";
import { IMG } from "@/lib/images";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-[24px] bg-white/60 ring-1 ring-line transition-shadow hover:shadow-lg"
    >
      <div className="overflow-hidden">
        <img
          src={IMG[post.img]}
          alt={post.title}
          className="h-[230px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[22px] leading-tight">{post.title}</h3>
        <p className="mt-3 flex-1 text-sm text-ink-soft">{post.excerpt}</p>
        <span className="mt-5 text-sm font-semibold text-ink">Ler artigo →</span>
      </div>
    </Link>
  );
}
