"use client"
import { deleteCookie } from "cookies-next";
import { LogOutIcon } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from 'sonner';
import logoImg from "../../../../../public/logo.svg";
import styles from "./styles.module.scss";


export function Header() {
    const router = useRouter();// so pode usado em componentes client
    async function handleLogOut() {
        deleteCookie("session", { path: "/" });
        toast.success("Deslogado com sucesso");
        router.replace("/");
    }
    return (
        <header className={styles.headerContainer}>
            <div className={styles.headerContent}>
                <Link href="/dashboard">
                    <Image 
                        src={logoImg} 
                        alt="logo sujeito pizza" 
                        width={190}
                        height={60}
                        priority={true}
                        quality={100}
                    />
                </Link>
                <nav >
                <Link href="/dashboard/category">
                    Categoria
                </Link>
                <Link href="/dashboard/product">
                    Produto
                </Link>
                <form action={handleLogOut}>
                    <button type='submit'>
                        <LogOutIcon size={24} color='#FFF' />
                    </button>
                </form>

            </nav>
            </div>
            
    </header>
    );
}