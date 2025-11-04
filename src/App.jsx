import React, { useState } from "react";
import img1 from "./assets/img1.png";
import notes from "./assets/notes.png";

const App = () => {
  // -----------------------
  // ✅ STATE MANAGEMENT
  // -----------------------
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [tasks, setTasks] = useState([]);

  // -----------------------
  // ✅ FORM SUBMISSION HANDLER
  // -----------------------
  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !detail.trim()) {
      alert("Please enter both a title and details.");
      return;
    }

    const newNote = { id: Date.now(), title, detail };
    setTasks((prevTasks) => [...prevTasks, newNote]);

    setTitle("");
    setDetail("");
  };

  // -----------------------
  // ✅ DELETE HANDLER
  // -----------------------
  const deleteHandler = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // -----------------------
  // ✅ JSX TEMPLATE
  // -----------------------
  return (
    <div className="min-h-screen bg-black text-white flex flex-col lg:flex-row">
      {/* LEFT SECTION - FORM */}
      <form
        onSubmit={submitHandler}
        className="flex flex-col justify-between gap-6 p-10 w-full lg:w-1/2 font-medium bg-gray-900/50"
      >
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold mb-2">Add New Note</h1>

          {/* Title Input */}
          <input
            type="text"
            placeholder="Enter note title"
            className="px-5 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Details Input */}
          <textarea
            placeholder="Enter note details"
            className="px-5 py-3 border border-gray-600 rounded-lg bg-gray-800 text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="px-5 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-300 transition"
          >
            Add Note
          </button>
        </div>

        {/* Optional Image */}
        {/* 
        <img
          src={img1}
          alt="Note illustration"
          className="hidden lg:block w-2/3 mx-auto mt-10 rounded-xl border border-gray-700 shadow-lg"
        /> 
        */}
      </form>

      {/* RIGHT SECTION - NOTES DISPLAY */}
      <div className="w-full lg:w-1/2 border-l-2 border-gray-800 p-10 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6 border-b border-green-700 pb-2">
          Your Notes
        </h1>

        {/* If no notes */}
        {tasks.length === 0 ? (
          <p className="text-gray-400 italic">No notes added yet.</p>
        ) : (
          <div className="flex flex-wrap gap-5">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="text-black rounded-2xl shadow-lg p-4 min-h-[200px] w-full lg:w-[45%] hover:scale-[1.02] transition relative bg-cover bg-center flex flex-col justify-between"
                style={{ backgroundImage: `url(${notes})` }}
              >
                <div>
                  <h2 className="text-lg font-semibold border-b border-gray-300 pb-1 mb-2">
                    {task.title}
                  </h2>
                  <p className="text-sm mb-3 bg-white/80 p-2 rounded">
                    {task.detail}
                  </p>
                </div>

                {/* DELETE BUTTON (Bottom Center) */}
                <button
                  onClick={() => deleteHandler(task.id)}
                  className="mt-3 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition self-center"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
