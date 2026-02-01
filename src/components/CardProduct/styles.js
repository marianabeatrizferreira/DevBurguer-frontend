import styled from "styled-components";

export const Container = styled.div`
top: 30px;
display: flex;
flex-direction: column;
align-items: center;
gap: 40px;
cursor: pointer;
padding: 20px;
border-radius: 8px;
background-color: #fff;
  transform: scale(1);
  opacity: 1;
  transition: all 0.7s ease;
  position: relative;

  &:hover {
     transform: scale(1.1);
  opacity: 1;
    box-shadow: 20px 10px 26px 3px rgba(0,0,0,0.65);
-webkit-box-shadow: 20px 10px 26px 3px rgba(0,0,0,0.65);
-moz-box-shadow: 20px 10px 26px 3px rgba(0,0,0,0.65);
  }




div {
    width: 100%;
    height: 100px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;

    p{
        font-size: 18px;
        color: #ff8c05;
        line-height: 20px;
        font-weight: 700;
        margin-top: 40px;
    }

    strong {
        font-size: 22px;
        color: #363636;
        font-weight: 800;
        line-height: 20px;

    }
}


`
export const CardImage = styled.img`

height: 100px;
position: absolute;
top: -50px;


`