import React from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from 'antd'

const allProduct = [
  { id: 1, name: "iphone", category: "mobile", price: 60000 },
  { id: 1, name: "samsung", category: "mobile", price: 30000 },
  { id: 1, name: "macBook", category: "laptop", price: 160000 }
]

const UseSearch = () => {

  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category')

  const filterProducts = allProduct.filter((p) => {
    if (p.category == category) {
      return true;
    }
  })


  return (
    <div>
      <h2 style={{marginBottom:'20px'}}>product</h2>
      <Button type='primary' style={{marginRight:"20px"}} onClick={() => setSearchParams({ category: "mobile" })}>mobile</Button>
      <Button type='primary'style={{marginRight:"20px"}} onClick={() => setSearchParams({ category: "laptop" })}>laptop</Button>
      <Button type='primary'style={{marginRight:"20px"}} onClick={() => setSearchParams({})}>cleare</Button>

      {filterProducts.map((product) => (
<div key={product.id}>
          <p>{product.name}-{product.price}</p>
        </div>
      )
        
      )}
    </div>
  )
}

export default UseSearch