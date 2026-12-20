import React, { Component } from 'react';

export default class ProductCard extends Component {

    render() {
        const { product, addToCart, isAdded } = this.props;

        return (
            <div className="card p-3 m-2">
                <h5>{product.name}</h5>

                <p>Price: ₹{product.price}</p>
                <p>Category: {product.category}</p>

                {isAdded && (
                    <span className="badge bg-success mb-2">
                        Already Added
                    </span>
                )}

                <button
                    className="btn btn-primary"
                    onClick={() => addToCart(product)}
                    disabled={isAdded}
                >
                    Add to Cart
                </button>
            </div>
        );
    }
}