import styled from "styled-components";

export const Root = styled.table`
width: 100%;
border-collapse: collapse;
background-color: #ffffff;
border-radius: 20px;

 @media (max-width: 768px) {
    width: 100%;
  }
`;

export const Header = styled.thead`
 @media (max-width: 768px) {
    display: none;
  }
`;

export const Tr = styled.tr`
 @media (max-width: 768px) {
    display: block;
    margin-bottom: 16px;
    border: 1px solid #dcdcdc;
    border-radius: 12px;
    padding: 12px;
    background: #fff;
  }
`;

export const Th = styled.th`
padding: 16px;
text-align: left;
background-color: #484848;
color: #fff;
border-bottom: 1px solid #cdcdcd;

&:last-child{
border-top-right-radius: 20px;
}
&:first-child {
border-top-left-radius: 20px;
}


`;

export const Td = styled.td`
padding: 16px;
color: #484848;
font-weight: 500;
line-height: 115%;
 @media (max-width: 768px) {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 0;

    &::before {
      content: attr(data-label);
      font-weight: 700;
      color: #222;
    }
  }

`

export const Body = styled.tbody`

`