import { BlogPost } from '../types';
import { BLOG_POSTS_PART_1 } from './blogPostsPart1';
import { BLOG_POSTS_PART_2 } from './blogPostsPart2';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  ...BLOG_POSTS_PART_1,
  ...BLOG_POSTS_PART_2,
];
