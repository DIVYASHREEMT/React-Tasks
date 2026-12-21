
import React, { useState } from 'react'

export default function ProductsList() {

    const [products, setProducts] = useState([
        { id: 201, name: "Wireless Mouse", category: "Electronics", price: 799 },
        { id: 202, name: "Mechanical Keyboard", category: "Electronics", price: 2499 },
        { id: 203, name: "Office Chair", category: "Furniture", price: 6999 },
        { id: 204, name: "Desk Lamp", category: "Lighting", price: 1299 },
        { id: 205, name: "Water Bottle", category: "Accessories", price: 499 },
    ]);

    const [name, setName] = useState("")
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState("")
    const [editingId, setEditingId] = useState(null)

    // Add and Update
    const handleSubmit = (event) => {
        event.preventDefault();

        const productName = name.trim();
        const productCategory = category.trim();
        const productPrice = Number(price);

        if (!productName || !productCategory || !price ||
            !Number.isFinite(productPrice) || productPrice <= 0) {
            alert("Please Enter Valid Product Details");
            return;
        }

        if (editingId === null) {

            const nextId = products.length > 0
                ? Math.max(...products.map(p => p.id)) + 1
                : 201;

            setProducts([
                ...products,
                {
                    id: nextId,
                    name: productName,
                    category: productCategory,
                    price: productPrice
                }
            ]);

        } else {

            setProducts(products.map(product =>
                product.id === editingId
                    ? {
                        ...product,
                        name: productName,
                        category: productCategory,
                        price: productPrice
                    }
                    : product
            ));

            setEditingId(null);
        }

        clearForm();
    };

    // Clear Form
    const clearForm = () => {
        setName("");
        setCategory("");
        setPrice("");
    };

    // Delete
    const handleDelete = (id) => {
        if (window.confirm("Are you sure?")) {
            setProducts(products.filter(product => product.id !== id));
        }
    };

    // Edit
    const handleEdit = (product) => {
        setName(product.name);
        setCategory(product.category);
        setPrice(String(product.price));
        setEditingId(product.id);
    };

    return (
        <div align="center">

            <h4>
                {editingId !== null ? "Edit Product Form" : "Add Product Form"}
            </h4>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br />

                <input
                    type="text"
                    placeholder="Product Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                <br />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <br />

                <button type="submit">
                    {editingId !== null ? "Update Product" : "Add Product"}
                </button>

            </form>

            <h2>Products Info</h2>

            <table className="table table-hover table-dark">
                <thead>
                    <tr>
                        <th>ProductId</th>
                        <th>ProductName</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.name}</td>
                                <td>{product.category}</td>
                                <td>{product.price}</td>
                                <td>
                                    <button
                                        className="btn btn-danger me-2"
                                        onClick={() => handleDelete(product.id)}
                                    >
                                        Delete
                                    </button>

                                    <button
                                        className="btn btn-primary"
                                        onClick={() => handleEdit(product)}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">
                                No Products to Display
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    )
}
