import { useParams } from "react-router-dom"

export const ProductDetails = ()=>{
    const {id} = useParams()
    // const [products, setProducts] = 

    const fetchProduct = async ()=>{
        try {
            const data = await fetch(`/products/${id}`)

        } catch (error) {
            
        }
    }
    return(
        <>
            <h1>Product Details page</h1>
        </>
    )
}