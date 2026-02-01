import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export function PaymentPix() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const pix = state?.pix;

  if (!pix) return <p>Pix não encontrado. Volte e tente novamente.</p>;

  const copy = async () => {
    await navigator.clipboard.writeText(pix.payload);
    toast.success("Código Pix copiado!", {
      position: "bottom-right",
      autoClose: 1800,
      theme: "dark",
    });
  };

  return (
    <div style={{ maxWidth: 420, margin: "30px auto", padding: 16 }}>
      <h2>Pague com Pix</h2>

      <img
        style={{ width: "100%", borderRadius: 12, border: "1px solid #eee" }}
        src={`data:image/png;base64,${pix.encodedImage}`}
        alt="QR Code Pix"
      />

      <button onClick={copy} style={{ marginTop: 12, width: "100%" }}>
        Copiar código Pix
      </button>

      <p style={{ marginTop: 10, opacity: 0.8, wordBreak: "break-all" }}>
        {pix.payload}
      </p>

      <button onClick={() => navigate("/")} style={{ marginTop: 12, width: "100%" }}>
        Voltar
      </button>
    </div>
  );
}
