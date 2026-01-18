import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Bot } from "lucide-react";
import { SmartNotificationForm } from "./smart-notification-form";

export default function NotificationsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold font-headline">Notifications</h1>
                <p className="text-muted-foreground">Send updates and reminders to your group members.</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Send Manual Notification</CardTitle>
                        <CardDescription>Craft and send a custom message to a group or all members.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="recipient">Recipient</Label>
                            <Select>
                                <SelectTrigger id="recipient">
                                    <SelectValue placeholder="Select recipients" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Members</SelectItem>
                                    <SelectItem value="rain-30">RAIN-30</SelectItem>
                                    <SelectItem value="summer-15">Summer-15</SelectItem>
                                    <SelectItem value="winter-50">WINTER-50</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="Type your message here..." className="min-h-[120px]" />
                        </div>
                        <Button>Send Notification</Button>
                    </CardContent>
                </Card>

                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline flex items-center gap-2">
                            <Bot className="text-primary" />
                            Smart Notification
                        </CardTitle>
                        <CardDescription>Use AI to generate personalized payment reminders based on group data.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <SmartNotificationForm />
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
