import { FilePlusIcon, ListIcon, ListPlusIcon, ReceiptIcon } from "@phosphor-icons/react";
import { PencilSimpleIcon } from "@phosphor-icons/react/dist/ssr";


export const navLinks = [

    {
        id: 1,
        label: 'Pedidos',
        path: '/admin/pedidos',
        icon: <ReceiptIcon />
    },
    {
        id: 2,
        label: 'Produtos',
        path: '/admin/produtos',
        icon: <ListIcon />
    },
    {
        id: 3,
        label: 'Adicionar Produto',
        path: '/admin/novo-produto',
        icon: <ListPlusIcon />
    },
    {
        id: 4,
        label: 'Adicionar Categoria',
        path: '/admin/nova-categoria',
        icon: <FilePlusIcon />
    },
    {
        id: 4,
        label: 'Categorias',
        path: '/admin/categorias',
        icon: <ListIcon />
    },

]