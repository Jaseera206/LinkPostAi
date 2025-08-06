export type PostStatus = 'Draft' | 'Published' | 'Failed';
export type PostDestination = 'Personal Profile' | 'Company Page';

export interface Post {
  id: string;
  status: PostStatus;
  destination: PostDestination;
  content: string;
  hashtags?: string;
  timestamp: Date;
  media_url?: string;
}
