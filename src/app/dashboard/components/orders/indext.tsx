"use client";
import { OrderProps } from '@/lib/order.types';
import { OrderContext } from '@/providers/order';
import { RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { use } from 'react';
import { toast } from 'sonner';
import { ModalOrders } from '../modal';
import styles from "./styles.module.scss";

interface Props {
   orders: OrderProps[] ;
}

export function Orders({orders}: Props) {
    const { isOpen, onRequestOpen } = use(OrderContext);
    const router = useRouter();
    async function handleDetailOrder(orderId: string) {
       await onRequestOpen(orderId);
    }
    function handleRefresh(){
        router.refresh();
        toast.success("Pedidos atualizados com sucesso");

    }
    return (
        <>           
            <main className={styles.container}>
                <section className={styles.containerHeader}>
                    <h1>Pedidos</h1>
                    <button onClick={handleRefresh}>
                        <RefreshCw size={24}  color='#3fffa3'/>
                    </button>
                </section>
            
                <section className={styles.listOrders}>
                    {orders.length === 0 && (
                        <span className={styles.emptyItem}>
                            Nenhum pedido aberto foi encontrado...
                        </span>
                    )}
                    {orders.map((order) => (
                        <button className={styles.orderItem} key={order.id} onClick={() => handleDetailOrder(order.id)}>   
                            <div className={styles.tag}></div>
                            <span>Mesa {order.table}</span>
                        </button>
                    ))}
                </section>
            </main>
            {isOpen && <ModalOrders />}
             
        </>
    );
}