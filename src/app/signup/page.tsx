
import { api } from "@/services/api";
import Image from "next/image";
import Link from "next/link";
import logoImg from "../../../public/logo.svg";
import styles from "../page.module.scss";

import { redirect } from "next/navigation";
export default function SignUp() {


    async function handleRegister(formData: FormData) {
       "use server" 

       const name = formData.get("name") as string;
       const email = formData.get("email") as string;
       const password = formData.get("password") as string;

       if(email === "" || name === "" || password === "") {
            console.log("Preencha todos os campos");
            return;
       }
       console.log(name, email, password);
       try {
         await api.post("/users", {
            name,
            email,
            password
        })
        redirect("/")
           
       }catch (error) {
           console.log(error);
       }

    }
    return (
        <>
            <div className={styles.containerCenter}>
                <Image 
                src={logoImg} 
                alt="logo da pizzaria" 
                />

                <section className={styles.login}>
                    <h2>Cadastre-se</h2>
                    <form action={handleRegister}>
                        <input 
                            type="text" 
                            required
                            placeholder="Digite seu nome"
                            name="name"
                            className={styles.input}
                        /> 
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
                            Cadastrar
                        </button>
                    </form>
                    <Link href="/" className={styles.text}>
                       já possui uma conta? Entrar 
                    </Link>
                </section>
            </div>
        </>
    )
}