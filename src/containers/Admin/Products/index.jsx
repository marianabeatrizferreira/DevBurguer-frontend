import { useEffect, useState } from "react"
import { api } from "../../../services/api";
import { Container, LinkEdit, ProductImage, Button } from "./styles";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { formatPrice } from "../../../utils/formatPrice";
import { CheckCircleIcon, PencilIcon, TrashIcon, XCircleIcon } from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


export function Products() {

    const [ products, setProducts ] = useState([])
    const navigate = useNavigate();
    
    useEffect(() => {

        
     async function  loadproducts(){
        const { data } = await api.get('/products');
      
        setProducts(data);
                  
                
         }
        
         loadproducts();

    },[])
    

    function editProduct(product) {
        navigate("/admin/editar-produto", {state: {product}})
    }

    async function handleDeleteProduct(productId) {
  const confirmDelete = window.confirm(
    'Tem certeza que deseja excluir este produto?'
  )

  if (!confirmDelete) return

  try {
    await api.delete(`/products/${productId}`)

    toast.success('Produto excluído com sucesso')

    
    setProducts((prev) =>
      prev.filter((product) => product.id !== productId)
    )
  } catch (error) {
    toast.error('Erro ao excluir o produto')
  }
}

  



    


    return(
        <Container>
            <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell align="center">nome</TableCell>
            <TableCell align="center">preço</TableCell>
            <TableCell align="center">Produto em oferta</TableCell>
            <TableCell align="center">imagem do produto</TableCell>
            <TableCell align="center">editar produto</TableCell>
            <TableCell align="center">deletar produto</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((products) => (
            <TableRow
              key={products.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row" align="center">
                {products.name}
              </TableCell>
              <TableCell align="center">{formatPrice(products.price)} </TableCell>
              <TableCell align="center">{products.offer ? <CheckCircleIcon color="#61a120" size={24} /> :  <XCircleIcon  color="#cf3057" size={24} /> }</TableCell>
              <TableCell align="center"><ProductImage src={products.url} alt={products.name}/></TableCell>
              <TableCell align="center">
                <LinkEdit onClick={() => editProduct(products)}>
              <PencilIcon color="#000" fontSize={20} />
              </LinkEdit>
              </TableCell>
              <TableCell align="center">
                <Button onClick={() => handleDeleteProduct(products.id)}>
                <TrashIcon />
                  </Button>
</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
            
        </Container>
    )
}