import styled from "styled-components";
import Background from '../../assets/background.svg'
import Texture from '../../assets/texture.svg'
export const Container = styled.div`
overflow-x: hidden;
box-sizing: border-box;
width: 100%;
background:
linear-gradient(
    rgba(255, 255, 2555, 0.5),
    rgba(255, 255, 2555, 0.5)
),
url('${Background}');
min-height: 100vh;
background-size: cover;

`;
export const Banner = styled.div`
background: url('${Texture}');
background-size: cover;
background-position: center;
background-color: #1f1f1f;
display: flex;
align-items: center;
justify-content: center;
position: relative;
height: 180px;

img {
    height: 130px;
}


`;
export const Title = styled.h2`
font-size: 32px;
font-weight: 800;
padding-bottom: 12px;
color: #61a120;
text-align: center;
position: relative;

&::after {
    position: absolute;
    left: calc(50% - 28px);
    bottom: 0;
     content: '';
     width: 56px;
     height: 4px;
     background-color: #9758a6;
     border-radius: 5px;
}

`;
export const Content = styled.div`
display: grid;
grid-template-columns: 1fr 20%;
gap: 20px;
width: 100%;
max-width: 1280px;
padding: 40px;
margin: 0 auto;
box-sizing: border-box;

 @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 16px;
  }

`;
