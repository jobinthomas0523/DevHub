import React, { useState } from "react";
import {
  Image,
  Code2,
  FolderKanban,
  BarChart3,
  Send,
} from "lucide-react";
import { createPostAPI } from "../../services/allAPIs";

function CreatePost({ refresh }) {
  const [content, setContent] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleCreatePost = async () => {
    if (!content.trim() || isPosting) return;

    try {
      setIsPosting(true);

      const res = await createPostAPI({
        content,
      });

      if (res && res.status === 201) {
        setContent("");

        if (refresh) {
          refresh();
        }
      } else {
        console.log("Create post error:", res);
      }
    } catch (error) {
      console.log("Create post error:", error);
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl p-5 mb-6">
      
      {/* TOP SECTION */}
      <div className="flex items-start gap-3">
        
        {/* USER AVATAR */}
        <img
          src="https://i.pravatar.cc/100?img=12"
          alt={user?.name || "User"}
          className="w-10 h-10 rounded-xl object-cover ring-1 ring-zinc-700"
        />

        {/* TEXT AREA */}
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share something with the developer community..."
            rows={3}
            className="
              w-full
              bg-transparent
              resize-none
              text-[15px]
              text-zinc-200
              placeholder:text-zinc-600
              outline-none
              border-none
              focus:ring-0
              leading-relaxed
            "
          />

          {/* CHARACTER INFO */}
          {content.length > 0 && (
            <p className="text-[11px] text-zinc-600 text-right">
              {content.length} characters
            </p>
          )}
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px bg-zinc-800 my-4" />

      {/* BOTTOM ACTIONS */}
      <div className="flex items-center justify-between">
        
        {/* POST OPTIONS */}
        <div className="flex items-center gap-1">

          <button
            type="button"
            title="Add image"
            className="
              flex items-center gap-2
              px-3 py-2
              rounded-lg
              text-zinc-500
              hover:text-violet-400
              hover:bg-violet-500/10
              transition
            "
          >
            <Image size={18} />

            <span className="hidden md:inline text-xs">
              Image
            </span>
          </button>

          <button
            type="button"
            title="Add code"
            className="
              flex items-center gap-2
              px-3 py-2
              rounded-lg
              text-zinc-500
              hover:text-cyan-400
              hover:bg-cyan-500/10
              transition
            "
          >
            <Code2 size={18} />

            <span className="hidden md:inline text-xs">
              Code
            </span>
          </button>

          <button
            type="button"
            title="Share project"
            className="
              hidden sm:flex
              items-center gap-2
              px-3 py-2
              rounded-lg
              text-zinc-500
              hover:text-emerald-400
              hover:bg-emerald-500/10
              transition
            "
          >
            <FolderKanban size={18} />

            <span className="hidden md:inline text-xs">
              Project
            </span>
          </button>

          <button
            type="button"
            title="Create poll"
            className="
              hidden sm:flex
              items-center gap-2
              px-3 py-2
              rounded-lg
              text-zinc-500
              hover:text-orange-400
              hover:bg-orange-500/10
              transition
            "
          >
            <BarChart3 size={18} />

            <span className="hidden md:inline text-xs">
              Poll
            </span>
          </button>
        </div>

        {/* POST BUTTON */}
        <button
          onClick={handleCreatePost}
          disabled={!content.trim() || isPosting}
          className="
            flex items-center gap-2
            px-4 py-2.5
            rounded-xl
            bg-violet-600
            hover:bg-violet-500
            disabled:bg-zinc-800
            disabled:text-zinc-600
            disabled:cursor-not-allowed
            text-white
            text-sm
            font-medium
            transition
          "
        >
          {isPosting ? (
            <>
              <span
                className="
                  w-4 h-4
                  border-2
                  border-zinc-500
                  border-t-white
                  rounded-full
                  animate-spin
                "
              />

              Posting
            </>
          ) : (
            <>
              <Send size={16} />
              Post
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default CreatePost;