import React, { Component } from 'react';
import ProductCard from './ProductCard';
import Cart from './Cart';

export default class ShoppingDashboard extends Component {

    constructor(props) {
        super(props);

        this.state = {
            products: [
                { id: 1, name: "Laptop", price: 55000, category: "Electronics" },
                { id: 2, name: "Mobile", price: 25000, category: "Electronics" },
                { id: 3, name: "Headphones", price: 3000, category: "Accessories" },
                { id: 4, name: "Keyboard", price: 1500, category: "Accessories" }
            ],

            cart: []
        };
    }

    //add product to cart
    addToCart = (product) => {

        this.setState((prevState) => {

            const alreadyAdded = prevState.cart.some(
                item => item.id === product.id
            );

            if (alreadyAdded) {
                return null;
            }

            return {
                cart: [...prevState.cart, product]
            };
        });
    };

    //remove product from cart
    removeFromCart = (id) => {

        this.setState((prevState) => ({
            cart: prevState.cart.filter(
                product => product.id !== id
            )
        }));
    };

    //clear cart
    clearCart = () => {
        this.setState({
            cart: []
        });
    };

    render() {

        const { products, cart } = this.state;

        //calculate total price
        const total = cart.reduce(
            (sum, product) => sum + product.price, 0
        );

        return (
            <div className="container mt-4">

                <h2>Shopping Dashboard</h2>

                <hr />

                <h4>Available Products</h4>

                <div className="row">

                    {products.map(product => (

                        <div className="col-md-3" key={product.id}>

                            <ProductCard
                                product={product}
                                addToCart={this.addToCart}
                                isAdded={cart.some(
                                    item => item.id === product.id
                                )}
                            />

                        </div>

                    ))}

                </div>

                <hr />

                <Cart
                    cart={cart}
                    removeFromCart={this.removeFromCart}
                    clearCart={this.clearCart}
                />

                <hr />

                <h4>Total Price: ₹{total}</h4>

                {total > 50000 && (
                    <span className="badge bg-success">
                        Free Delivery Available
                    </span>
                )}

            </div>
        );
    }
}