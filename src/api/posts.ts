import { apiClient } from './client';
import type { PostsResponse } from './types';

export interface GetPostsParams {
  limit?: number;
  cursor?: string;
  tier?: 'free' | 'paid';
  simulateError?: boolean;
}

export async function getPosts(params: GetPostsParams = {}): Promise<PostsResponse> {
  const { limit = 10, cursor, tier, simulateError } = params;
  const { data } = await apiClient.get<PostsResponse>('/posts', {
    params: {
      limit,
      ...(cursor ? { cursor } : {}),
      ...(tier ? { tier } : {}),
      ...(simulateError ? { simulate_error: true } : {}),
    },
  });
  return data;
}

interface ToggleLikeResponse {
  likesCount: number;
  isLiked: boolean;
}

export async function toggleLike(postId: string): Promise<ToggleLikeResponse> {
  const { data } = await apiClient.post<ToggleLikeResponse>(`/posts/${postId}/like`);
  return data;
}
