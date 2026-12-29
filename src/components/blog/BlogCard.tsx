import Image from "next/image";
import Link from "next/link";
import { getBlogCategory } from "@/content/blog/categories";
import type { Post } from "@/content/blog/posts";
import { STOCK, type Photo } from "@/content/photos";
import { cn } from "@/lib/utils";

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** Card cover (aspect 16/10): the post's stock photo. */
export function BlogCover({ post, sizes, priority = false, className }: { post: Post; sizes: string; priority?: boolean; className?: string }) {
  const photo: Photo = STOCK[post.cover.photo];
  return (
    <div className={cn("relative aspect-[16/10] overflow-hidden rounded-2xl bg-silver-100", className)}>
      <Image src={`${photo.file}-1200.webp`} alt={photo.alt} fill sizes={sizes} priority={priority} style={{ objectPosition: photo.position }} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
    </div>
  );
}

/** Category label: a dot in the category colour and dark text (keeps AA contrast for every colour). */
export function CategoryLabel({ post, className }: { post: Pick<Post, "category">; className?: string }) {
  const c = getBlogCategory(post.category)!;
  return (
    <span className={cn("inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-900", className)}>
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
      {c.name}
    </span>
  );
}

/** Blog post card: cover, category, title, two-line excerpt, date and read time. */
export function BlogCard({ post, sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw", large = false, priority = false }: { post: Post; sizes?: string; large?: boolean; priority?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col rounded-2xl focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-blue-600/30">
      <BlogCover post={post} sizes={sizes} priority={priority} />
      <CategoryLabel post={post} className="mt-4" />
      <h3 className={cn("mt-2 font-heading font-bold leading-snug group-hover:text-blue-600", large ? "text-h3" : "text-lg")}>{post.title}</h3>
      <p className={cn("mt-2 text-ink-500", large ? "line-clamp-3" : "line-clamp-2 text-[15px]")}>{post.description}</p>
      <p className="mt-auto pt-3 text-sm text-ink-500">
        {dateFmt.format(new Date(post.date))} · {post.readingMinutes} min read
      </p>
    </Link>
  );
}
