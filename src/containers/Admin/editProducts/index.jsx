import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Container, ErrorMessage, Form, Input, InputGroup, Label, LabelUpload, Select, SubmitButton } from './styles'
import { ImageIcon } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckboxOffer } from './styles';

const schema = yup.object({
    name: yup.string().required('digite o nome do produto'),
    price: yup.number('o preço deve ser um número').positive('o preço deve ser um número positivo').required('digite o preço do produto').typeError('digite o preço do produto'),
    category: yup.object().required('selecione a categoria'),
    offer: yup.bool(),
   
});



export function EditProduct() {
    const [fileName, setFileName] = useState(null)
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();
    const {state: {product}} = useLocation()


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
       
        await toast.promise( api.put(`/products/${product.id}`, productFormData), {
            pending: 'editando produto',
            success: 'produto editado com sucesso',
            error: 'falha ao editar o produto, tente novamente'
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
                <Input type='text' 
                {...register('name')}
                defaultValue={product.name}
                />
                <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>
                  <InputGroup>
                <Label>Preço</Label>
                <Input type='number' 
                {...register('price')}
                step='any'
                 defaultValue={product.price / 100}
                />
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
                     defaultValue={product.category}
                    render={({ field }) => (
                    <Select 
                    {...field}
                    
                    options={categories}
                    getOptionLabel={(category) => 
                        category.name}
                        getOptionValue={(category) => category.id}
                        placeholder={'Categorias'}
                        menuPortalTarget={document.body}
                         defaultValue={product.category}
                    />
                    )}/>
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                  
                </InputGroup>

                <InputGroup>
                    <CheckboxOffer>
                       <input type="checkbox" 
                       {...register('offer')}
                       defaultChecked={product.offer}
                      
                       />
                       <Label>Produto em oferta?</Label>

                    </CheckboxOffer>
                </InputGroup>

                <SubmitButton>Editar Produto</SubmitButton>
            </Form>
        </Container>
    )
}