import Trash from '../../assets/trash.svg';
import { Table } from '../index'
import { useCart } from '../../hooks/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import { ShoppingCartIcon } from '@phosphor-icons/react'
import { ButtonGoup, EmptyCart, ProductImage, TotalPrice, TrashImage } from './styles'
export function CartItems(){
const { cartProducts,
putProductInCart,
clearCart, 
decreaseProduct,
increaseProduct, 
deleteProduct } = useCart()
    return(
        <Table.Root>
            <Table.Header>
                <Table.Tr>
                    <Table.Th> </Table.Th>
                    <Table.Th>Itens</Table.Th>
                    <Table.Th>Preço</Table.Th>
                    <Table.Th>Quantidade</Table.Th>
                    <Table.Th>Total</Table.Th>
                    <Table.Th> </Table.Th>

                </Table.Tr>
            </Table.Header>

            <Table.Body>
            {cartProducts?.length  ? (
                cartProducts.map(product => (
                 <Table.Tr key={product.id}>
                <Table.Td>
                    <ProductImage src={product.url} />
                </Table.Td>

                 <Table.Td>
                     {product.name}
                 </Table.Td>
                 <Table.Td>
                     {product.currencyValue}
                 </Table.Td>
                 <Table.Td>

                    <ButtonGoup>
                        <button onClick={() => decreaseProduct(product.id)}>-</button>
                        {product.quantity}
                        <button onClick={() => increaseProduct(product.id)}>+</button>

                    </ButtonGoup>
                     
                 </Table.Td>


                 <Table.Td>
                    <TotalPrice>
                         {formatPrice(product.quantity * product.price)  }
                    </TotalPrice>
                    
                 </Table.Td>
                 <Table.Td>
                    <TrashImage src={Trash} onClick={
                        () => deleteProduct(product.id)
                    }/> 
                          
                
                    
                 </Table.Td>



                </Table.Tr>
                ))
            ) : <EmptyCart>
                <ShoppingCartIcon color="#484848" size={40} />
                <hr />
                 carrinho vazio
                </EmptyCart>}
            </Table.Body>
        </Table.Root>
    )
}

