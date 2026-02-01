import { Container,
    Profile,
    HeaderLink,
    Logout ,
    Navigation,
    Options,
    LinkContainer, 
    Content} from "./styles";

import { useNavigate, useResolvedPath } from "react-router-dom";
import { useUser } from '../../hooks/UserContext'

import { UserCircleIcon, ShoppingCartIcon } from '@phosphor-icons/react'
export function Header() {
    const navigate = useNavigate();

    const { pathname } = useResolvedPath();
    const { logout, userInfo } = useUser();
    function logoutUser() {
        logout();
        navigate( '/login',)
    }

    return (
        <Container>
            <Content>
            <Navigation>
                <div>
                    <HeaderLink to={'/'} $isActive={pathname === '/'}>
                        Home
                    </HeaderLink>
                    <hr />
                    <HeaderLink to={'/cardapio'} $isActive={pathname === '/cardapio'}>
                        Cardapio
                    </HeaderLink>
                </div>
            </Navigation>
            <Options>
                <Profile>

                    <UserCircleIcon color="#fff" size={24} />
                    <div>
                        <p>Olá, <span>{userInfo.name}</span> !</p>
                        <Logout
                         onClick={logoutUser}>
                        Sair
                        </Logout>
                    </div>
                </Profile>
                 <LinkContainer>
            <ShoppingCartIcon  color="#fff" size={24}/>
            <HeaderLink to={'/carrinho'}>Carrinho</HeaderLink>
            </LinkContainer>
            </Options>
           
            </Content>
        </Container>
    )
}