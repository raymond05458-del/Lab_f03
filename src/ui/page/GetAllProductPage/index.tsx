import {Component} from "react";
import {Container} from "react-bootstrap";
import ResultTable from "./component/ResultTable.tsx";
import mockData from "./response.json";
import type {GetAllProductDto} from "../../../data/product/product.type.ts";

interface Props{


}

interface State{
    getAllProductDtoList: GetAllProductDto[] | undefined
}

export default class GetAllProductPage extends Component<Props, State>{
    constructor(props:Props) {
        super(props);

        this.state = {
            getAllProductDtoList: undefined
        }
    }

    componentDidMount(){
        this.setState({
            getAllProductDtoList: mockData
            })
    }

    render() {
        return (
            <Container>
                <h1>Get All Products</h1>
                {
                  this.state.getAllProductDtoList &&
                  <ResultTable
                    getAllProductDtoList = {this.state.getAllProductDtoList}
                    />
                }
            </Container>
        )
    }
}