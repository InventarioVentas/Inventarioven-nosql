db.user_activity.insertMany([
{
    user_id: 1,
    user_name: "Jhon Marin",
    action: "LOGIN",
    module: "Security",
    description: "Successful login",
    ip_address: "192.168.1.1",
    created_at: new Date()
},
{
    user_id: 2,
    user_name: "Carlos Lopez",
    action: "CREATE PRODUCT",
    module: "Products",
    description: "Created a new product",
    ip_address: "192.168.1.2",
    created_at: new Date()
},
{
    user_id: 3,
    user_name: "Laura Perez",
    action: "UPDATE INVENTORY",
    module: "Inventory",
    description: "Updated inventory stock",
    ip_address: "192.168.1.3",
    created_at: new Date()
},
{
    user_id: 4,
    user_name: "Maria Torres",
    action: "DELETE CUSTOMER",
    module: "Customers",
    description: "Deleted inactive customer",
    ip_address: "192.168.1.4",
    created_at: new Date()
},
{
    user_id: 5,
    user_name: "Carlos Ruiz",
    action: "LOGOUT",
    module: "Security",
    description: "User logout",
    ip_address: "192.168.1.5",
    created_at: new Date()
}
])