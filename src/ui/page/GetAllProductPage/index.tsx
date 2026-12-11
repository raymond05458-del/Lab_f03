import {Component} from "react";
import {Container} from "react-bootstrap";
import ResultTable from "./component/ResultTable.tsx";
import type {GetAllProductDto} from "../../../data/product/product.type.ts";
import axios from "axios";
import Placeholder from 'react-bootstrap/Placeholder';


interface Props{


}

interface State{
    getAllProductDtoList: GetAllProductDto[] | undefined;
    isLoading: boolean
    isError: boolean
}

export default class GetAllProductPage extends Component<Props, State>{
    constructor(props:Props) {
        super(props);

        this.state = {
            getAllProductDtoList: undefined,
            isLoading: true,
            isError: false
        }
    }

    componentDidMount(){
        axios.get<GetAllProductDto[]>("http://localhost:8080/public/product")
            .then((response) =>{
                this.setState({
                    getAllProductDtoList: response.data,
                })
            })
            .catch(()=>{
                this.setState({
                    isError:true
                    })
            })
            .finally(()=>{
                this.setState({
                    isLoading: false
                })
            })

    }

    render() {
        return (
            <Container>
                <h1>Get All Products</h1>
                {
                    this.state.isLoading &&
                    <>
                        <Placeholder xs={6}/>
                        <Placeholder className="w-75"/> <Placeholder style={{width: '25%'}}/>
                    </>
                }
                {
                    this.state.isError &&
                    <h1>404</h1>
                }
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