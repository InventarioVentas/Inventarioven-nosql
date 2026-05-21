db.audit_logs.insertMany([
{
    user_id: 1,
    action: "INSERT",
    collection: "product",

    new_data: {
        name: "Galaxy S24",
        price: 1200
    },

    created_at: new Date()
},
{
    user_id: 2,
    action: "UPDATE",
    collection: "inventory",

    old_data: {
        quantity: 20
    },

    new_data: {
        quantity: 30
    },

    created_at: new Date()
},
{
    user_id: 3,
    action: "DELETE",
    collection: "customer",

    old_data: {
        customer_name: "Pedro Gomez"
    },

    created_at: new Date()
}
])