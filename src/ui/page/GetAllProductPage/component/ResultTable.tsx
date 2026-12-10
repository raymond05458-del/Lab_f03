import ResultTableRow from "./ResultTableRow.tsx";
import {Table} from "react-bootstrap";

export default function ResultTable() {

    return (
        <Table striped bordered hover>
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
                Array.from({length:10}).map(()=>(
                    <ResultTableRow/>
                ))
            }
            </tbody>
        </Table>
    )
}