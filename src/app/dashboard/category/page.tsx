import { getCookieServer } from '@/lib/cookieServer';
import { redirect } from "next/navigation";
import { api } from '../../../services/api';
import { Button } from "../components/button";
import styles from "./styles.module.scss";
export default async function Category() {
    async function handleRegisterCategory(formData: FormData) {
        "use server"
        const name = formData.get("name") as string;
        const tokenCookie = await getCookieServer();
        if(!name) return;
        
        try{
           const response = await api.post("/category", {name},{
                headers: {
                    Authorization: `Bearer ${tokenCookie}`
                }
            });
            console.log(response.data);
        }catch (error) {
            console.log(error);
            return;
            
        }  
        redirect("/dashboard");
    }
    return (
        <main className={styles.container}>
            <h1>Nova Categoria</h1>
            <form action={handleRegisterCategory} className={styles.form}>
                <input 
                    type="text" 
                    name="name"
                    placeholder="Digite o nome da categoria..." 
                    required
                    className={styles.input}
                />
                <Button  name="Cadastrar"/>
                
            </form>
        </main>
    );
}