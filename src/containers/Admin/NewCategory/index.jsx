import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import {
  Container,
  ErrorMessage,
  Form,
  Input,
  InputGroup,
  Label,
  LabelUpload,
  SubmitButton,
} from './styles'
import { ImageIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { api } from '../../../services/api'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const schema = yup.object({
  name: yup.string().required('digite o nome da categoria'),

  
  file: yup
    .mixed()
    .test('fileSize', 'carregue arquivos até 5MB', (value) => {
      if (!value || value.length === 0) return true
      return value[0].size <= 5_000_000
    })
    .test('type', 'carregue apenas imagens PNG ou JPEG', (value) => {
      if (!value || value.length === 0) return true
      return value[0].type === 'image/jpeg' || value[0].type === 'image/png'
    }),
})

export function NewCategory() {
  const [fileName, setFileName] = useState(null)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data) => {
    const categoryFormData = new FormData()
    categoryFormData.append('name', data.name)


    if (data?.file?.length > 0) {
      categoryFormData.append('file', data.file[0])
    }

    await toast.promise(api.post('/categories', categoryFormData), {
      pending: 'adicionando categoria...',
      success: 'categoria criada com sucesso!',
      error: 'falha ao adicionar a categoria, tente novamente',
    })

    setTimeout(() => {
      navigate('/admin/novo-produto') 
    }, 2000)
  }

  return (
    <Container>
      <Form onSubmit={handleSubmit(onSubmit)}>
        <InputGroup>
          <Label>Nome</Label>
          <Input type="text" {...register('name')} />
          <ErrorMessage>{errors?.name?.message}</ErrorMessage>
        </InputGroup>

        <InputGroup>
          <LabelUpload>
            <ImageIcon />
            <input
              type="file"
              {...register('file')}
              accept="image/png, image/jpeg"
              onChange={(value) => {
                setFileName(value?.target?.files?.[0]?.name)
                register('file').onChange(value)
              }}
            />
            {fileName || 'upload da categoria'}
          </LabelUpload>
          <ErrorMessage>{errors?.file?.message}</ErrorMessage>
        </InputGroup>

        <SubmitButton>Adicionar Categoria</SubmitButton>
      </Form>
    </Container>
  )
}
