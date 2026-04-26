export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface PostsState {
  loading: boolean;
  data: Post[];
  error: string | null;
}