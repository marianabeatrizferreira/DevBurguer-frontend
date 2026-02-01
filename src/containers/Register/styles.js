import styled from "styled-components";
import BackgroundLogin from "../../assets/backgroundLogin.svg"
import Background from "../../assets/background.svg"
import { Link as ReactLink } from "react-router-dom";


export const Container = styled.div`
margin: 0;
padding: 0;
display: flex;
height: 100vh;
width: 100vw;
 overflow: hidden;
`;
 
export const LeftContainer = styled.div`
 background: url('${BackgroundLogin}');
 background-size: cover;
 background-position:center;
 height: 100%;
 width: 100%;
 max-width: 50%;
 display: flex;
 align-items: center;
 justify-content: center;

 img {
    width: 80%;
 }
`;

export const RightContainer = styled.div`
 display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  height: 100vh;
  width: 50%;        
  
  padding: 24px 16px; 
  box-sizing: border-box;

  background: url(${Background});
  background-color: #1e1e1e;

  gap: 14px;        

  p {
    margin: 10px 0 0; 
    color: #fff;
    font-size: 18px;
    font-weight: 900;
  }

  a {
    text-decoration: underline;
    cursor: pointer;
    font-weight: 200;
  }

`;

export const Title = styled.h2`
font-family: "Road Rage", sans-serif;
  font-size: 40px;
  color: #9758a6;
  font-style: normal;
 
`;

export const Form = styled.form`
 
 display: flex;
 flex-direction: column;
 gap: 20px;
 padding: 20px;
 width: 100%;
 max-width: 400px;
 
  
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100% ;
 

  input {
    width: 100%;
    border: none;
    height: 52px;
    border-radius: 5px;
    padding: 0 16px;
    box-sizing: border-box;
  }
  
  label {
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    text-align: start;
  }

  p {
    font-size: 14px;
    line-height: 80%;
    color: #cf3057;
    font-weight: 600;
    height: 8px;
  }
`;

export const Link = styled(ReactLink)`
text-decoration: none;
color: #fff;

`









