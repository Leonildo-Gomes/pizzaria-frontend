"use client";

import { getCookieClient } from '@/lib/cookieClient';
import { api } from '@/services/api';
import { useRouter } from 'next/navigation';
import { createContext, ReactNode, useState } from "react";
import { toast } from 'sonner';
export interface OrderItemProps {
    id: string;
    amount: number;
    created_at: string;
    order_id: string;
    product_id: string;
    product: {
        id: string;
        name: string;
        price: string;
        description: string;
        banner: string;
        category_id: string;
    };
    order: {
        id: string;
        table: number;
        name: string | null;
        status: boolean;
        draft: boolean;
    };
}
type OrderContextData = {
    isOpen: boolean;
    onRequestOpen: (orderId: string) => Promise<void>;
    onRequestClose: () => void;
    order: OrderItemProps[];
    finishOrder: (orderId: string) => Promise<void>;
}

type OrderProviderProps = {
    children: ReactNode;
}

export const OrderContext = createContext({} as OrderContextData);


export function OrderProvider({ children }: OrderProviderProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [order, setOrder] = useState<OrderItemProps[]>([]);
    const router = useRouter();
    async function onRequestOpen( orderId: string) {
       
        try {
            const token =  await getCookieClient();
            const response = await api.get("/order/detail",{
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    order_id: orderId
                }
        });
            setOrder(response.data);
        } catch (error) {
            console.log(error);
        }
        
        setIsOpen(true);
    }
    function onRequestClose() {
        setIsOpen(false);
    }

    async function finishOrder(orderId: string) {
        try{
            const data= {
                order_id: orderId
            }
            const token = await getCookieClient();
            const response = await api.put("/order/finish",data,{
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    order_id: orderId
                }
            })
            console.log(response.data);
            if(response.status === 200) {
                toast.success("Pedido finalizado com sucesso");
                router.refresh();
                setIsOpen(false);
            }
            
            
        }catch (error) {
            console.log(error);
            toast.error("Erro ao finalizar pedido");
            return;
        }
        
        
    }
    return (
        <OrderContext.Provider value={{ isOpen, onRequestOpen, onRequestClose, order , finishOrder}}>
            {children}
        </OrderContext.Provider>
    );
}
