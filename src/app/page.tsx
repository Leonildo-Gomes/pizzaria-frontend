
import { api } from "@/services/api";
import { cookies } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import logoImg from "../../public/logo.svg";
import styles from "./page.module.scss";
export default function Home() {

  async function handleLogin(formData: FormData) {
    "use server"
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if(email === "" || password === "") {
        console.log("Preencha todos os campos");
        return;
    }
    console.log(email, password);
    try {
      const response = await api.post("/session", {
         email: email,
         password: password
     })
     console.log(response.data);
     
     if(response.data.auth.token === null) {
        return;
     }
      
      const expressTime= 60 * 60 * 24 * 30* 1000;
      const cookieStore = await cookies();
      cookieStore.set("session", response.data.auth.token,{
        maxAge: expressTime,
        secure:process.env.NODE_ENV === "production",
        httpOnly: false
     });

        
    }catch (error) {
        console.log(error);
        return;
    }
    redirect("/dashboard")
  }
  return (
    <>
      <div className={styles.containerCenter}>
        <Image 
          src={logoImg} 
          alt="logo da pizzaria" 
        />

        <section className={styles.login}>
          <form action={handleLogin}>
            <input 
              type="email" 
              required
              placeholder="Digite seu email"
              name="email"
              className={styles.input}
            /> 
            <input 
              type="password"
              required
              placeholder="************"
              name="password"
              className={styles.input}
            />
            <button type="submit" className={styles.button}>
              Entrar
            </button>
          </form>
          <Link href="/signup" className={styles.text}>
            Ainda não possui uma conta? Cadastre-se
          </Link>
        </section>
      </div>
     
     
    </>
  );
}
