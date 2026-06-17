import { getBlogPost } from '@/lib/blogPosts';
import { notFound } from 'next/navigation';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) return notFound();

  return (
    <div className="container py-24 max-w-3xl mx-auto">
      <h1 className="text-4xl font-serif font-light mb-4">{post.title}</h1>
      <p className="text-frost text-sm mb-8">{post.date}</p>
      <div className="prose prose-invert prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
}