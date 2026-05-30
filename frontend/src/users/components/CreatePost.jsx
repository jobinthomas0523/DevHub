import React, { useState } from "react";
import { createPostAPI } from "../../services/allAPIs";

function CreatePost({ refresh }) {
  const [content, setContent] = useState("");

  const handleCreatePost = async () => {
    if (!content.trim()) return;

    const res = await createPostAPI({ content });

    if (res && res.status === 201) {
      setContent("");
      refresh && refresh(); // reload posts
    } else {
      console.log("Create post error:", res);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-4">

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="What are you working on?"
        className="w-full border p-2 rounded-md text-sm outline-none"
        rows={3}
      />

      <div className="flex justify-end mt-2">
        <button
          onClick={handleCreatePost}
          className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm"
        >
          Post
        </button>
      </div>

    </div>
  );
}

export default CreatePost;