export function getBlogPosts() {
  return [
    {
      slug: 'algorithmic-trading-india',
      title: 'How Algorithmic Trading is Revolutionizing Indian Stock Markets',
      excerpt: 'Learn how algos are transforming trading in India and how you can benefit.',
      date: '2026-06-15',
      content: '<p>Algorithmic trading now accounts for over 60% of institutional volume...</p>',
    },
    // more posts
  ];
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find(post => post.slug === slug);
}