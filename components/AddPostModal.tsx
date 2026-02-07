"use client";

import { useState } from "react";

export default function AddPostModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-orange-500 text-white rounded hover:cursor-pointer"
      >
        Create!!
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white p-6 rounded-lg max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* body */}
            <h2 className="text-2xl font-bold mb-4">Titolo</h2>
            <p className="mb-6">
              <form className="flex flex-col">
                <input type="text" className="mb-4" placeholder="username*" />
                <input type="text" className="mb-4" placeholder="title*" />
                <input
                  type="text"
                  className="mb-4"
                  placeholder="link for a image"
                />
              </form>
            </p>

            {/* buttons */}
            <div className="flex justify-between">
              {/* add */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-1/2 mx-2 px-4 py-2 bg-orange-500 text-white rounded hover:cursor-pointer"
              >
                Add
              </button>

              {/* close */}
              <button
                onClick={() => setIsOpen(false)}
                className="w-1/2 mx-2 px-4 py-2 bg-black text-white rounded hover:cursor-pointer"
              >
                Chiudi
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
