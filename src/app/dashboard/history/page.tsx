'use client';

import { useState } from 'react';
import type { Post } from '@/types';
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


export default function HistoryPage() {
    const [posts, setPosts] = useState<Post[]>(initialPosts);

    return (
        <HistoryCard posts={posts} />
    )
}