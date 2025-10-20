import { useEffect, useState } from "react"
import { ItemList } from "../ItemList/ItemList";
import "./ItemListContainer.css";


export const ItemListContainer = () => {
    const [products, setProducts] = useState([]);

    useEffect (() => {
        fetch("/data/products.json")
        .then((res)=>{
            if(!res.ok){
                throw new Error ("Hubo un error al buscar el producto");
            }
            return res.json();        
        })
        .then((data) => {
            setProducts(data);

        })
        .catch((err) => {
            console.log(err);
        });

    }, []);

    return (
        <section className="item-list-container">
            <h1>Bienvenidos</h1>
            <ItemList lista={products}/>
        </section>
    );
};