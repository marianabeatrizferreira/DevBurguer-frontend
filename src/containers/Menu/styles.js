import { Link } from 'react-router-dom';
import BannerMenu from '../../assets/banner-hamburger.svg'
import Background from '../../assets/background.svg'
import styled from "styled-components";

export const Container = styled.div`
width: 100%;
max-width: 100%;
min-height: 100vh;
background:
linear-gradient(
    rgba(255, 255, 255, 0.5),
    rgba(255, 255, 255, 0.5)
),
url('${Background}');
margin: 0 auto;


`
export const Banner = styled.div`
 background: url('${BannerMenu}') no-repeat;
 display: flex;
 justify-content: center;
 align-items: center;
 background-size: cover;
 background-position: center;
 height: 480px;
 width: 100%;
 background-color: #000000c7;
 position: relative;

 h1 {
    font-family: 'Road Rage', sans-serif;
    font-size: 80px;
    line-height: 75px;
    color: #ffffff;
    position: absolute;
    right: 20%;
    top: 25%;

    span {
      display: block;
      color: #fff;
      font-size: 20px;;
      font-weight: 400;
      font-family: "Poppins", sans-serif;
      
 }

 }

 

`
export const CategoryMenu = styled.div`

display: flex;
justify-content: center;
gap: 50px;
margin-top: 30px;


`

export const CategoryButton = styled(Link)`
text-decoration: none;
cursor: pointer;
background: none;
color:${ props => props.$isActiveCategory ? ' #9758a6' : '#696969' };
font-size: 24px;
font-weight: 600;
padding-bottom: 5px;
line-height: 20px;
border: none;
transition: 0.2s;
border-bottom: ${ props => props.$isActiveCategory &&  '3px solid #9758a6'} ;






`


export const ProductsContainer = styled.div`

display: grid;
grid-template-columns: repeat(3, 1fr);
padding: 40px;
gap: 50px;
justify-content: center;
max-width: 1280px;
margin:  0px auto;


`

export const BackButton = styled(Link)`
display: block;
box-sizing: border-box;
width: 200px;
height: 52px;
text-align: center;
border: 0;
border-radius: 5px;
background-color: #9758a6;
font-weight: bold;
  font-size: 30px;
  color: #FFF;
   cursor: pointer;
  padding-top: 5px;
  text-decoration: none;
   
  
&:hover {
 
background-color: #6F3576;
border-radius: 5px;

  transition: 0.3s;
}
`


