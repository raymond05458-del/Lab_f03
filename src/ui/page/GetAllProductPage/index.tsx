import {Component} from "react";
import {Container} from "react-bootstrap";
import ResultTable from "./component/ResultTable.tsx";

interface Props{


}

interface State{

}

export default class GetAllProductPage extends Component<Props, State>{
    render() {
        return (
            <Container>
                <h1>Get All Products</h1>
                <ResultTable/>
            </Container>
        )
    }
}