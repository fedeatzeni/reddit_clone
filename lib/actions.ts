"use server";

import { pool } from "./db";
import { revalidatePath } from "next/cache";

type Post = {
  username: string;
  title: string;
  image_url?: string;
};

export async function getPosts() {
  try {
    const result = await pool.query(
      "SELECT posts.title, posts.image_url, users.username, posts.created_at FROM posts JOIN users ON posts.author_id = users.id;",
    );
    return result.rows; // here is the data
  } catch (error) {
    console.error("Error in the query:", error);
    throw new Error("Impossibile recuperare gli utenti");
  }
}

export async function createUser(username: string) {
  try {
    const query = `
      INSERT INTO users (username, email, password_hash) 
      VALUES ($1, $2, $3)
      RETURNING *; 
    `;
    // username = username.toLowerCase()
    const values = [username, `${username}@email.com`, username];

    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error("Error in the query:", error);
    throw new Error("Impossibile creare l'utente");
  }
}

export async function createPost(post: Post) {
  const { username, title, image_url } = post;

  let userResult = await pool.query(
    "SELECT id FROM users WHERE username = $1",
    [username],
  );
  let userId;

  if (userResult.rows.length === 0) {
    const newUser = await createUser(username);
    userId = newUser.id;
  } else {
    userId = userResult.rows[0].id;
  }

  try {
    const query = `
      INSERT INTO posts (title, content, image_url, author_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [title, "", image_url, userId];

    const result = await pool.query(query, values);
    revalidatePath("/");
    return result.rows[0];
  } catch (error) {
    console.error("Errore creazione post:", error);
    throw error;
  }
}
