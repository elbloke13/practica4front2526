"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/api/api";
import { Post } from "@/app/types/post";


const PostPage = () => {
  const params = useParams();
  const id = params.id;

  const [post, setPost] = useState<Post | null>(null);
  const [comentario, setComentario] = useState("");


  const loadPost = () => {
    api.get("/api/posts/" + id)
      .then((res) => {
        setPost(res.data);
      })
      .catch((err) => {
        console.log(err.response?.data);
      });
  };

  useEffect(() => {
    loadPost();
  }, []);


const like = () => {
    api
      .post("/api/posts/" + id + "/like")
      .then(() => {
        loadPost();
      })
      .catch((err) => console.log(err.response?.data));
  };

  const retweet = () => {
    api
      .post("/api/posts/" + id + "/retweet")
      .then(() => {
        loadPost();
      })
      .catch((err) => console.log(err.response?.data));
  };

  const comentar = () => {
    if (comentario.trim() === "") {
      alert("Escribe algo");
      return;
    }

    api
      .post("/api/posts/" + id + "/comment", {
        contenido: comentario,
      })
      .then(() => {
        setComentario("");
        loadPost();
      })
      .catch((err) => console.log(err.response?.data));
  };


  if (post === null) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>Detalle del post</h1>

      <div className="post">
        <p className="postContent">{post.contenido}</p>

        <p className="postAuthor">
          Autor: {post.autor ? post.autor.username : "Sin autor"}
        </p>

        <p className="postStats">
          Fecha: {new Date(post.createdAt).toLocaleString()}
        </p>

        <p className="postStats">
          Likes: {post.likes ? post.likes.length : 0} | Retweets:{" "}
          {post.retweets ? post.retweets.length : 0}
        </p>

        <div className="postButtons">
          <button onClick={like}>Like</button>
          <button onClick={retweet}>Retweet</button>
        </div>
      </div>

      <h2>Comentarios</h2>

      {(post.comentarios || []).map((c, index: number) => (
        <div className="post" key={c._id || index}>
          <p>{c.contenido}</p>

          <p>
            Autor: {c.autor ? c.autor.username : "Sin autor"}
          </p>

          <p>
            Fecha: {new Date(c.createdAt).toLocaleString()}
          </p>
        </div>
      ))}

      <div className="caja">
        <input
          placeholder="Escribe un comentario"
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
        />

        <button onClick={comentar}>Comentar</button>
      </div>
    </div>
  );
}

export default PostPage;