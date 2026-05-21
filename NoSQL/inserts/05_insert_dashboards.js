db.dashboards.insertMany([
{
    name: "Sales Dashboard",
    widgets: [
        "monthly_sales",
        "top_products",
        "recent_orders"
    ],
    created_at: new Date()
},
{
    name: "Inventory Dashboard",
    widgets: [
        "stock_levels",
        "warehouse_status",
        "inventory_movements"
    ],
    created_at: new Date()
}
])