import { useState } from "react";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles.css";
import { useCart } from "../../../hooks/CartContext";
import { api } from "../../../services/api.js";
import { toast } from "react-toastify";

export function CheckoutForm() {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const { cartProducts, clearCart } = useCart();

  const location = useLocation();
  const dpmCheckerLink = location.state?.dpmCheckerLink;

  const address = location.state?.address || "";
  const deliveryTax = location.state?.deliveryTax ?? 0;
  const km = location.state?.km ?? null;
  const etaMinutes = location.state?.etaMinutes ?? null;

  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const paymentElementOptions = { layout: "accordion" };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    if (!stripe || !elements) {
      toast.error("Stripe ainda não carregou. Tente novamente.", { theme: "dark" });
      return;
    }

   
    if (!address || address.trim().length < 8) {
      toast.error("Endereço não informado. Volte ao carrinho e preencha o endereço.", {
        theme: "dark",
      });
      navigate("/carrinho");
      return;
    }

    setIsLoading(true);
    setMessage(null);

    try {
  
      const result = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
      });


      if (result.error) {
        setMessage(result.error.message);
        toast.error(result.error.message, { theme: "dark" });
        return;
      }

      const paymentIntent = result.paymentIntent;


      if (!paymentIntent) {
        toast.info("Pagamento em processamento…", { theme: "dark" });
        return;
      }

  
      if (paymentIntent.status === "succeeded") {
        const products = cartProducts.map((product) => ({
          id: product.id,
          quantity: product.quantity,
          price: product.price,
        }));


        const resp = await api.post(
          "/orders",
          { products, address, deliveryTax, km, etaMinutes },
          { validateStatus: () => true }
        );

        if (resp.status === 200 || resp.status === 201) {
          clearCart();
          toast.success("Pedido realizado com sucesso! ✅", { theme: "dark" });

          navigate("/create-payment-intent", {
            state: {
              status: paymentIntent.status,
              intentId: paymentIntent.id,
              clientSecret: paymentIntent.client_secret, 
            },
          });

          return;
        }

        const backendMsg =
          resp.data?.error?.[0] ||
          resp.data?.message ||
          "Falha ao salvar o pedido.";

        toast.error(backendMsg, { theme: "dark" });
        return;
      }

      toast.info(`Pagamento: ${paymentIntent.status}`, { theme: "dark" });


      navigate("/create-payment-intent", {
        state: {
          status: paymentIntent.status,
          intentId: paymentIntent.id,
          clientSecret: paymentIntent.client_secret,
        },
      });
    } catch (err) {
      const msg =
        err?.response?.data?.error?.[0] ||
        err?.response?.data?.message ||
        err?.message ||
        "Falha no sistema! Tente novamente.";

      toast.error(msg, { theme: "dark" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <form id="payment-form" onSubmit={handleSubmit}>
        <PaymentElement id="payment-element" options={paymentElementOptions} />

        <button
          disabled={isLoading || !stripe || !elements}
          id="submit"
          className="button"
          type="submit"
        >
          <span id="button-text">
            {isLoading ? <div className="spinner" id="spinner"></div> : "Pagar"}
          </span>
        </button>

        {message && <div id="payment-message">{message}</div>}
      </form>

      {!!dpmCheckerLink && (
        <div id="dpm-annotation">
          <p>
            Payment methods are dynamically displayed based on customer location, order amount, and currency.&nbsp;
            <a
              href={dpmCheckerLink}
              target="_blank"
              rel="noopener noreferrer"
              id="dpm-integration-checker"
            >
              Preview payment methods by transaction
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
