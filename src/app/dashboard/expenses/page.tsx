'use client';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { expenseData, recentTransactions } from "@/lib/data";
import { Pie, PieChart, Cell } from "recharts";

const transactions = [
    { id: 'exp1', date: '2024-07-15', description: 'Groceries', category: 'Food', amount: '-₹2,500.00' },
    { id: 'exp2', date: '2024-07-14', description: 'Flight to Delhi', category: 'Travel', amount: '-₹8,000.00' },
    { id: 'exp3', date: '2024-07-12', description: 'Electricity Bill', category: 'Bills', amount: '-₹1,200.00' },
    { id: 'exp4', date: '2024-07-10', description: 'Monthly Deposit', category: 'Savings', amount: '+₹5,000.00' },
    { id: 'exp5', date: '2024-07-09', description: 'New Headphones', category: 'Shopping', amount: '-₹4,500.00' },
];

export default function ExpensesPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Personal Expenses</h1>
                <p className="text-muted-foreground">Track and categorize your income and expenses.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle className="font-headline">Transaction History</CardTitle>
                        <CardDescription>A detailed list of your recent transactions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {transactions.map(tx => (
                                    <TableRow key={tx.id}>
                                        <TableCell>{tx.date}</TableCell>
                                        <TableCell className="font-medium">{tx.description}</TableCell>
                                        <TableCell>
                                            <Badge variant={tx.category === 'Savings' ? 'default' : 'secondary'}>{tx.category}</Badge>
                                        </TableCell>
                                        <TableCell className={`text-right font-medium ${tx.amount.startsWith('+') ? 'text-primary' : 'text-destructive'}`}>
                                            {tx.amount}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                <Card className="col-span-4 lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="font-headline">Expense Breakdown</CardTitle>
                        <CardDescription>Your expense distribution for the current month.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-center items-center">
                        <ChartContainer
                            config={{ value: { label: "Value" } }}
                            className="mx-auto aspect-square h-[250px]"
                        >
                            <PieChart>
                                <ChartTooltip
                                    cursor={false}
                                    content={<ChartTooltipContent hideLabel />}
                                />
                                <Pie
                                    data={expenseData}
                                    dataKey="value"
                                    nameKey="category"
                                    innerRadius={60}
                                    strokeWidth={5}
                                >
                                    {expenseData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
