import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toggleLike } from '../api/posts';
import type { PostsResponse } from '../api/types';

const FEED_KEY = ['posts', 'feed'];

export function useLikeToggle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleLike,
    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: FEED_KEY });

      const snapshot = queryClient.getQueryData<{ pages: PostsResponse[] }>(FEED_KEY);

      queryClient.setQueryData<{ pages: PostsResponse[] }>(FEED_KEY, (old) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            data: {
              ...page.data,
              posts: page.data.posts.map((post) =>
                post.id === postId
                  ? {
                      ...post,
                      isLiked: !post.isLiked,
                      likesCount: post.likesCount + (post.isLiked ? -1 : 1),
                    }
                  : post,
              ),
            },
          })),
        };
      });

      return { snapshot };
    },
    onError: (_err, _postId, context) => {
      if (context?.snapshot) {
        queryClient.setQueryData(FEED_KEY, context.snapshot);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: FEED_KEY });
    },
  });
}
