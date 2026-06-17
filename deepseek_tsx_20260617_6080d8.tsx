import { getBlogPosts } from '@/lib/blogPosts';
import Link from 'next/link';

export default function BlogPage() {
  const posts = getBlogPosts();
  return (
    <div className="container py-24">
      <h1 className="text-4xl font-light font-serif mb-12">Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map(post => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
            <article className="p-6 bg-carbon rounded-2xl border border-white/5 hover:border-white/20 transition-all">
              <h2 className="text-xl font-serif mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
              <p className="text-frost text-sm">{post.excerpt}</p>
              <span className="text-xs text-mist uppercase tracking-widest mt-4 block">{post.date}</span>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}