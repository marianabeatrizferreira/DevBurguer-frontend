import styled from "styled-components";

export const Container = styled.div`

.carousel-item {
    padding-right: 40px ;
    height: 300px;
   margin-top: 70px
}
 overflow-x: hidden;

 .react-multi-carousel-list {
    overflow: visible;
 }



padding-left: 40px;



`
export const Title = styled.h2`
font-size: 32px;
font-weight: 800;
color: #61a120;
padding-bottom: 12px;
position: relative;
text-align: center;



&::after {
    content: '';
    position: absolute;
    bottom: 0;
    margin-bottom: -5px;
    width: 56px;
    height: 4px;
    background-color: #61a120 ;
    left: calc(50% - 28px );


}

`