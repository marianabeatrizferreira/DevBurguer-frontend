import styled from "styled-components";

export const Wrapper = styled.div`
  width: 100%;
  max-width: 360px;        /* controla o tamanho na lateral */
  display: flex;
  flex-direction: column;
  gap: 14px;

  /* no mobile ocupa 100% e não estoura */
  @media (max-width: 900px) {
    max-width: 100%;
  }
`;

export const Container = styled.div`
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  width: 100%;

  /* espaçamento entre linhas sem borda */
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-bottom: 12px;

  .title {
    margin: 0;
    padding: 14px 16px;
    background: #484848;
    color: #fff;
    text-align: center;
    font-size: 20px;
    font-weight: 700;
  }
`;


export const Row = styled.div`
   display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 14px 16px;
  gap: 12px;
  min-width: 0;

`;

export const Label = styled.p`
  margin: 0;
  color: #484848;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere; /* texto quebra ao invés de empurrar */
`;

export const Value = styled.p`
  margin: 0;
  color: #484848;
  font-weight: 600;
  white-space: nowrap;     /* valor não quebra feio */
`;

export const TotalRow = styled(Row)`
  padding: 16px;
 

  ${Label}, ${Value} {
    font-weight: 700;
  }
`;

export const Input = styled.input`
border: none;
border-radius: 5px;
height: 50px;
`

export const PaymentRow = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const PaymentLabel = styled.label`
  font-size: 14px;
  font-weight: 600;
  opacity: 0.9;
`;

export const SelectWrapper = styled.div`
  width: 100%;

  /* deixa o select alinhado com teu input */
  .react-select__control {
    min-height: 44px;
  }
`;

// react-select styles (JS object)
export const selectStyles = {
  control: (base, state) => ({
    ...base,
    minHeight: 44,
    borderRadius: 10,
    borderColor: state.isFocused ? "#8e44ad" : "#ddd",
    boxShadow: state.isFocused ? "0 0 0 2px rgba(142, 68, 173, 0.15)" : "none",
    ":hover": {
      borderColor: "#8e44ad",
    },
  }),
  valueContainer: (base) => ({
    ...base,
    padding: "2px 12px",
  }),
  placeholder: (base) => ({
    ...base,
    color: "#777",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#222",
    fontWeight: 600,
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
  dropdownIndicator: (base) => ({
    ...base,
    color: "#8e44ad",
    ":hover": { color: "#8e44ad" },
  }),
  menu: (base) => ({
    ...base,
    borderRadius: 10,
    overflow: "hidden",
  }),
  option: (base, state) => ({
    ...base,
    cursor: "pointer",
    background: state.isSelected
      ? "rgba(142, 68, 173, 0.15)"
      : state.isFocused
      ? "rgba(142, 68, 173, 0.08)"
      : "#fff",
    color: "#222",
    fontWeight: state.isSelected ? 700 : 600,
  }),
};