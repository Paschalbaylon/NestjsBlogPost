import { useEffect, useState } from "react";
import {
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../api/posts.api";

type Post = {
  id: number;
  title: string;
  content: string;
  published: boolean;
};

const MyPosts = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [viewPost, setViewPost] = useState<Post | null>(null);
  const [editPost, setEditPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    const data = await getAllPosts();
    setPosts(data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // VIEW
  const handleView = async (id: number) => {
    const post = await getPostById(id);
    setViewPost(post);
  };

  // EDIT
  const handleEdit = async (id: number) => {
    const post = await getPostById(id);
    setEditPost(post);
  };

  const handleUpdate = async () => {
    if (!editPost) return;

    try {
      const payload = {
        title: editPost.title.trim(),
        content: editPost.content.trim(),
        published: editPost.published,
      };

      const updated = await updatePost(editPost.id, payload);

      // 🔥 UPDATE UI STATE
      setPosts((prev) =>
        prev.map((post) => (post.id === updated.id ? updated : post))
      );

      setEditPost(null);
    } catch (err) {
      console.error(err);
      alert("Update failed");
    }
  };

  // DELETE
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this post?")) return;

    await deletePost(id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Posts</h1>

      {posts.map((post) => (
        <div
          key={post.id}
          className="border rounded p-4 flex justify-between mb-3"
        >
          <div>
            <h2 className="font-semibold">{post.title}</h2>
            <p className="text-sm text-gray-500">
              {post.published ? "Published" : "Draft"}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => handleView(post.id)}
              className="text-blue-600"
            >
              View
            </button>

            <button
              onClick={() => handleEdit(post.id)}
              className="text-green-600"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(post.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* VIEW MODAL (READ ONLY) */}
      {viewPost && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-full max-w-md">
            <h2 className="text-xl font-bold mb-2">{viewPost.title}</h2>
            <p className="mb-4">{viewPost.content}</p>

            <button
              onClick={() => setViewPost(null)}
              className="px-4 py-2 border rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {editPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
            {/* Header */}
            <div className="border-b px-6 py-4">
              <h2 className="text-xl font-semibold text-gray-900">Edit Post</h2>
              <p className="text-sm text-gray-500">Update your post content</p>
            </div>

            {/* Form */}
            <div className="space-y-4 px-6 py-5">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Title
                </label>
                <input
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={editPost.title}
                  onChange={(e) =>
                    setEditPost({ ...editPost, title: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Content
                </label>
                <textarea
                  rows={5}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={editPost.content}
                  onChange={(e) =>
                    setEditPost({ ...editPost, content: e.target.value })
                  }
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  checked={editPost.published}
                  onChange={(e) =>
                    setEditPost({
                      ...editPost,
                      published: e.target.checked,
                    })
                  }
                />
                Published
              </label>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button
                onClick={() => setEditPost(null)}
                className="rounded-lg border px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Update Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyPosts;
