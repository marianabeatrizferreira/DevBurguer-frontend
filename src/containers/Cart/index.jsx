import Logo from '../../assets/Logo.svg'

import { CartResume, CartItems } from '../../components'
import { Banner, Container, Content, Title } from './styled'

export function Cart() {



    return(
        <Container>
            <Banner>
             <img src={Logo} alt={'logo-dev-club'}/>   
            </Banner>

            <Title> Checkout - Pedido</Title>
            <Content>
                <CartItems />
                <CartResume />
            </Content>
        </Container>
    )
}