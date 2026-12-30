import React from 'react'
import Card from '../Card'

const dashboardCount = [
    {
        title: "Total Products",
        count: 100,
        bgColor: "bg-blue-100",
        textColor: "text-blue-600",
    },
    {
        title: "Active Products",
        count: 80,
        bgColor: "bg-green-100",
        textColor: "text-green-600",
    },
    {
        title: "Inactive Products",
        count: 20,
        bgColor: "bg-gray-100",
        textColor: "text-gray-600",
    },
    {
        title: "Out of Stock",
        count: 60,
        bgColor: "bg-red-100",
        textColor: "text-red-600",
    },
    {
        title: "Low Stock",
        count: 10,
        bgColor: "bg-yellow-100",
        textColor: "text-yellow-600",
    },
];

const Dashboard = () => {
    return (
        <div className='grid grid-cols-4 gap-4'>
            {
                dashboardCount.map((item, index: number) => (
                    <Card key={index}>
                        <div className={`${item.bgColor} px-6 py-4`}>
                            <h1 className={`text-2xl font-medium ${item.textColor}`}>{item.title}</h1>

                            <h2 className={`text-xl font-bold ${item.textColor}`}>{item.count}</h2>
                        </div>
                    </Card>
                ))
            }
        </div>
    )
}

export default Dashboard