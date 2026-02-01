 import styled from "styled-components";
import Select from "react-select";


 export const ProductImage = styled.img`
 height: 80px;
 padding: 12px;
 border-radius: 16px;
 
 `

 export const SelectStatus = styled(Select)`
 width: 240px;
 
 `

 export const Filter = styled.div`
 display: flex;
 justify-content: center;
 margin:  28px 0;
 gap: 50px;
 
 
 `;

 export const FilterOptions = styled.button`
 cursor: pointer;
 background: none;
 border: none;
 color: ${((props) => props.$isActiveStatus ? ' #9758a6' : '#625e5e')};
 border-bottom: ${((props) => props.$isActiveStatus ? '1px solid #9758a6' : 'none')};
 font-size: 18px;
 line-height: 20px;
 padding-bottom: 5px;
 font-weight: 700;
 transition: 0.5s;
 

 &:hover{
color: #9758a6;


 }
 
 `;

 export const Container = styled.div`
 width: 95%;
  max-width: 100%;
  overflow-x: auto;   /* 🔑 isso resolve */
  overflow-y: hidden;
 

  .table{
    width: 100%;
  overflow-x: auto;
  }
 
 `

 