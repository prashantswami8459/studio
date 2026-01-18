'use client';

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bell, CheckCircle } from "lucide-react";

// This component is now presentational and receives all data and functions as props.
export function GroupPendingLoans({ loans, isAdmin, onRemind, onMarkAsPaid, interestRate }) {

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Group Pending Loans</CardTitle>
                <CardDescription>Track and manage all active loans within the group.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Member</TableHead>
                            <TableHead>Principal</TableHead>
                            <TableHead>Interest ({interestRate}%)</TableHead>
                            <TableHead>Total Payable</TableHead>
                            <TableHead>Start Date</TableHead>
                            <TableHead>Repay Date</TableHead>
                            <TableHead>Days Left</TableHead>
                            <TableHead>Status</TableHead>
                            {isAdmin && <TableHead className="text-right">Actions</TableHead>}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loans.map(loan => (
                            <TableRow key={loan.id}>
                                <TableCell className="font-medium">{loan.memberName}</TableCell>
                                <TableCell>₹{loan.loanAmount.toFixed(2)}</TableCell>
                                <TableCell>₹{loan.interestAmount.toFixed(2)}</TableCell>
                                <TableCell>₹{loan.totalPayable.toFixed(2)}</TableCell>
                                <TableCell>{loan.loanStartDate}</TableCell>
                                <TableCell>{loan.repayDate}</TableCell>
                                <TableCell>{loan.daysLeft}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        loan.status === 'Pending' ? 'secondary' :
                                        loan.status === 'Paid' ? 'default' : 'destructive'
                                    }>{loan.status}</Badge>
                                </TableCell>
                                {isAdmin && (
                                    <TableCell className="text-right space-x-2">
                                        <Button size="sm" variant="outline" onClick={() => onRemind(loan.memberName)}>
                                            <Bell className="mr-2 h-4 w-4" />
                                            Remind
                                        </Button>
                                        <Button size="sm" onClick={() => onMarkAsPaid(loan.id)}>
                                            <CheckCircle className="mr-2 h-4 w-4" />
                                            Mark as Paid
                                        </Button>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}
                        {loans.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={isAdmin ? 9 : 8} className="h-24 text-center text-muted-foreground">
                                    No pending loans.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}