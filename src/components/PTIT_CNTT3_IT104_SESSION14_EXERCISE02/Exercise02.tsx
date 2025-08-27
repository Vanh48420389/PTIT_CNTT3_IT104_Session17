import React,{useState} from 'react'

type Product = {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

export default function Exercise02() {
    const [products, setProducts] = useState< Product[]>([
        {id:1, name:"Coca cola", price:10000, quantity:1},
        
    ]);

    const product = products[0];
  return (
    <div>
      <h2>Thoong tin sản phẩm</h2>
      <p>Id :{product.id}</p>
        <p>Name :{product.name}</p>
        <p>Price :{product.price}</p>
        <p>Quantity :{product.quantity}</p>
    </div>
  )
}
