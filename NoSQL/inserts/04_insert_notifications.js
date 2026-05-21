db.notifications.insertMany([
{
    title: "Welcome",
    message: "Welcome to the inventory system",
    user_id: 1,
    read: false,
    created_at: new Date()
},
{
    title: "Stock Alert",
    message: "Product stock is low",
    user_id: 2,
    read: false,
    created_at: new Date()
},
{
    title: "Purchase Completed",
    message: "Purchase order processed successfully",
    user_id: 3,
    read: true,
    created_at: new Date()
}
])