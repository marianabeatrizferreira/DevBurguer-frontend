
import { useForm } from "react-hook-form" ;   
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from 'yup';
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Container, Form, InputContainer, LeftContainer,  Link,  RightContainer, Title } from "./styles.js";
import Logo from '../../assets/Logo.svg';
import { api } from "../../services/api.js";
import { Button } from "../../components/Button/index.jsx";
export function Register(){
 
    const navigate = useNavigate();

    const schema = yup.object({
    name: yup.string().required('O nome é obrigatório!'),
    email: yup.string().email('Digite um email válido').required('O email é obrigatório'),
    password: yup.string().required('Digite uma senha!').min(6, ' A senha deve ter no mínimo 6 caracteres'),
    confirmPassword: yup.string().oneOf([
        yup.ref('password')], 'As senhas devem ser iguais!').required('Confirme sua senha!')
    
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
               
        const { status } = await 
            api.post('/users', {
            name: data.name,
            email: data.email,
            password: data.password,
        
        }, {
            validateStatus: () => true,
        })
     
      if(status === 200 || status === 201){
        setTimeout(() =>{
         navigate('/Login')
        }, 2000)
        toast.success('Conta criada com sucesso!!')
      } else if(status === 400){
        toast.error('Email ja cadastrado! Faça o login para continuar')

      }else {
        throw new Error();

      }

            
        } catch (error) {
          toast.error('Falha no sistema! Tente novamente')
        }
            
     
    }
    

    return (
        <Container>
            <LeftContainer>
                <img src={Logo} alt="logo-dev-burguer" />
            </LeftContainer>
            <RightContainer>
                <Title>
                 Criar conta
                 </Title>
                <Form onSubmit={handleSubmit(onSubmit)}>
                     <InputContainer >
                    <label>Nome</label>
                    <input type="text" {...register("name")} />
                    <p>{errors?.name?.message}</p>
                    </InputContainer>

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

                     <InputContainer >
                    <label>Confirme a senha</label>
                    <input type="password" {...register("confirmPassword")} />
                    <p>{errors?.confirmPassword?.message}</p>
                    </InputContainer>
                
                    <Button type="submit">Criar conta</Button>
                </Form>
                <p>Já possui conta?<Link to="/Login"> clique aqui</Link></p>
            </RightContainer>
        </Container>
        
    );
}