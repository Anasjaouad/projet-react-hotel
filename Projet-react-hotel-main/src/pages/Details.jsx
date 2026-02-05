import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useState } from "react";

export default function Details() {
  const { id } = useParams();
  const logements = useSelector((state) => state.logements.list);
  const logement = logements.find((l) => l.id === parseInt(id));

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  // COMMENTS STATE
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const [rating, setRating] = useState(5);

  if (!logement) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Logement not found.</p>
      </div>
    );
  }

  const handleBook = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Please fill all fields");

    setShowModal(false);
    setSuccess(true);

    setName("");
    setEmail("");
    setMessage("");

    setTimeout(() => setSuccess(false), 3000);
  };

  const addComment = () => {
    if (!commentText) return;

    setComments([
      ...comments,
      {
        id: Date.now(),
        user: name || "Guest",
        text: commentText,
        rating,
      },
    ]);

    setCommentText("");
    setRating(5);
  };

  const averageRating =
    comments.length > 0
      ? (
          comments.reduce((acc, c) => acc + c.rating, 0) / comments.length
        ).toFixed(1)
      : "No ratings";

  return (
    <div className="max-w-5xl mx-auto py-10 relative">
      {/* Success toast */}
      {success && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg">
          Booking successful!
        </div>
      )}

      <Link
        to="/listings"
        className="text-accent font-medium hover:underline mb-4 inline-block"
      >
        ← Back to Listings
      </Link>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Image */}
        <div className="h-80 overflow-hidden">
          <img
            src={logement.image}
            alt={logement.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Info */}
        <div className="p-6">
          <h1 className="text-3xl font-bold text-primary mb-2">
            {logement.title}
          </h1>
          <p className="text-gray-500 mb-2">{logement.city}</p>

          <p className="text-yellow-500 mb-4">
            ⭐ Average Rating: {averageRating}
          </p>

          <div className="flex justify-between mb-4">
            <span className="text-accent font-semibold text-lg">
              {logement.price} MAD / night
            </span>
            <span className="text-gray-600">{logement.guests} guests</span>
          </div>

          <p className="text-gray-600 mb-6">
            This is a detailed description of the logement.
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="bg-accent text-primary px-6 py-2 rounded-xl font-semibold hover:bg-sky-300 transition"
          >
            Book Now
          </button>
        </div>

        {/* COMMENTS SECTION */}
        <div className="border-t p-6">
          <h2 className="text-xl font-bold mb-4">Reviews</h2>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="flex-1 border px-4 py-2 rounded-lg"
            />
            <select
              value={rating}
              onChange={(e) => setRating(+e.target.value)}
              className="border px-2 rounded-lg"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  ⭐ {r}
                </option>
              ))}
            </select>
            <button
              onClick={addComment}
              className="bg-accent px-4 rounded-lg font-semibold"
            >
              Add
            </button>
          </div>

          <div className="space-y-3">
            {comments.map((c) => (
              <div
                key={c.id}
                className="flex gap-3 bg-slate-50 p-3 rounded-lg animate-fade-in"
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center font-bold">
                  {c.user[0]}
                </div>

                <div>
                  <p className="font-semibold">{c.user}</p>
                  <p className="text-sm text-gray-600">{c.text}</p>
                  <p className="text-yellow-500 text-xs">⭐ {c.rating}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOOKING MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">
              Book {logement.title}
            </h2>

            <form className="space-y-4" onSubmit={handleBook}>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
              />
              <textarea
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg"
              />

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="border px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-accent px-6 py-2 rounded-lg font-semibold"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
