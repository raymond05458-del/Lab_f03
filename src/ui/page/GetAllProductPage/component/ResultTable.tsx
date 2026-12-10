import ResultTableRow from "./ResultTableRow.tsx";
import {Table} from "react-bootstrap";
import type {GetAllProductDto} from "../../../../data/product/product.type.ts";

interface Props{
    getAllProductDtoList: GetAllProductDto[]
}

export default function ResultTable({getAllProductDtoList}: Props) {

    return (
        <Table striped bordered hover className = "align-middle">
            <thead>
            <tr>
                <th>Pid</th>
                <th>Name</th>
                <th>Image</th>
                <th>Price</th>
                <th>Stock</th>
            </tr>
            </thead>
            <tbody>
            {
                getAllProductDtoList.map((getAllProductDto)=>(
                    <ResultTableRow
                    key = {getAllProductDto.pid}
                    getAllProductDto = {getAllProductDto} />
                ))
            }
            </tbody>
        </Table>
    )
}