import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { CheckboxOffer, Container, ErrorMessage, Form, Input, InputGroup, Label, LabelUpload, Select, SubmitButton } from './styles'
import { ImageIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';



const schema = yup.object({
    name: yup.string().required('digite o nome do produto'),
    price: yup.number('o preço deve ser um número').positive('o preço deve ser um número positivo').required('digite o preço do produto').typeError('digite o preço do produto'),
    category: yup.object().required('selecione a categoria'),
    offer: yup.bool(),
    file: yup.mixed().test('required', 'Escolha um arquivo para contiuar', (value) => {
        return value && value.length > 0;
    })
    .test('fileSize', 'carregue arquivos até 5MB', (value) => {
        return value && value.length > 0 && value[0].size <= 500000;
    })
    .test('type', 'carregue apenas imagens PNG ou JPEG', value => {
        return value && value.length > 0 && 
        (value[0].type === 'image/jpeg' || value[0].type === 'image/png')
    }),
});





export function NewProduct() {
    const [fileName, setFileName] = useState(null)
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        async function loadCategories() {

           const { data } = await api.get('/categories');


           setCategories(data) 

            
        }
        loadCategories()

    },[])

    const {
        register,
        handleSubmit,
        control,
        formState: {errors},
    } = useForm({
        resolver: yupResolver(schema)
    });
    const onSubmit = async (data) => {
        const productFormData = new FormData();

        productFormData.append('name', data.name)
        productFormData.append('price', data.price * 100)
        productFormData.append('category_id', data.category.id)
        productFormData.append('file', data.file[0])
        productFormData.append('offer', data.offer)
       
        await toast.promise( api.post('/products', productFormData), {
            pending: 'adicionando produto',
            success: 'produto criado com sucesso',
            error: 'falha ao adicionar o produto, tente novamente'
        })
        setTimeout(() => {
            navigate('/admin/produtos')
            
        }, 2000);
    }

    return(
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                <Label>Nome</Label>
                <Input type='text' {...register('name')}/>
                <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>
                  <InputGroup>
                <Label>Preço</Label>
                <Input type='number' {...register('price')}/>
                <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>
                  <InputGroup>
                <LabelUpload>
                    <ImageIcon />
                    <input type='file'  
                    {...register('file')}
                    accept='image/png, image/jpeg'
                    onChange={(value) => {
                        setFileName(value?.target?.files[0]?.name)
                        register('file').onChange(value)
                    }}
                    
                    />
                    {fileName || "upload do produto"}
                </LabelUpload>
                <ErrorMessage>{errors?.file?.message}</ErrorMessage>
                </InputGroup>
                  <InputGroup>

                    <Label>Categoria</Label>
                    <Controller
                    name='category'
                    control={control}
                    render={({ field }) => (
                    <Select 
                    {...field}
                    
                    options={categories}
                    getOptionLabel={(category) => 
                        category.name}
                        getOptionValue={(category) => category.id}
                        placeholder={'Categorias'}
                        menuPortalTarget={document.body}

                    />
                    )}/>
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                  
                </InputGroup>
                <InputGroup>
                    <CheckboxOffer>
                        <input type="checkbox" 
                      {...register('offer')}
                       
                                      
                         />
                     <Label>Produto em oferta?</Label>
                
                    </CheckboxOffer>
                     </InputGroup>

                <SubmitButton>Adicionar Produto</SubmitButton>
            </Form>
        </Container>
    )
}