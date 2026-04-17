import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { getPosts } from '../api/posts';
import type { Post, PostsResponse } from '../api/types';

const PAGE_SIZE = 10;

export function usePostsFeed() {
  const query = useInfiniteQuery<PostsResponse, Error>({
    queryKey: ['posts', 'feed'],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      getPosts({ limit: PAGE_SIZE, cursor: pageParam as string | undefined }),
    getNextPageParam: (last) =>
      last.data.hasMore && last.data.nextCursor ? last.data.nextCursor : undefined,
    staleTime: 30_000,
  });

  const posts = useMemo<Post[]>(
    () => query.data?.pages.flatMap((p) => p.data.posts) ?? [],
    [query.data],
  );

  return {
    posts,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching && !query.isFetchingNextPage,
    isFetchingNextPage: query.isFetchingNextPage,
    isError: query.isError,
    hasNextPage: query.hasNextPage ?? false,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
  };
}
