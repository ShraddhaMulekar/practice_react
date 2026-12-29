import { FetchData } from "../components/FetchData"

export const Home = ()=>{
    const handleDisplayProduct = ()=>{
        <FetchData />
    }
    return (
        <>
            <button onClick={handleDisplayProduct}>Check Products</button>
        </>
    )
}