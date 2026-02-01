import styled from "styled-components";





export const ProductImage = styled.img`
height: 80px;
width: 80px;
border-radius: 16px;
`;


export const ButtonGoup = styled.div`
display: flex;
align-items: center;
gap: 12px;


button {
    display: flex;
    align-items: center;
    height: 30px;
    width: 30px;
    color: #fff;
    background-color: #9758a6;
    border: none;
    justify-content: center;
    border-radius: 5px;
    font-size: 25px;
    transition: 0.5s;
    cursor: pointer;


    &:hover {
        
        background-color: #6f357c

    }
}

`;

export const EmptyCart = styled.p`
font-size: 20px;
display: flex;
align-items: center;
justify-content: center;
font-family: 'poppins', sans-serif;
font-weight: bold;

`;

export const TotalPrice = styled.p`
font-weight: bold;

`

export const TrashImage = styled.img`

height: 25px;
background-color: #ffffff;
padding: 10px;
border-radius: 5px;
cursor: pointer;
transition: 0.5s;

&:hover{
    background-color: #9e9e9e
}

`
