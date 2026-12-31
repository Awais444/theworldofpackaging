import { ArrowRight } from "lucide-react";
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

/**
 * Blog post card: a square-cornered panel with the photo on top, the title below and an arrow button in the
 * corner. `wide` puts the photo on the left (blog hub). `tone` contrasts with the section behind it.
 */
export function BlogCard({ post, sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw", wide = false, priority = false, tone = "silver" }: { post: Post; sizes?: string; wide?: boolean; priority?: boolean; tone?: "silver" | "white" }) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn("group flex h-full flex-col focus-visible:shadow-[var(--ring)]", tone === "white" ? "bg-white" : "bg-silver-50", wide && "sm:flex-row")}>
      <BlogCover post={post} sizes={sizes} priority={priority} className={cn("rounded-none", wide ? "sm:aspect-auto sm:min-h-[280px] sm:w-[46%] sm:shrink-0" : "aspect-[4/3]")} />
      <div className={cn("relative flex flex-1 flex-col p-5 pb-0 lg:p-6 lg:pb-0", !wide && "min-h-[230px]")}>
        <h3 className={cn("font-heading font-semibold leading-[1.15] tracking-[-0.02em] transition-colors group-hover:text-blue-600", wide ? "text-[24px] lg:text-[28px]" : "text-[21px] lg:text-[24px]")}>{post.title}</h3>
        {wide && <p className="mt-3 line-clamp-2 text-[15px] text-ink-500">{post.description}</p>}
        <div className="-mr-5 mt-auto flex items-end justify-between gap-4 pt-8 lg:-mr-6">
          <div className="pb-5 lg:pb-6">
            <CategoryLabel post={post} />
            <p className="mt-1 text-sm text-ink-500">
              {dateFmt.format(new Date(post.date))}, {post.readingMinutes} min read
            </p>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-blue-600 text-white transition-colors group-hover:bg-orange-500 group-hover:text-ink-900">
            <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
