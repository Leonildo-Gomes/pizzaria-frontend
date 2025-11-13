import { api } from "../../../services/api";
import { Form } from "./components/form";

import { getCookieServer } from '@/lib/cookieServer';
export default async function Product() {
    
    const tokenCookie = await getCookieServer();
    const response = await api.get('/category', {
        headers: {
            Authorization: `Bearer ${tokenCookie}`
        }
    })
    return (
        <>
            <Form categories={response.data}/>
        </>
    );
}