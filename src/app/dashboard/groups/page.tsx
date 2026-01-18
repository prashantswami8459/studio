'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { groups as initialGroups, currentUser, users } from "@/lib/data";
import { PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function GroupsPage() {
    const [groups, setGroups] = useState(initialGroups);
    const [groupName, setGroupName] = useState('');
    const [deposit, setDeposit] = useState('');
    const [open, setOpen] = useState(false);

    const handleCreateGroup = (e: React.FormEvent) => {
        e.preventDefault();
        if(!groupName || !deposit) return;

        const newGroup = {
            id: `grp${groups.length + 1}`,
            name: groupName,
            adminIds: [currentUser.id],
            members: [currentUser],
            balance: '₹0',
            deposit: `₹${deposit}`,
            transactions: [],
        };
        // This is a client-side update. In a real app, this would be an API call.
        setGroups([...groups, newGroup]);
        setGroupName('');
        setDeposit('');
        setOpen(false);
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Groups</h1>
                    <p className="text-muted-foreground">Manage your savings groups and members.</p>
                </div>
                 <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Create Group
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <form onSubmit={handleCreateGroup}>
                            <DialogHeader>
                                <DialogTitle className="font-headline">Create New Group</DialogTitle>
                                <DialogDescription>
                                    Set up a new savings group. You'll be the admin.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Group Name
                                    </Label>
                                    <Input 
                                        id="name" 
                                        value={groupName} 
                                        onChange={(e) => setGroupName(e.target.value)} 
                                        placeholder="e.g., Mountain Movers" 
                                        className="col-span-3" 
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="deposit" className="text-right">
                                        Monthly Deposit (₹)
                                    </Label>
                                    <Input 
                                        id="deposit" 
                                        value={deposit} 
                                        onChange={(e) => setDeposit(e.target.value)}
                                        placeholder="1000" 
                                        type="number" 
                                        className="col-span-3" 
                                        required
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Create Group</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Your Groups</CardTitle>
                    <CardDescription>A list of all the groups you are a part of.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Group Name</TableHead>
                                <TableHead>Admins</TableHead>
                                <TableHead>Members</TableHead>
                                <TableHead>Fixed Monthly Deposit</TableHead>
                                <TableHead className="text-right">Group Balance</TableHead>
                                <TableHead>
                                    <span className="sr-only">Actions</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {groups.map((group) => {
                                const admins = group.adminIds.map(id => users.find(u => u.id === id)?.name).filter(Boolean);
                                return (
                                <TableRow key={group.id}>
                                    <TableCell className="font-medium">{group.name}</TableCell>
                                    <TableCell>{admins.join(', ')}</TableCell>
                                    <TableCell>{group.members.length}</TableCell>
                                    <TableCell>₹{group.deposit}</TableCell>
                                    <TableCell className="text-right font-headline">{group.balance}</TableCell>
                                    <TableCell className="text-right">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/dashboard/groups/${group.id}`}>Manage</Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )})}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
