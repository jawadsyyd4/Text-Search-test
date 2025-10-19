import React, { useEffect, useState } from 'react'

const Home = () => {
    const PRODUCTS = [
        {
            id: 1,
            name: 'Phone',
            price: 720
        },
        {
            id: 2,
            name: 'PC',
            price: 1300
        },
        {
            id: 3,
            name: 'Mouse',
            price: 10
        },
        {
            id: 4,
            name: 'Keyboard',
            price: 20
        },
        {
            id: 5,
            name: 'Shoes',
            price: 90
        }
    ]
    const [searchValue, setSearchValue] = useState('')
    const [products] = useState(PRODUCTS)
    const [filteredProducts, setFilteredProducts] = useState(PRODUCTS)
    useEffect(() => {
        const lowerCaseInput = searchValue.toLowerCase()
        const results = products.filter(product => {
            return product.name.toLowerCase().includes(lowerCaseInput)
        })
        setFilteredProducts(results)
    }, [searchValue, products])
    const handleSearchChange = (event) => {
        setSearchValue(event.target.value)
    }
    return (
        <div>
            <div className="">
                <h1 className='text-3xl font-bold mb-4'>Search</h1>
            </div>
            <div className="mb-8">
                <input type="text" name="" id="" placeholder='Search by product name..'
                    value={searchValue} onChange={handleSearchChange}
                    className='w-full p-4 bg-white rounded' />
            </div>
            <h2 className='text-2xl font-semibold mb-4'>
                {filteredProducts.length} products were found.
            </h2>
            {filteredProducts.length > 0 ? (
                <div className='space-y-2'>{filteredProducts.map(product => (
                    <div key={product.id} className='flex flex-col justify-between items-start bg-white rounded p-2'>
                        <div>
                            <p>{product.name}</p>
                            <p>{product.price}</p>
                        </div>
                    </div>
                ))}</div>
            ) : (
                <div className="">
                    <p>No products found</p>
                </div>
            )}
        </div>
    )
}

export default Home
