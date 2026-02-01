import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`


`

export const CategoryImage = styled.img`
height: 80px;
 padding: 12px;
 border-radius: 16px;
 

`

export const LinkEdit = styled.button`
border: none;
background-color: transparent;
cursor: pointer;
transition: 0.5s;

`

export const Button = styled.button`
border: none;
padding: 5px;
display: flex;
align-items: center;
justify-content: center;
height: 40px;
width: 40px;
font-size: 20px;
background-color: transparent;
cursor: pointer;
transition: 0.5s;
margin-left: calc(50% - 20px);

&:hover{
    font-size: 23px;
}

`