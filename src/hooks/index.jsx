 import { UseProvider } from "./UserContext";
 import { CartProvider } from "./CartContext";
 
 const AppProvider = ({children}) => {
    return (
     <UseProvider>
      <CartProvider>
         { children }
      </CartProvider>
    </UseProvider>
    )



 }

 export default AppProvider;