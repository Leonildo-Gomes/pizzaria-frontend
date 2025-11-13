import { getCookieServer } from "@/lib/cookieServer";
import { OrderProps } from "@/lib/order.types";
import { api } from "@/services/api";
import { Orders } from "./components/orders/indext";

async function getOrders() : Promise<OrderProps[] | []> {
    try {
        const tokenCookie = await getCookieServer();
        const response = await api.get("/orders",{
            headers: {
                Authorization: `Bearer ${tokenCookie}`
            }
        });
        return response.data || [];
        
    }catch (error) {
        console.log(error);
        return [];
    }
    
}
export default async function Dashboard() {
    const orders = await getOrders();
    console.log(orders);
   
    return (
        <>
            <Orders orders={orders} />
        </>
    );
}