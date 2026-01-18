'use client';
import { generatePaymentReminder } from "@/ai/flows/smart-notifications";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { groups } from "@/lib/data";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";

export function SmartNotificationForm() {
    const [selectedGroup, setSelectedGroup] = useState('');
    const [generatedMessage, setGeneratedMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleGenerate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedGroup) {
            toast({
                title: 'Error',
                description: 'Please select a group first.',
                variant: 'destructive',
            });
            return;
        }

        setIsLoading(true);
        setGeneratedMessage('');

        const group = groups.find(g => g.id === selectedGroup);
        if (!group) return;

        try {
            const input = {
                groupName: group.name,
                memberNames: ['Member A', 'Member B', 'Member C'], // Mocked for now
                depositAmount: parseFloat(group.deposit.replace(/[^0-9.-]+/g, "")),
                loanAmount: 5000, // Mocked
                interestRate: 2, // Mocked
                dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                pastPaymentHistory: 'good',
            };
            const result = await generatePaymentReminder(input);
            setGeneratedMessage(result.notificationMessage);
        } catch (error) {
            console.error(error);
            toast({
                title: 'AI Generation Failed',
                description: 'Could not generate the notification. Please try again.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleGenerate} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="smart-group">Select Group</Label>
                <Select onValueChange={setSelectedGroup} value={selectedGroup}>
                    <SelectTrigger id="smart-group">
                        <SelectValue placeholder="Select a group to generate reminders for" />
                    </SelectTrigger>
                    <SelectContent>
                        {groups.map(group => (
                            <SelectItem key={group.id} value={group.id}>{group.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading || !selectedGroup}>
                {isLoading ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                    </>
                ) : (
                    "Generate Reminder"
                )}
            </Button>

            {generatedMessage && (
                <div className="space-y-2 pt-4">
                    <Label htmlFor="generated-message">Generated Message</Label>
                    <Textarea
                        id="generated-message"
                        value={generatedMessage}
                        readOnly
                        className="min-h-[120px] bg-secondary"
                    />
                    <Button className="w-full" variant="secondary">
                        <Send className="mr-2 h-4 w-4" />
                        Send to Group
                    </Button>
                </div>
            )}
        </form>
    );
}
