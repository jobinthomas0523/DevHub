import { Card } from "flowbite-react";
import React, { useState } from "react";
import {
  likePostAPI,
  commentPostAPI,
  updatePostAPI,
  deletePostAPI,
} from "../../services/allAPIs";

import {
  FaRegThumbsUp,
  FaThumbsUp,
  FaComment,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";

function Updatecard({ post, refresh }) {
  const [newComment, setNewComment] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post.content);

  if (!post) return null;

  const user = JSON.parse(localStorage.getItem("user"));

  const isLiked = post?.likedUsers?.some(
    (id) => id === user?.id || id?._id === user?.id
  );

  const isOwner = post?.user?._id === user?.id || post?.user === user?.id;

  //LIKE
  const handleLike = async () => {
    const res = await likePostAPI(post._id);
    if (res.status === 200) refresh();
  };

  //COMMENT
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    const res = await commentPostAPI(post._id, { text: newComment });

    if (res?.status === 200) {
      setNewComment("");
      refresh();
    }
  };

  //UPDATE
  const handleUpdate = async () => {
    const res = await updatePostAPI(post._id, { content: editText });

    if (res.status === 200) {
      setIsEditing(false);
      refresh();
    }
  };

  //DELETE
  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;

    const res = await deletePostAPI(post._id);

    if (res.status === 200) {
      refresh();
    }
  };

  return (
    <Card className="w-full shadow-sm hover:shadow-md transition border border-gray-200 rounded-xl">

      {/* HEADER */}
      <div className="flex justify-between items-start mb-4">

        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/100"
            alt="avatar"
            className="w-11 h-11 rounded-full object-cover"
          />
          <div>
            <h4 className="font-semibold text-gray-800">
              {post?.user?.name || "User"}
            </h4>
            <p className="text-xs text-gray-400">
              {new Date(post?.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* EDIT / DELETE (ONLY OWNER) */}
        {isOwner && (
          <div className="flex gap-3 text-gray-500">
            <FaEdit
              className="cursor-pointer hover:text-blue-500"
              onClick={() => setIsEditing(true)}
            />
            <FaTrash
              className="cursor-pointer hover:text-red-500"
              onClick={handleDelete}
            />
          </div>
        )}
      </div>

      {/* CONTENT */}
      {isEditing ? (
        <div className="flex gap-2 mb-4">
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 border p-2 rounded"
          />
          <button
            onClick={handleUpdate}
            className="bg-green-500 text-white px-3 rounded"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="bg-gray-400 px-3 rounded"
          >
            Cancel
          </button>
        </div>
      ) : (
        <p className="text-gray-700 text-sm mb-4">{post?.content}</p>
      )}

      {/* STATS */}
      <div className="flex justify-between text-xs text-gray-500 mb-3">
        <span className="flex items-center gap-1">
          <AiFillLike /> {post?.likes || 0}
        </span>
        <span className="flex items-center gap-1">
          <FaComment /> {post?.comments?.length || 0}
        </span>
      </div>

      {/* ACTIONS */}
      <div className="flex justify-around border-t pt-3 text-sm text-gray-600">

        <button
          onClick={handleLike}
          className={`flex items-center gap-1 ${
            isLiked ? "text-blue-500" : "hover:text-blue-500"
          }`}
        >
          {isLiked ? <FaThumbsUp /> : <FaRegThumbsUp />}
          Like
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="hover:text-blue-500 flex items-center gap-1"
        >
          <FaComment />
          Comment
        </button>
      </div>

      {/* COMMENTS */}
      {showComments && (
        <div className="mt-4">

          {/* INPUT */}
          <div className="flex gap-2">
            <input
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 border p-2 rounded"
            />
            <button
              onClick={handleAddComment}
              className="bg-blue-500 text-white px-4 rounded"
            >
              Post
            </button>
          </div>

          {/* LIST */}
          <div className="mt-3 space-y-2">
            {post?.comments?.length > 0 ? (
              post.comments.map((c, i) => (
                <div key={i} className="bg-gray-100 p-2 rounded text-sm">
                  <b>{c?.user?.name || "User"}:</b> {c.text}
                </div>
              ))
            ) : (
              <p className="text-xs text-gray-400">No comments yet</p>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}

export default Updatecard;