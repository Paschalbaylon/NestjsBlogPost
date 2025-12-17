import api from "./api";

// Create a post
export const createPost = async (data: {
  title: string;
  content: string;
  published?: boolean;
}) => {
  const res = await api.post("/posts", data);
  return res.data;
};

// Fetch all posts
export const getAllPosts = async () => {
  const res = await api.get("/posts");
  return res.data;
};

// Fetch one post
export const getPostById = async (id: number) => {
  const res = await api.get(`/posts/${id}`);
  return res.data;
};

// posts.api.ts
export const updatePost = async (
  id: number,
  data: {
    title?: string;
    content?: string;
    published?: boolean;
  }
) => {
  const res = await api.patch(`/posts/${id}`, data);
  return res.data;
};

// Delete a post
export const deletePost = async (id: number) => {
  const res = await api.delete(`/posts/${id}`);
  return res.data;
};
