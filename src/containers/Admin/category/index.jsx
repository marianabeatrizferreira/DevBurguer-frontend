import { useEffect, useState } from "react";
import { api } from "../../../services/api";
import { Container, CategoryImage, Button } from "./styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { TrashIcon } from "@phosphor-icons/react";
import { toast } from "react-toastify";

export function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function loadCategories() {
      try {
        const { data } = await api.get("/categories");
        setCategories(data);
      } catch (error) {
        toast.error("Erro ao carregar categorias");
      }
    }

    loadCategories();
  }, []);

  async function handleDeleteCategory(categoryId) {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir esta categoria?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/categories/${categoryId}`);

      toast.success("Categoria excluída com sucesso");

      setCategories((prev) =>
        prev.filter((category) => category.id !== categoryId)
      );
    } catch (error) {
      toast.error("Erro ao excluir a categoria");
    }
  }

  return (
    <Container>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="categories table">
          <TableHead>
            <TableRow>
              <TableCell align="center">nome</TableCell>
              <TableCell align="center">imagem da categoria</TableCell>
              <TableCell align="center">deletar categoria</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {categories.map((category) => (
              <TableRow
                key={category.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row" align="center">
                  {category.name}
                </TableCell>

                <TableCell align="center">
                  <CategoryImage src={category.url} alt={category.name} />
                </TableCell>

                <TableCell align="center">
                  <Button onClick={() => handleDeleteCategory(category.id)} align="center">
                    <TrashIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
}
