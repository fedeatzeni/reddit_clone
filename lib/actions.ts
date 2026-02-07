"use server";

import { pool } from "./db";

export async function getPosts() {
  try {
    const result = await pool.query(
      "SELECT posts.title, users.username, posts.created_at FROM posts JOIN users ON posts.author_id = users.id;",
    );
    return result.rows; // here is the data
  } catch (error) {
    console.error("Errore durante la query:", error);
    throw new Error("Impossibile recuperare gli utenti");
  }
}
