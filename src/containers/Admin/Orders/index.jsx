
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Row } from './row';
import { useEffect, useState } from 'react';
import { api } from '../../../services/api';
import { StatusOptions } from './orderStatus';
import { Filter, FilterOptions, Container } from './styles'


export function Order() {

    const [orders, setOrders] = useState([]);
    const [filteredOrders, setfilteredOrders] = useState([]);
    const [activeStatus, setActiveStatus] = useState(0);
    const [rows, setRows] = useState([])

    useEffect(() => {

        async function loadOrders(){
            const { data } = await api.get('orders');

            setOrders(data);
            setfilteredOrders(data)

            console.log(data);
        }

        loadOrders();

    },[]);

    useEffect(() => {
        
        const newRows = filteredOrders.map( (order) => 
            createData(order));

        setRows(newRows)

    },[filteredOrders])

    
function createData(order) {
  return {
    name: order.user.name,
    orderId: order._id,
    date: order.createdAt,
    status: order.status,
    products: order.products,
    address: order.address
    
  };
}


function handleStatus(status) {

  if(status.id  === 0){
    setfilteredOrders(orders)
  }else{
    const newOrders = orders.filter(order => order.status === status.value);
    setfilteredOrders(newOrders)
  }

  setActiveStatus(status.id)


}

useEffect(() => {

  if(activeStatus === 0 ){

   setfilteredOrders(orders) 
  } else {
    const statusIndex = StatusOptions.findIndex( (item) => 
      item.id === activeStatus);

    const newFilteredOrders = orders.filter( (order) => order.status
     === StatusOptions[statusIndex].value );

     setfilteredOrders(newFilteredOrders)
  }


},[orders])



  return (

    <Container>
    <Filter>
      {StatusOptions.map( (status) => (
    <FilterOptions key={status.id}
    onClick={() => handleStatus(status)}
    $isActiveStatus={activeStatus === status.id}
    
    >

        {status.label}
      </FilterOptions>

      ))}

     
    </Filter>


    <TableContainer component={Paper} className='table'>
      <Table aria-label="collapsible table">
        <TableHead>
          <TableRow>
            <TableCell />
            <TableCell>Pedidos</TableCell>
            <TableCell >Cliente</TableCell>
            <TableCell >Data do pedido</TableCell>
            <TableCell >Status</TableCell>
            <TableCell >Endereço</TableCell>
            
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <Row 
  
            
            key={row.orderId}
            row={row}
            orders={orders}
            setOrders={setOrders}
             />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
    </Container>
  );
}