
import React, { createContext, useContext, useState } from 'react';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  slug: string;
  tags: string[];
  status: 'draft' | 'published';
}

interface BlogContextType {
  posts: BlogPost[];
  addPost: (post: Omit<BlogPost, 'id'>) => void;
  updatePost: (id: string, post: Partial<BlogPost>) => void;
  deletePost: (id: string) => void;
  getPostBySlug: (slug: string) => BlogPost | undefined;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

// Mock blog posts
const MOCK_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Recent Developments in Corporate Law',
    excerpt: 'An overview of the latest changes in corporate governance and their implications for businesses.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    author: 'Priya Banerjee',
    publishedAt: '2024-01-15',
    slug: 'recent-developments-corporate-law',
    tags: ['Corporate Law', 'Governance'],
    status: 'published'
  },
  {
    id: '2',
    title: 'Understanding M&A Regulations in India',
    excerpt: 'A comprehensive guide to merger and acquisition regulations and compliance requirements.',
    content: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    author: 'Priya Banerjee',
    publishedAt: '2024-01-10',
    slug: 'understanding-ma-regulations-india',
    tags: ['M&A', 'Regulations'],
    status: 'published'
  },
  {
    id: '3',
    title: 'Contract Drafting Best Practices',
    excerpt: 'Essential tips and guidelines for drafting effective and legally sound contracts.',
    content: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
    author: 'Priya Banerjee',
    publishedAt: '2024-01-05',
    slug: 'contract-drafting-best-practices',
    tags: ['Contract Law', 'Drafting'],
    status: 'draft'
  }
];

export const BlogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>(MOCK_POSTS);

  const addPost = (post: Omit<BlogPost, 'id'>) => {
    const newPost: BlogPost = {
      ...post,
      id: Date.now().toString(),
    };
    setPosts(prev => [newPost, ...prev]);
  };

  const updatePost = (id: string, updatedPost: Partial<BlogPost>) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updatedPost } : post
    ));
  };

  const deletePost = (id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  };

  const getPostBySlug = (slug: string) => {
    return posts.find(post => post.slug === slug && post.status === 'published');
  };

  return (
    <BlogContext.Provider value={{ posts, addPost, updatePost, deletePost, getPostBySlug }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};
