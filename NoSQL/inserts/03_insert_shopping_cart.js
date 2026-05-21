db.shopping_cart.insertMany([
{
    customer_id: 1,
    customer_name: "Carlos Ruiz",

    products: [
        {
            product_id: 1,
            name: "Galaxy S24",
            quantity: 1,
            price: 1200
        },
        {
            product_id: 3,
            name: "Nike Air Max",
            quantity: 2,
            price: 250
        }
    ],

    total: 1700,
    created_at: new Date()
},
{
    customer_id: 2,
    customer_name: "Maria Lopez",

    products: [
        {
            product_id: 2,
            name: "iPhone 15",
            quantity: 1,
            price: 1500
        }
    ],

    total: 1500,
    created_at: new Date()
}
])