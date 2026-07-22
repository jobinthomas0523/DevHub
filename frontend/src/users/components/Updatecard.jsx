import React, { useState } from "react";
import {
  Heart,
  MessageCircle,
  Edit3,
  Trash2,
  Send,
  MoreHorizontal,
  X,
  Check,
} from "lucide-react";

import {
  likePostAPI,
  commentPostAPI,
  updatePostAPI,
  deletePostAPI,
} from "../../services/allAPIs";

function Updatecard({ post, refresh }) {
  const [newComment, setNewComment] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(post?.content || "");
  const [showMenu, setShowMenu] = useState(false);

  if (!post) return null;

  const user = JSON.parse(localStorage.getItem("user"));

  const isLiked = post?.likedUsers?.some(
    (id) => id === user?.id || id?._id === user?.id
  );

  const isOwner =
    post?.user?._id === user?.id ||
    post?.user === user?.id;

  // LIKE
  const handleLike = async () => {
    const res = await likePostAPI(post._id);

    if (res.status === 200) {
      refresh();
    }
  };

  // COMMENT
  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    const res = await commentPostAPI(post._id, {
      text: newComment,
    });

    if (res?.status === 200) {
      setNewComment("");
      refresh();
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!editText.trim()) return;

    const res = await updatePostAPI(post._id, {
      content: editText,
    });

    if (res.status === 200) {
      setIsEditing(false);
      refresh();
    }
  };

  // DELETE
  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;

    const res = await deletePostAPI(post._id);

    if (res.status === 200) {
      refresh();
    }
  };

  const handleCommentKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddComment();
    }
  };

  return (
    <article
      className="
        w-full
        bg-zinc-900/70
        border border-zinc-800
        rounded-2xl
        overflow-hidden
        transition-all
        duration-300
        hover:border-zinc-700
      "
    >
      <div className="p-5 sm:p-6">

        {/* POST HEADER */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">

            {/* AVATAR */}
            <div className="relative">
              <img
                src="https://i.pravatar.cc/100"
                alt={post?.user?.name || "User"}
                className="
                  w-11 h-11
                  rounded-xl
                  object-cover
                  ring-1 ring-zinc-700
                "
              />

              {/* ONLINE INDICATOR */}
              <span
                className="
                  absolute
                  -bottom-0.5
                  -right-0.5
                  w-3 h-3
                  bg-emerald-500
                  rounded-full
                  border-2 border-zinc-900
                "
              />
            </div>

            {/* USER INFO */}
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-zinc-100 text-sm">
                  {post?.user?.name || "User"}
                </h4>

                <span
                  className="
                    hidden sm:inline-flex
                    px-2 py-0.5
                    rounded-full
                    bg-violet-500/10
                    text-violet-400
                    text-[10px]
                    font-medium
                  "
                >
                  Developer
                </span>
              </div>

              <p className="text-xs text-zinc-600 mt-1">
                {post?.createdAt
                  ? new Date(post.createdAt).toLocaleString()
                  : ""}
              </p>
            </div>
          </div>

          {/* OWNER MENU */}
          {isOwner && (
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="
                  w-9 h-9
                  flex items-center justify-center
                  rounded-lg
                  text-zinc-500
                  hover:text-white
                  hover:bg-zinc-800
                  transition
                "
              >
                <MoreHorizontal size={19} />
              </button>

              {showMenu && (
                <div
                  className="
                    absolute
                    right-0
                    top-10
                    z-20
                    w-36
                    p-1.5
                    bg-zinc-900
                    border border-zinc-800
                    rounded-xl
                    shadow-xl
                    shadow-black/30
                  "
                >
                  <button
                    onClick={() => {
                      setIsEditing(true);
                      setShowMenu(false);
                    }}
                    className="
                      w-full
                      flex items-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      text-sm
                      text-zinc-400
                      hover:text-white
                      hover:bg-zinc-800
                      transition
                    "
                  >
                    <Edit3 size={15} />
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      setShowMenu(false);
                      handleDelete();
                    }}
                    className="
                      w-full
                      flex items-center
                      gap-2
                      px-3 py-2
                      rounded-lg
                      text-sm
                      text-red-400
                      hover:bg-red-500/10
                      transition
                    "
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* POST CONTENT */}
        <div className="mt-5">
          {isEditing ? (
            <div>
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                rows={4}
                autoFocus
                className="
                  w-full
                  resize-none
                  bg-zinc-950
                  border border-zinc-700
                  rounded-xl
                  p-4
                  text-sm
                  text-zinc-200
                  outline-none
                  focus:border-violet-500/60
                  focus:ring-2
                  focus:ring-violet-500/10
                  transition
                "
              />

              <div className="flex justify-end gap-2 mt-3">
                <button
                  onClick={() => {
                    setEditText(post.content);
                    setIsEditing(false);
                  }}
                  className="
                    flex items-center gap-2
                    px-3 py-2
                    rounded-lg
                    text-xs
                    text-zinc-400
                    hover:text-white
                    hover:bg-zinc-800
                    transition
                  "
                >
                  <X size={14} />
                  Cancel
                </button>

                <button
                  onClick={handleUpdate}
                  className="
                    flex items-center gap-2
                    px-4 py-2
                    rounded-lg
                    bg-violet-600
                    hover:bg-violet-500
                    text-xs
                    font-medium
                    text-white
                    transition
                  "
                >
                  <Check size={14} />
                  Save Changes
                </button>
              </div>
            </div>
          ) : (
            <p className="text-[15px] text-zinc-300 leading-7 whitespace-pre-wrap">
              {post?.content}
            </p>
          )}
        </div>

        {/* POST STATS */}
        <div
          className="
            flex
            items-center
            justify-between
            mt-5
            pb-3
            text-xs
            text-zinc-500
            border-b border-zinc-800/80
          "
        >
          <span>
            {post?.likes || 0}{" "}
            {post?.likes === 1 ? "like" : "likes"}
          </span>

          <button
            onClick={() => setShowComments(!showComments)}
            className="hover:text-zinc-300 transition"
          >
            {post?.comments?.length || 0}{" "}
            {post?.comments?.length === 1
              ? "comment"
              : "comments"}
          </button>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-1 pt-2">

          {/* LIKE */}
          <button
            onClick={handleLike}
            className={`
              flex
              items-center
              gap-2
              px-3 py-2
              rounded-lg
              text-sm
              transition
              ${
                isLiked
                  ? "text-violet-400 bg-violet-500/10"
                  : "text-zinc-500 hover:text-white hover:bg-zinc-800"
              }
            `}
          >
            <Heart
              size={18}
              fill={isLiked ? "currentColor" : "none"}
            />

            <span className="hidden sm:inline">
              {isLiked ? "Liked" : "Like"}
            </span>
          </button>

          {/* COMMENT */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="
              flex
              items-center
              gap-2
              px-3 py-2
              rounded-lg
              text-sm
              text-zinc-500
              hover:text-white
              hover:bg-zinc-800
              transition
            "
          >
            <MessageCircle size={18} />

            <span className="hidden sm:inline">
              Comment
            </span>
          </button>
        </div>

        {/* COMMENTS SECTION */}
        {showComments && (
          <div className="mt-4 pt-4 border-t border-zinc-800">

            {/* COMMENT INPUT */}
            <div className="flex items-center gap-3">
              <img
                src="https://i.pravatar.cc/100?img=12"
                alt="Your avatar"
                className="w-8 h-8 rounded-lg object-cover"
              />

              <div className="relative flex-1">
                <input
                  value={newComment}
                  onChange={(e) =>
                    setNewComment(e.target.value)
                  }
                  onKeyDown={handleCommentKeyDown}
                  placeholder="Write a comment..."
                  className="
                    w-full
                    bg-zinc-950
                    border border-zinc-800
                    rounded-xl
                    py-2.5
                    pl-3.5
                    pr-11
                    text-sm
                    text-zinc-200
                    placeholder:text-zinc-600
                    outline-none
                    focus:border-violet-500/50
                    transition
                  "
                />

                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                  className="
                    absolute
                    right-1.5
                    top-1/2
                    -translate-y-1/2
                    w-8 h-8
                    flex items-center
                    justify-center
                    rounded-lg
                    text-violet-400
                    hover:bg-violet-500/10
                    disabled:text-zinc-700
                    disabled:hover:bg-transparent
                    transition
                  "
                >
                  <Send size={16} />
                </button>
              </div>
            </div>

            {/* COMMENT LIST */}
            <div className="mt-5 space-y-4">
              {post?.comments?.length > 0 ? (
                post.comments.map((comment, index) => (
                  <div
                    key={comment?._id || index}
                    className="flex items-start gap-3"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${
                        (index % 20) + 1
                      }`}
                      alt={comment?.user?.name || "User"}
                      className="
                        w-8 h-8
                        rounded-lg
                        object-cover
                        flex-shrink-0
                      "
                    />

                    <div
                      className="
                        flex-1
                        bg-zinc-800/50
                        rounded-xl
                        px-4 py-3
                      "
                    >
                      <p className="text-xs font-semibold text-zinc-300">
                        {comment?.user?.name || "User"}
                      </p>

                      <p className="text-sm text-zinc-400 mt-1 leading-relaxed">
                        {comment?.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-5">
                  <MessageCircle
                    size={22}
                    className="mx-auto text-zinc-700"
                  />

                  <p className="text-xs text-zinc-600 mt-2">
                    No comments yet. Start the conversation.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default Updatecard;