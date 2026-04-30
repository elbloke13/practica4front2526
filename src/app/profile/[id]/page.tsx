"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/api/api";
import PostCard from "@/app/components/PostCard";
import Paginacion from "@/app/components/Paginacion";

const ProfilePage = () => {
  const params = useParams();
  const id = params.id as string;

  const [user, setUser] = useState<any>(null);
  const [userPosts, setUserPosts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const loadProfile = () => {
    setLoading(true);

    const endpoint =
      id === "me" ? "/api/users/me" : "/api/users/" + id + "/profile";

    api
      .get(endpoint)
      .then((res) => {
        const usuario = res.data.user || res.data.usuario || res.data;
        setUser(usuario);

        const posts =
          res.data.posts ||
          res.data.publicaciones ||
          usuario.posts ||
          usuario.publicaciones ||
          [];

        setUserPosts(Array.isArray(posts) ? posts : []);
      })
      .catch((err) => {
        alert(
          "Error al cargar el perfil: " +
            (err.response?.data?.message || err.message)
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    loadProfile();
  }, [id, page]);

  const follow = () => {
    if (id === "me") {
      return;
    }

    api
      .post("/api/users/" + id + "/follow")
      .then(() => {
        loadProfile();
      })
      .catch((err) => {
        console.log(err.response?.data);
        alert("Error al seguir o dejar de seguir");
      });
  };

  if (loading) {
    return <h1>Loading profile...</h1>;
  }

  if (!user) {
    return <h1>User not found</h1>;
  }

  const seguidores =
    user.followersCount ||
    user.followers?.length ||
    user.seguidores?.length ||
    0;

  const siguiendo =
    user.followingCount ||
    user.following?.length ||
    user.seguidos?.length ||
    0;

  return (
    <div>
      <h1>Perfil</h1>

      <div className="caja">
        <p>
          Usuario: {user.username || user.nombre || user.email || "Sin nombre"}
        </p>

        <p>Bio: {user.bio || "Sin bio"}</p>

        <p>Seguidores: {seguidores}</p>

        <p>Siguiendo: {siguiendo}</p>

        {id !== "me" && (
          <button onClick={follow}>Seguir / Dejar de seguir</button>
        )}
      </div>

      <h2>Posts del usuario</h2>

      {userPosts.length === 0 && <p>No hay posts de este usuario</p>}

      {userPosts.map((post, index) => (
        <PostCard key={post._id || index} post={post} />
      ))}

      <Paginacion pagina={page} setPagina={setPage} />
    </div>
  );
};

export default ProfilePage;