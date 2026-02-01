
import { useForm } from "react-hook-form" ;   
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from 'yup';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Container, Link, Form, InputContainer, LeftContainer,  RightContainer, Title } from "./styles";
import Logo from '../../assets/Logo.svg';
import { api } from "../../services/api.js";
import { Button } from "../../components/Button";
import { useUser } from "../../hooks/UserContext.jsx";
export function Login(){

    const navigate = useNavigate();
    const { putUserData } = useUser()
 
    const schema = yup.object({
    email: yup.string().email('Digite um email válido').required('O email é obrigatório'),
    password: yup.string().required('Digite uma senha!').min(6, ' A senha deve ter no mínimo 6 caracteres'),
 }).required();


    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });


    const onSubmit = async (data) => {

        try {
             const { data: userData} = await toast.promise(
            api.post('/sessions', {
            email: data.email,
            password: data.password
        }),
        {
            pending: 'Verificando dados',
            success: {
                render() {
                    setTimeout(() => {

                        if(userData?.admin){
                           navigate('/admin/pedidos'); 
                        }else{
                           navigate('/');
                        }
                       
                    }, 2000)
                    return 'Seja bem-vindo(a)!!'
                }
            },
            error: 'Email ou Senha Incorreta'
        }
          
        );
        putUserData(userData)
        
        } catch (error) {
             toast.error('Falha no sistema! Tente novamente')
            
        };

      
       
        
      
    }
    

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo-dev-burguer" />
            </LeftContainer>
            <RightContainer>
                <Title>
                    Olá, seja bem vindo ao <span>Dev Burguer!</span>
                    <br />
                     Acesse com seu <span> Login e senha.</span>
                </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <InputContainer >
                    <label>Email</label>
                    <input type="email" {...register("email")} />
                    <p>{errors?.email?.message}</p>
                    </InputContainer>

                    <InputContainer >
                    <label>Senha</label>
                    <input type="password" {...register("password")}/>
                    <p>{errors?.password?.message}</p>
                    </InputContainer>
                
                    <Button type="submit">Entrar</Button>
                </Form>
                <p>Não possui conta?<Link to="/Cadastro"> clique aqui</Link></p>
            </RightContainer>
        </Container>
        
    );
}