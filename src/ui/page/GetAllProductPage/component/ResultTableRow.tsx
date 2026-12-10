import type {GetAllProductDto} from "../../../../data/product/product.type.ts";

interface Props{
    getAllProductDto: GetAllProductDto
}

export default function ResultTableRow({getAllProductDto}:Props){
    return(
        <tr>
            <td>{getAllProductDto.pid}</td>
            <td>{getAllProductDto.name}</td>
            <td><img
                src = {getAllProductDto.imageUrl}
                height = {120}/></td>
            <td>{getAllProductDto.price.toLocaleString()}</td>
            <td>{getAllProductDto.hasStock?"have stock" : "No stock"}</td>

        </tr>

    )
}