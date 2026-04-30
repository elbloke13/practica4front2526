"use client";
import { useRouter } from "next/navigation";

const Cabecera = () => {

  const router = useRouter();


  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("userId");

    document.cookie = "token=; path=/; max-age=0";
    document.cookie = "userId=; path=/; max-age=0";

    router.push("/login");
  }


  return (
    <div className="header">

      <button onClick={() => router.push("/")}>Home</button>

      <button onClick={() => router.push("/profile/me")}>My profile</button>

      <button onClick={logout}>Salir</button>
      
    </div>
  );
}

export default Cabecera;