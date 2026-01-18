'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { currentUser, groups as allGroups, users } from "@/lib/data";
import { ArrowLeft, Crown, PiggyBank, UserPlus, Users } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

export default function GroupDetailPage() {
    const params = useParams();
    const { toast } = useToast();
    const groupId = params.id as string;
    // Note: In a real app, you'd fetch this data from an API based on groupId
    const [group, setGroup] = useState(() => allGroups.find(g => g.id === groupId));

    const [interestRate, setInterestRate] = useState('');
    const [newAdminCandidate, setNewAdminCandidate] = useState<(typeof users)[0] | null>(null);

    if (!group) {
        return (
            <div className="text-center py-10">
                <p className="text-lg text-muted-foreground">Group not found.</p>
                 <Button variant="outline" asChild className="mt-4">
                    <Link href="/dashboard/groups">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Groups
                    </Link>
                </Button>
            </div>
        );
    }
    
    const admins = users.filter(u => group.adminIds.includes(u.id));
    const isCurrentUserAdmin = group.adminIds.includes(currentUser.id);

    const handleAddInterest = (e: React.FormEvent) => {
        e.preventDefault();
        const rate = parseFloat(interestRate);
        if (isNaN(rate) || rate <= 0) {
            toast({ title: "Invalid Rate", description: "Please enter a valid positive interest rate.", variant: 'destructive' });
            return;
        }

        // In a real app, this would be a backend call to calculate and add interest for each member
        console.log(`Adding ${rate}% interest to all members of ${group.name}`);
        toast({ title: "Success", description: `Interest of ${rate}% has been applied to all members.` });
        
        // Example of adding a transaction
        const newTransaction = {
            id: `gtx${group.transactions.length + 100}`,
            date: new Date().toISOString().split('T')[0],
            description: `Interest Applied (${rate}%)`,
            type: 'interest' as const,
            amount: `+₹${(parseFloat(group.balance.replace(/[^0-9.-]+/g,"")) * (rate/100)).toFixed(2)}`
        };

        const updatedGroup = { 
            ...group, 
            transactions: [newTransaction, ...group.transactions]
            // In real app, balance would also be updated.
        };
        setGroup(updatedGroup);

        setInterestRate('');
    };

    const handleMakeAdmin = () => {
        if (!newAdminCandidate || !group) return;

        // In a real app, this would be a backend call
        setGroup({ ...group, adminIds: [...group.adminIds, newAdminCandidate.id] });

        toast({
            title: "Success",
            description: `${newAdminCandidate.name} is now an admin of ${group.name}.`
        });

        setNewAdminCandidate(null); // Close the dialog
    };

    return (
        <div className="flex flex-col gap-8">
            <div>
                <Button variant="ghost" asChild>
                    <Link href="/dashboard/groups">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Groups
                    </Link>
                </Button>
                <h1 className="text-3xl font-bold font-headline mt-4">{group.name}</h1>
                <p className="text-muted-foreground">Manage details, members, and transactions for your group.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2"><PiggyBank/> Group History</CardTitle>
                            <CardDescription>A record of all transactions within the group.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Description</TableHead>
                                        <TableHead>Type</TableHead>
                                        <TableHead className="text-right">Amount</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {group.transactions.map(tx => (
                                        <TableRow key={tx.id}>
                                            <TableCell>{tx.date}</TableCell>
                                            <TableCell className="font-medium">{tx.description}</TableCell>
                                            <TableCell>
                                                <Badge variant={tx.type === 'deposit' ? 'default' : tx.type === 'interest' ? 'secondary' : 'outline'}>{tx.type}</Badge>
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

                    {isCurrentUserAdmin && (
                         <Card>
                            <CardHeader>
                                <CardTitle className="font-headline">Admin Actions</CardTitle>
                                <CardDescription>Manage administrative tasks for this group.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleAddInterest} className="flex items-end gap-4">
                                    <div className="flex-grow space-y-2">
                                        <Label htmlFor="interest">Add Interest to All Members (%)</Label>
                                        <Input 
                                            id="interest" 
                                            type="number" 
                                            placeholder="e.g., 1.5"
                                            value={interestRate}
                                            onChange={(e) => setInterestRate(e.target.value)}
                                            step="0.1"
                                            min="0"
                                            required
                                        />
                                    </div>
                                    <Button type="submit">Apply Interest</Button>
                                </form>
                            </CardContent>
                        </Card>
                    )}
                </div>

                <div className="lg:col-span-1 space-y-6">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Group Stats</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-sm">
                             <div className="flex justify-between">
                                <span className="text-muted-foreground">Group Balance:</span>
                                <span className="font-medium font-headline">{group.balance}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Monthly Deposit:</span>
                                <span className="font-medium">{group.deposit}/member</span>
                            </div>
                              <div className="flex justify-between">
                                <span className="text-muted-foreground">Admins:</span>
                                <span className="font-medium text-right">{admins.map(a => a.name).join(', ')}</span>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="font-headline flex items-center gap-2"><Users/> Members ({group.members.length})</CardTitle>
                             {isCurrentUserAdmin && (
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <Button variant="ghost" size="sm">
                                            <UserPlus className="mr-2 h-4 w-4" /> Add
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Add a New Member</DialogTitle>
                                            <DialogDescription>Select a user to add to {group.name}.</DialogDescription>
                                        </DialogHeader>
                                        <p className="text-sm text-muted-foreground py-4">Member management feature coming soon.</p>
                                        <DialogFooter>
                                            <Button disabled>Add Member</Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            )}
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {group.members.map(member => (
                                <div key={member.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-9 w-9">
                                            <AvatarImage src={member.avatar} alt={member.name} />
                                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{member.name}</p>
                                            <p className="text-xs text-muted-foreground">{member.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        {group.adminIds.includes(member.id) ? (
                                            <TooltipProvider>
                                                <Tooltip>
                                                    <TooltipTrigger>
                                                        <Crown className="h-5 w-5 text-amber-500" />
                                                    </TooltipTrigger>
                                                    <TooltipContent>
                                                        <p>Group Admin</p>
                                                    </TooltipContent>
                                                </Tooltip>
                                            </TooltipProvider>
                                        ) : isCurrentUserAdmin ? (
                                            <Button variant="outline" size="sm" onClick={() => setNewAdminCandidate(member)}>
                                                Make Admin
                                            </Button>
                                        ) : null}
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                </div>
            </div>
            <AlertDialog open={!!newAdminCandidate} onOpenChange={(open) => !open && setNewAdminCandidate(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Make Group Admin?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Are you sure you want to make <span className="font-semibold">{newAdminCandidate?.name}</span> a new admin? They will be able to manage the group settings and members.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleMakeAdmin}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
