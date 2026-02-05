import { useState } from "react";

export default function CommentSection() {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const addComment = () => {
    if (!text) return;

    setComments([
      ...comments,
      {
        id: Date.now(),
        name: "Abdelali",
        text,
        rating,
      },
    ]);
    setText("");
  };

  const average =
    comments.length > 0
      ? (
          comments.reduce((a, c) => a + c.rating, 0) / comments.length
        ).toFixed(1)
      : 0;

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2">
        Comments ⭐ Average: {average}
      </h3>

      <div className="flex gap-2 mb-3">
        <input
          className="border p-2 flex-1 rounded"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={rating}
          onChange={(e) => setRating(+e.target.value)}
        >
          {[5,4,3,2,1].map(r => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <button
          onClick={addComment}
          className="bg-sky-500 text-white px-4 rounded hover:bg-sky-600"
        >
          Add
        </button>
      </div>

      <div className="space-y-3">
        {comments.map((c) => (
          <div
            key={c.id}
            className="flex gap-3 items-start bg-slate-50 p-3 rounded animate-fade-in"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold">
              {c.name[0]}
            </div>

            <div>
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm">{c.text}</p>
              <p className="text-xs text-yellow-500">⭐ {c.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
