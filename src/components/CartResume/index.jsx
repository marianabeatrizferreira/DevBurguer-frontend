import { Button } from "../Button";
import {
  Container,
  Wrapper,
  Row,
  Label,
  Value,
  TotalRow,
  Input,
  PaymentRow,
  PaymentLabel,
  SelectWrapper,
  selectStyles,
} from "./styles";

import Select from "react-select";
import { toast } from "react-toastify";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "../../hooks/CartContext.jsx";
import { api } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice.js";
import { useNavigate } from "react-router-dom";

export function CartResume() {
  const navigate = useNavigate();
  const { cartProducts, clearCart } = useCart(); 

  const boxRef = useRef(null);

  const [address, setAddress] = useState("");


  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);


  const [deliveryTax, setDeliveryTax] = useState(0);
  const [km, setKm] = useState(null);
  const [etaMinutes, setEtaMinutes] = useState(null);
  const [deliveryError, setDeliveryError] = useState("");
  const [isCalculatingDelivery, setIsCalculatingDelivery] = useState(false);

  const [showDeliveryError, setShowDeliveryError] = useState(false);

  const paymentOptions = [
    { value: "card", label: "Cartão" },
    { value: "pix", label: "Pix" },
    { value: "cash", label: "Na entrega" },
  ];
  const [paymentMethod, setPaymentMethod] = useState(null); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  const itemsTotal = useMemo(() => {
    return cartProducts.reduce((acc, p) => acc + p.price * p.quantity, 0);
  }, [cartProducts]);

  const finalTotal = useMemo(() => {
    return itemsTotal + deliveryTax;
  }, [itemsTotal, deliveryTax]);


  useEffect(() => {
    const onDown = (e) => {
      if (!boxRef.current) return;
      if (!boxRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);


  useEffect(() => {
    const q = address.trim();

    setShowDeliveryError(false);
    setDeliveryError("");

    if (q.length < 4) {
      setSuggestions([]);
      setLoadingSuggestions(false);
      setIsDropdownOpen(false);
      return;
    }

    let cancelled = false;

    const t = setTimeout(async () => {
      try {
        setLoadingSuggestions(true);

        const { data } = await api.get(
          `/address-suggestions?q=${encodeURIComponent(q)}`
        );

        if (cancelled) return;

        const list = data?.suggestions || [];
        setSuggestions(list);
        setIsDropdownOpen(list.length > 0);
      } catch (err) {
        if (cancelled) return;
        console.log(
          "autocomplete error:",
          err?.response?.status,
          err?.response?.data || err
        );
        setSuggestions([]);
        setIsDropdownOpen(false);
      } finally {
        if (!cancelled) setLoadingSuggestions(false);
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [address]);

  const handleCalculateDelivery = async () => {
    const a = address.trim();

    setShowDeliveryError(true);
    setDeliveryError("");

    if (a.length < 12) {
      setDeliveryTax(0);
      setKm(null);
      setEtaMinutes(null);
      setDeliveryError("Digite um endereço completo (rua, número e cidade).");
      return;
    }

    try {
      setIsCalculatingDelivery(true);

      const normalized = `${a}, Brasil`;

      const { data } = await api.post("/delivery-tax", { address: normalized });

      setDeliveryTax(data.deliveryTax);
      setKm(data.km);
      setEtaMinutes(data.etaMinutes);

      setDeliveryError("");
    } catch (err) {
      setDeliveryTax(0);
      setKm(null);
      setEtaMinutes(null);

      setDeliveryError(
        err?.response?.data?.message ||
          "Não foi possível calcular a entrega. Confira o endereço."
      );
    } finally {
      setIsCalculatingDelivery(false);
    }
  };

  const validateBeforeSubmit = () => {
    const a = address.trim();

    if (!paymentMethod) {
      toast.error("Escolha a forma de pagamento.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
      return false;
    }

    if (!a) {
      toast.error("Digite o endereço de entrega.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
      return false;
    }

    if (isCalculatingDelivery) {
      toast.info("Calculando a entrega… só um segundo.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
      return false;
    }

    if (deliveryTax === 0) {
      toast.info("Clique em “Calcular entrega” antes de finalizar.", {
        position: "bottom-right",
        autoClose: 2500,
        theme: "dark",
      });
      return false;
    }

    if (deliveryError) {
      toast.error(deliveryError, {
        position: "bottom-right",
        autoClose: 2500,
        theme: "dark",
      });
      return false;
    }

    if (cartProducts.length === 0) {
      toast.info("Seu carrinho está vazio.", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "dark",
      });
      return false;
    }

    return true;
  };

  const buildProductsPayload = () =>
    cartProducts.map((p) => ({
      id: p.id,
      quantity: p.quantity,
      price: p.price,
    }));

  const submitOrder = async () => {
    if (!validateBeforeSubmit()) return;

    const a = address.trim();
    const products = buildProductsPayload();

    try {
      setIsSubmitting(true);

    
      if (paymentMethod.value === "card") {
        const { data } = await api.post("/create-payment-intent", {
          products,
          address: a,
          deliveryTax,
          km,
          etaMinutes,
        });

        const clientSecret = data.clientSecret || data.client_secret;

        if (!clientSecret) {
          toast.error("Não recebi o clientSecret do pagamento.", {
            position: "bottom-right",
            autoClose: 2500,
            theme: "dark",
          });
          return;
        }

        navigate("/checkout", {
          state: {
            clientSecret,
            address: a,
            deliveryTax,
            km,
            etaMinutes,
            dpmCheckerLink: data.dpmCheckerLink,
          },
        });

        return;
      }

 if (paymentMethod.value === "pix") {
  const total = Number(finalTotal);

  console.log("PIX PAYLOAD:", {
    products,
    address: a,
    deliveryTax,
    km,
    etaMinutes,
    total,
  });

  const { data } = await api.post("/create-pix-payment", {
    products,
    address: a,
    deliveryTax,
    km,
    etaMinutes,
    total,
  });

  navigate("/payment-pix", {
    state: {
      address: a,
      deliveryTax,
      km,
      etaMinutes,
      total,
      pix: data,
    },
  });

  return;
}


      if (paymentMethod.value === "cash") {
        const { data } = await api.post("/orders", {
          products,
          address: a,
          deliveryTax,
          km,
          etaMinutes,
          paymentMethod: "cash",
          total: finalTotal,
        });

        clearCart?.();
        toast.success("Pedido confirmado! Pagamento na entrega.", {
          position: "bottom-right",
          autoClose: 2200,
          theme: "dark",
        });

        navigate("/", {
          state: { order: data, address: a, total: finalTotal },
        });

        return;
      }
    } catch (err) {
      console.log("submitOrder error:", err?.response?.data || err);
      toast.error(
        err?.response?.data?.message || "Erro, tente novamente!",
        {
          position: "bottom-right",
          autoClose: 2000,
          theme: "dark",
        }
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Wrapper>
      <Container>
        <h2 className="title">Resumo do Pedido</h2>

        <Row>
          <Label>Itens</Label>
          <Value>{formatPrice(itemsTotal)}</Value>
        </Row>

        <Row>
          <Label>Taxa de Entrega</Label>
          <Value>{formatPrice(deliveryTax)}</Value>
        </Row>

        <TotalRow>
          <Label>Total</Label>
          <Value>{formatPrice(finalTotal)}</Value>
        </TotalRow>

        {isCalculatingDelivery && (
          <Row>
            <Label style={{ opacity: 0.7 }}>Entrega</Label>
            <Value style={{ opacity: 0.7 }}>Calculando…</Value>
          </Row>
        )}

        {!deliveryError && km != null && (
          <Row>
            <Label style={{ opacity: 0.7 }}>Distância</Label>
            <Value style={{ opacity: 0.8 }}>{km} km</Value>
          </Row>
        )}

        {!deliveryError && etaMinutes != null && (
          <Row>
            <Label style={{ opacity: 0.7 }}>Tempo</Label>
            <Value style={{ opacity: 0.8 }}>~{etaMinutes} min</Value>
          </Row>
        )}

        {showDeliveryError && !isCalculatingDelivery && !!deliveryError && (
          <div
            style={{
              marginTop: 8,
              padding: "10px 12px",
              background: "#fff1f1",
              border: "1px solid #ffb3b3",
              borderRadius: 8,
              color: "#c0392b",
              fontSize: 14,
              lineHeight: "1.4",
              textAlign: "center",
              wordBreak: "normal",
              whiteSpace: "normal",
            }}
          >
            {deliveryError}
          </div>
        )}
      </Container>

  
      <div
        ref={boxRef}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <label htmlFor="address">Endereço de entrega</label>

        <Input
          id="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onFocus={() => {
            if (suggestions.length > 0) setIsDropdownOpen(true);
          }}
          placeholder="Digite sua rua e número"
          autoComplete="off"
        />

        <small style={{ opacity: 0.7 }}>
          Dica: escolha um endereço da lista pra evitar erro
        </small>

        {loadingSuggestions && (
          <small style={{ opacity: 0.7 }}>Buscando endereços…</small>
        )}

        {isDropdownOpen && suggestions.length > 0 && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: 8,
              marginTop: 6,
              zIndex: 999,
              overflow: "hidden",
              maxHeight: 260,
              overflowY: "auto",
            }}
          >
            {suggestions.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setAddress(s.label);
                  setSuggestions([]);
                  setIsDropdownOpen(false);
                  setShowDeliveryError(false);
                  setDeliveryError("");
                }}
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "10px 12px",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <PaymentRow>
        <PaymentLabel>Forma de pagamento</PaymentLabel>

        <SelectWrapper>
          <Select
            instanceId="payment-method"
            options={paymentOptions}
            value={paymentMethod}
            onChange={setPaymentMethod}
            placeholder="Selecione…"
            styles={selectStyles}
            isSearchable={false}
          />
        </SelectWrapper>
      </PaymentRow>

      <Button onClick={handleCalculateDelivery} disabled={isCalculatingDelivery}>
        {isCalculatingDelivery ? "Calculando entrega..." : "Calcular entrega"}
      </Button>

      <Button onClick={submitOrder} disabled={isSubmitting}>
        {isSubmitting ? "Finalizando..." : "Finalizar Pedido"}
      </Button>
    </Wrapper>
  );
}
