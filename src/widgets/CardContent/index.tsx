import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart } from "lucide-react"

const CardContentTest = () => {
  return (
    <div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["Total Users", "Revenue", "Traffic", "Conversion Rate"].map((title, index) => (
              <Card key={index} className="hover:scale-110 transition-all duration-300 ease-in-out">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{title}</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{Math.floor(Math.random() * 1000)}</div>
                  <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Here you can display a table, chart, or any other relevant dashboard information.</p>
            </CardContent>
          </Card>
    </div>
  )
}

export default CardContentTest