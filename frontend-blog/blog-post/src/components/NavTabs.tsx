import { useState } from "react";
import OverView from "./OverView";
import CreatePost from "./CreatePost";
import MyPosts from "./MyPosts";
import EditProfile from "./EditProfile";

const NavTabs = () => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "create" | "posts" | "edit"
  >("overview");

  return (
    <>
      {/* Nav */}
      <div className="flex justify-between border-b border-gray-200 mb-6">
        {/* Navigation Tabs */}
        <div className="flex gap-4 ">
          <button
            onClick={() => setActiveTab("overview")}
            className={`pb-3 px-2 font-medium transition cursor-pointer ${
              activeTab === "overview"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("posts")}
            className={`pb-3 px-2 font-medium transition cursor-pointer ${
              activeTab === "posts"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            My Posts
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`pb-3 px-2 font-medium transition cursor-pointer ${
              activeTab === "create"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Create Post
          </button>
        </div>
        <button
          onClick={() => setActiveTab("edit")}
          className={`pb-3 px-2 font-medium transition cursor-pointer ${
            activeTab === "edit"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          EditProfile
        </button>
      </div>
      {/* Tab Content */}

      {activeTab === "overview" && <OverView />}
      {activeTab === "create" && <CreatePost />}
      {activeTab === "posts" && <MyPosts />}
      {activeTab === "edit" && <EditProfile />}
    </>
  );
};

export default NavTabs;
