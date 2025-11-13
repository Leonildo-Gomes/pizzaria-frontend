import { OrderItemProps } from "@/providers/order";


export function calculateTotal(orders: OrderItemProps[]) {
    let total = 0;
   
    return orders.reduce((total, item) => {
        const itemtotal = parseFloat(item.product.price) * item.amount;
        return total+itemtotal;
    }, 0);
}