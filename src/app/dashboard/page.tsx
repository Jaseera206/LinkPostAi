'use client';

import { useState } from 'react';
import type { Post } from '@/types';
import { CredentialCard } from '@/components/dashboard/credential-card';
import { GeneratorCard } from '@/components/dashboard/generator-card';
import { HistoryCard } from '@/components/dashboard/history-card';

const initialPosts: Post[] = [
  {
    id: '1',
    status: 'Published',
    destination: 'Personal Profile',
    content: 'Excited to share insights on the future of AI in marketing. The possibilities for personalization and efficiency are endless. What are your thoughts?',
    hashtags: '#AI #Marketing #FutureTech',
    timestamp: new Date(new Date().setDate(new Date().getDate() - 2)),
  },
  {
    id: '2',
    status: 'Draft',
    destination: 'Company Page',
    content: 'Our team is exploring new frontiers in sustainable packaging. We believe in creating a greener future, one box at a time.',
    hashtags: '#Sustainability #GreenBusiness #Innovation',
    timestamp: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
];

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleCreatePost = (newPostData: Omit<Post, 'id' | 'timestamp'>) => {
    const newPost: Post = {
      ...newPostData,
      id: new Date().getTime().toString(),
      timestamp: new Date(),
    };
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  return (
    <div className="grid grid-cols-1 auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-3">
        <div className="grid auto-rows-max gap-4 lg:col-span-2">
            <GeneratorCard onPostCreate={handleCreatePost} />
        </div>
        <div className="grid auto-rows-max gap-4">
            <CredentialCard />
        </div>
        <div className="lg:col-span-3">
            <HistoryCard posts={posts} />
        </div>
    </div>
  );
}
