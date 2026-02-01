import { createBrowserRouter, Route, Routes } from "react-router-dom";
import { Register, Home, Menu, Cart, Login, CompletePayment, Checkout, Order , NewProduct, EditProduct, Products } from "../containers";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { UserLayout } from "../Layouts/UserLayout";
import { AdminLayout } from "../Layouts/AdminLayout";
import { NewCategory } from "../containers/Admin/NewCategory";
import { Categories } from "../containers/Admin/category";
import { PaymentPix } from "../containers/payment-pix";


export function Router() {
  return (
    <Routes>

    
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="cardapio" element={<Menu />} />
        <Route path="carrinho" element={<Cart />} />
        <Route path="payment-pix" element={<PaymentPix />} />
        <Route path="checkout" element={<Checkout />} />
        <Route
          path="create-payment-intent"
          element={<CompletePayment />}
        />
      </Route>

    
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="/admin/pedidos" element={<Order />} />
        <Route path="/admin/novo-produto" element={<NewProduct />} />
        <Route path="/admin/editar-produto" element={<EditProduct />} />
        <Route path="/admin/produtos" element={<Products />} />
        <Route path="/admin/nova-categoria" element={<NewCategory />} />
        <Route path="/admin/categorias" element={<Categories />} />
      </Route>

   
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />

    </Routes>
  );
}





