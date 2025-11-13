"use client"
import { calculateTotal } from "@/lib/helper";
import { OrderContext } from "@/providers/order";
import { X } from "lucide-react";
import { use } from "react";
import styles from "./styles.module.scss";
export function ModalOrders() {
    const { onRequestClose , order, finishOrder} = use(OrderContext);

    async function handleFinishOrder(){
        await finishOrder(order[0].order.id);
        
    }
    return (
        <dialog className={styles.dialogContainer}>
           <section className={styles.dialogContent}>
               <button className={styles.closeButton} onClick={onRequestClose}>
                   <X size={24}  color='#FF3F4B'/>
               </button>
               <article className={styles.container}>
                   <h2>Detalhes do Pedido</h2>
                   <span className={styles.table}> 
                        Mesa <b>{order[0].order.table}</b> 
                   </span>
                   {order[0].order?.name && (
                       <span className={styles.name}> 
                           <b>{order[0].order.name}</b> 
                       </span>
                   )}
                   {order.map((item) => (
                       <section className={styles.item} key={item.id}>
                            {
                           /* <img src={`http://localhost:3333/files/${item.product.banner}`} 
                                alt={item.product.name} 
                                width={96}
                                height={96}
                            />*/
                            }
                            <span>Qtd: {item.amount} - <b>{item.product.name} - R$ {parseFloat(item.product.price) * item.amount}</b></span>
                            <span className={styles.description}>{item.product.description}</span>
                       </section>
                   ))}

                   <span className={styles.total}>
                        Valor Total: <b>R$ {calculateTotal(order)}</b>
                   </span>
                   
                   <button className={styles.buttonOrder} onClick={handleFinishOrder}>
                        Concluir Pedido
                   </button>
               </article>

           </section>
        </dialog>
    );
}