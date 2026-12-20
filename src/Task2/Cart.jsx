import React, { Component } from 'react';

export default class Cart extends Component {

    render() {
        const { cart, removeFromCart, clearCart } = this.props;

        return (
            <div className="mt-4">

                <h3>Shopping Cart</h3>

                <p>Cart Items: {cart.length}</p>

                {cart.length === 0 ? (

                    <p>Your Cart is Empty</p>

                ) : (

                    <div>
                        {cart.map(product => (
                            <div key={product.id} className="card p-2 m-2">

                                <h5>{product.name}</h5>

                                <p>Price: ₹{product.price}</p>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => removeFromCart(product.id)}
                                >
                                    Remove
                                </button>

                            </div>
                        ))}

                        <button
                            className="btn btn-danger mt-2"
                            onClick={clearCart}
                        >
                            Clear Cart
                        </button>
                    </div>

                )}

            </div>
        );
    }
}