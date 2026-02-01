import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div`
background-color: #1f1f1f;
 width: 100vw;

  height: 72px;
  padding: 0 30px;
  box-sizing: border-box;
`;

export const Content = styled.div`
 display: flex;
 align-items: center;
 justify-content: space-between;
 width: 100%;
 max-width: 1280px;
 margin: 0 auto;
`;

export const Navigation = styled.nav`
display: flex;
align-items: center;
justify-content: center;
height: 72px;

div {
   
    display: flex;
    justify-content: center;
    gap: 20px;


    hr {
        display: block;
        margin: 0;
        height: 24px;
        border: 1px solid  #625e5e;
    }
}
`;

export const HeaderLink = styled(Link)`

color: ${(props) => (props.$isActive ? '#9758a6' : '#fff')};
text-decoration: none;
font-size: 14px;
border-bottom: ${(props) => (props.$isActive ? '3px solid #9758a6' : 'none')};
transition: 0.7s;
 
&:hover {
    color: #9758a6;
}



`;

export const Options = styled.div`

display: flex;
align-items: center;
justify-content: center;
gap: 48px;


`;

export const Profile = styled.div`

display: flex;
align-items: center;
gap: 12px;
font-size: 14px;

p {
    color: #fff;
    line-height: 90%;
    font-weight: 300;


    span {
        font-weight: 700;
        color: #9758a6;
    }
}

`;

export const LinkContainer = styled.div`
display: flex;
align-items: center;
gap: 10px;

`;

export const Logout = styled.button`
color: #aa2608;
text-decoration: none;
font-weight: 600;
background-color: transparent;
border: none;
cursor: pointer;
transition: 0.7s;

&:hover {
   color: #e0593a; 
}

`