import React, { useEffect, useState } from "react";
import { updateMe } from "../api/users.api";
import { useUser } from "../Context/UserContext";

type EditUserForm = {
  name: string;
  email: string;
};

const EditProfile = () => {
  const { user, refreshUser } = useUser();
  const [formData, setFormData] = useState<EditUserForm>({
    name: "",
    email: "",
  });

  const [originalData, setOriginalData] = useState<EditUserForm>({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    text: string;
    type: "success" | "error" | "";
  }>({ text: "", type: "" });

  // Initialize form with user data from context
  useEffect(() => {
    if (user) {
      const userData = {
        name: user.name || "",
        email: user.email || "",
      };
      setFormData(userData);
      setOriginalData(userData);
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (message.text) {
      setMessage({ text: "", type: "" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Don't submit if no user data
    if (!user) {
      setMessage({
        text: "Please wait for user data to load",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const updateData: { name?: string; email?: string } = {};

      // Only include fields that have changed
      const nameChanged = formData.name.trim() !== originalData.name.trim();
      const emailChanged = formData.email.trim() !== originalData.email.trim();

      if (nameChanged && formData.name.trim()) {
        updateData.name = formData.name.trim();
      }

      if (emailChanged && formData.email.trim()) {
        updateData.email = formData.email.trim();
      }

      if (Object.keys(updateData).length > 0) {
        await updateMe(updateData);

        // Refresh user data in context
        await refreshUser();

        setMessage({
          text: "Profile updated successfully!",
          type: "success",
        });

        // Clear the form fields
        setFormData({
          name: "",
          email: "",
        });

        setTimeout(() => {
          setMessage({ text: "", type: "" });
        }, 3000);
      } else {
        setMessage({
          text: "No changes detected",
          type: "error",
        });
      }
    } catch (error: any) {
      console.error("Update failed", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Failed to update profile. Please try again.";

      setMessage({
        text: errorMessage,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
      });
    }
    setMessage({ text: "", type: "" });
  };

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
    });
    setMessage({ text: "", type: "" });
  };

  // Check if form has changed values
  const hasChanges =
    formData.name.trim() !== (user?.name || "") ||
    formData.email.trim() !== (user?.email || "");

  // Show loading only when user is null (initial load)
  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow h-[300px] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-lg shadow min-h-[450px]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Edit Profile</h2>
        <div className="flex space-x-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1 text-sm bg-gray-100 cursor-pointer text-gray-700 rounded hover:bg-gray-200 transition"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="px-3 py-1 text-sm bg-gray-100 cursor-pointer text-gray-700 rounded hover:bg-gray-200 transition"
          >
            Clear
          </button>
        </div>
      </div>

      {message.text && (
        <div
          className={`mb-4 p-3 rounded ${
            message.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center">
            {message.type === "success" ? (
              <svg
                className="w-5 h-5 mr-2 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
            ) : (
              <svg
                className="w-5 h-5 mr-2 text-red-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            <span className="text-sm font-medium">{message.text}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Enter Full Name"
          />
          {/* {formData.name !== user.name && (
            <p className="text-xs text-blue-600 mt-1">
              Current: {user.name || "Not set"}
            </p>
          )} */}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            placeholder="Enter Email"
          />
          {/* {formData.email !== user.email && (
            <p className="text-xs text-blue-600 mt-1">
              Current: {user.email || "Not set"}
            </p>
          )} */}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={loading || !hasChanges}
            className={`w-full text-white py-2 rounded transition duration-200 ${
              loading || !hasChanges
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Updating...
              </span>
            ) : hasChanges ? (
              "Update Profile"
            ) : (
              "No changes to save"
            )}
          </button>
        </div>

        <div className="text-xs text-gray-500 mt-2 pt-2 border-t border-gray-100">
          <div className="p-2 bg-gray-50 rounded">
            <p className="font-medium">Current Profile:</p>
            <p>Name: {user.name || "Not set"}</p>
            <p>Email: {user.email || "Not set"}</p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
