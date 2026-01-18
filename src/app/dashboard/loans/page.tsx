import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { loans } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function LoansPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Loan Management</h1>
                    <p className="text-muted-foreground">Issue and track loans for group members.</p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Issue Loan
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle className="font-headline">Issue New Loan</DialogTitle>
                            <DialogDescription>
                                Provide loan details for a group member.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="member" className="text-right">
                                    Member Name
                                </Label>
                                <Input id="member" placeholder="e.g., John Doe" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="amount" className="text-right">
                                    Amount (₹)
                                </Label>
                                <Input id="amount" type="number" placeholder="5000" className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="interest" className="text-right">
                                    Interest Rate (%)
                                </Label>
                                <Input id="interest" type="number" placeholder="2" className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="due-date" className="text-right">
                                    Due Date
                                </Label>
                                <Input id="due-date" type="date" className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Issue Loan</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Active Loans</CardTitle>
                    <CardDescription>A list of all current and past loans.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Member Name</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Interest Rate</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {loans.map((loan) => (
                                <TableRow key={loan.id}>
                                    <TableCell className="font-medium">{loan.memberName}</TableCell>
                                    <TableCell>{loan.amount}</TableCell>
                                    <TableCell>{loan.interestRate}</TableCell>
                                    <TableCell>{loan.dueDate}</TableCell>
                                    <TableCell>
                                        <Badge variant={loan.status === 'Pending' ? 'destructive' : 'default'}>{loan.status}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Details</Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
