"use client";

import { useState } from "react";
import { createPost } from "@/lib/actions";

type Post = {
  username: string;
  title: string;
  image_url?: string;
};

export default function AddPostModal() {
  const [isOpen, setIsOpen] = useState(false);

  async function handleSubmit(formData: FormData) {
    const obj = Object.fromEntries(formData);

    console.log(obj);

    try {
      await createPost(obj as unknown as Post);
    } catch (error) {
      console.error("Errore durante la creazione!");
    }
    setIsOpen(false);
  }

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
            <h2 className="text-2xl font-bold mb-4">Crea un Post</h2>
            <form action={handleSubmit}>
              <div className="mb-6 flex flex-col">
                <input
                  type="text"
                  name="username"
                  className="mb-4"
                  placeholder="username*"
                />
                <input
                  type="text"
                  name="title"
                  className="mb-4"
                  placeholder="title*"
                />
                <input
                  type="text"
                  name="image_url"
                  className="mb-4"
                  placeholder="link for a image"
                />
              </div>

              {/* buttons */}
              <div className="flex justify-between">
                {/* add */}
                <button
                  type="submit"
                  className="w-1/2 mx-2 px-4 py-2 bg-orange-500 text-white rounded hover:cursor-pointer"
                >
                  Add
                </button>

                {/* close */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-1/2 mx-2 px-4 py-2 bg-black text-white rounded hover:cursor-pointer"
                >
                  Chiudi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
