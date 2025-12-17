import React, { useState } from "react";
import { createPost } from "../api/posts.api";

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    published: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      setError("Title is required");
      return;
    }

    if (!formData.content.trim()) {
      setError("Content is required");
      return;
    }

    if (formData.title.length > 200) {
      setError("Title must be less than 200 characters");
      return;
    }

    if (formData.content.length > 5000) {
      setError("Content must be less than 5000 characters");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const postData = {
        title: formData.title.trim(),
        content: formData.content.trim(),
        published: formData.published,
      };

      const createdPost = await createPost(postData);

      setSuccess(true);

      // Reset form
      setFormData({
        title: "",
        content: "",
        published: true,
      });

      console.log("Post created successfully:", createdPost);

      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Failed to create post. Please try again.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleClearForm = () => {
    setFormData({
      title: "",
      content: "",
      published: true,
    });
    setPreviewMode(false);
    setError(null);
  };

  const characterCount = formData.content.length;
  const titleCharacterCount = formData.title.length;
  const isFormValid = formData.title.trim() && formData.content.trim();
  const isTitleValid = titleCharacterCount <= 200;
  const isContentValid = characterCount <= 5000;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create New Post
          </h1>
          <p className="text-gray-600">
            Share your thoughts with the community
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">{error}</p>
              </div>
              <div className="ml-auto pl-3">
                <button
                  onClick={() => setError(null)}
                  className="text-red-800 hover:text-red-900"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Main Form Card */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="p-6">
            <form onSubmit={handleSubmit}>
              {/* Title Section */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="title"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Post Title
                  </label>
                  <span
                    className={`text-sm ${isTitleValid ? "text-gray-500" : "text-red-600"}`}
                  >
                    {titleCharacterCount}/200
                  </span>
                </div>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter a compelling title"
                  disabled={loading}
                  required
                  maxLength={200}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-blue-500 ${
                    isTitleValid ? "border-gray-300" : "border-red-300"
                  } ${loading ? "bg-gray-50" : ""}`}
                />
              </div>

              {/* Content Section */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="content"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Content
                  </label>
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-sm ${isContentValid ? "text-gray-500" : "text-red-600"}`}
                    >
                      {characterCount}/5000
                    </span>
                    <button
                      type="button"
                      onClick={() => setPreviewMode(!previewMode)}
                      disabled={!formData.content.trim() || loading}
                      className="text-sm text-gray-600 hover:text-gray-800 disabled:opacity-50"
                    >
                      {previewMode ? "Edit" : "Preview"}
                    </button>
                  </div>
                </div>

                {previewMode ? (
                  <div className="min-h-[200px] p-4 border border-gray-300 rounded-lg bg-gray-50 whitespace-pre-wrap">
                    {formData.content || "Nothing to preview"}
                  </div>
                ) : (
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    placeholder="Write your post content here..."
                    disabled={loading}
                    required
                    maxLength={5000}
                    rows={8}
                    className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:border-blue-500 resize-none ${
                      isContentValid ? "border-gray-300" : "border-red-300"
                    } ${loading ? "bg-gray-50" : ""}`}
                  />
                )}
              </div>

              {/* Publish Settings */}
              <div className="mb-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="published"
                    name="published"
                    checked={formData.published}
                    onChange={handleChange}
                    disabled={loading}
                    className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <label
                    htmlFor="published"
                    className="ml-2 block text-sm text-gray-900"
                  >
                    Publish immediately
                  </label>
                </div>
                <p className="mt-1 text-sm text-gray-500">
                  {formData.published
                    ? "Your post will be visible to everyone"
                    : "Save as draft (only you can see it)"}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleClearForm}
                  disabled={loading || (!formData.title && !formData.content)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Clear
                </button>

                <button
                  type="submit"
                  disabled={
                    loading || !isFormValid || !isTitleValid || !isContentValid
                  }
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating...
                    </>
                  ) : (
                    `Create Post ${formData.published ? "" : " (Draft)"}`
                  )}
                </button>
              </div>
              <div className="mt-4">
                {/* Success Message */}
                {success && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <svg
                          className="h-5 w-5 text-green-400"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-green-800">
                          Post created successfully!
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Tips */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  💡 <span className="font-medium">Tip:</span> Make sure your
                  content is clear and engaging. You can use markdown for
                  formatting.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
