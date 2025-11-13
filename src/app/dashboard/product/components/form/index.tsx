"use client"
import { getCookieClient } from '@/lib/cookieClient';
import { api } from "@/services/api";
import { UploadCloud } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { ChangeEvent, useState } from "react";
import { toast } from 'sonner';
import { Button } from "../../../components/button";
import styles from "./styles.module.scss";
interface CategoryProps {
    id: string,
    name: string
}
interface FormProps {
    categories: CategoryProps[]
}
export function Form( {categories}: FormProps) {
    const [previewImage, setPreviewImage] = useState('');
    const [image, setImage] = useState<File>();
    const router = useRouter();
    function handleFile( event: ChangeEvent<HTMLInputElement>) {
        if(event.target.files && event.target.files[0]) {
            const image = event.target.files[0];
            if(image.type !== "image/png" && image.type !== "image/jpeg") {
                toast.warning("Formato  da imagem inválido");
                return;
            }
            const previewURL = URL.createObjectURL(image);
            setPreviewImage(previewURL);
            setImage(image);
        }
            
    }
    async function handleRegisterProduct( formData: FormData) {
        const name = formData.get("name") as string;
        const price = formData.get("price") as string;
        const description = formData.get("description") as string;
        const category = formData.get("category") as string;

        if(!name || !price || !description || !category || !image) {
            toast.warning("Preencha todos os campos");
            return;
        }
        console.log(name, price, description, category);
        const data = new FormData();
        data.append("name", name);
        data.append("price", price);
        data.append("description", description);
        data.append("category_id", category);
        data.append("file", image);
        console.log(data);
        const token = await getCookieClient();
        try {
            const response = await api.post("/product", data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success("Produto cadastrado com sucesso");
            router.replace("/dashboard");
        } catch (error) {
            console.log(error);
            toast.error("Erro ao cadastrar produto");
        }
        
        

    }

    return (
        <main className={styles.container}>
            <h1>Novo Produto</h1>
            <form action={handleRegisterProduct} className={styles.form}>
                <label htmlFor="" className={styles.labelFile}>
                    <span>
                        <UploadCloud size={30} color="#fff" />
                        
                    </span>
                    <input 
                        type="file" 
                        accept="image/png, image/jpeg"
                        required
                        onChange={handleFile}
                    />
                    {
                        previewImage && (
                            <Image 
                                src={previewImage} 
                                alt=" imagem do preview"
                                className={styles.preview}
                                fill={true}
                                quality={100}
                                priority={true}
                            />
                        )
                    }
                </label>

                <select name="category" id="">
                    <option value="">-- Selecione uma categoria -- </option>
                   {categories.map((category, index) => (
                        <React.Fragment key={index}>
                            <option value={category.id}>{category.name}</option>
                        </React.Fragment>
                 ))}
                </select>
                <input  
                    type="text"
                    name="name"
                    placeholder="Nome do produto..."
                    required
                    className={styles.input}
                />
                 <input  
                    type="text"
                    name="price"
                    placeholder="Preco do produto..."
                    required
                    className={styles.input}
                />
                <textarea
                    name="description"
                    placeholder="Descrição do produto..."
                    required
                    className={styles.input}
                >

                </textarea>
                <Button name="Cadastrar" />

            </form>
        </main>
    );
}