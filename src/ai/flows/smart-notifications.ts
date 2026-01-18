'use server';
/**
 * @fileOverview An AI agent that sends smart notifications for payment reminders.
 *
 * - generatePaymentReminder - A function that generates personalized payment reminders based on group deposit and loan data.
 * - SmartNotificationsInput - The input type for the generatePaymentReminder function.
 * - SmartNotificationsOutput - The return type for the generatePaymentReminder function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartNotificationsInputSchema = z.object({
  groupName: z.string().describe('The name of the group.'),
  memberNames: z.array(z.string()).describe('The names of the members in the group.'),
  depositAmount: z.number().describe('The fixed monthly deposit amount for the group.'),
  loanAmount: z.number().describe('The loan amount issued to members.'),
  interestRate: z.number().describe('The interest rate on the loan.'),
  dueDate: z.string().describe('The due date for the payment (YYYY-MM-DD).'),
  pastPaymentHistory: z.string().describe('The past payment history of the group members.'),
});
export type SmartNotificationsInput = z.infer<typeof SmartNotificationsInputSchema>;

const SmartNotificationsOutputSchema = z.object({
  notificationMessage: z.string().describe('The personalized payment reminder message.'),
});
export type SmartNotificationsOutput = z.infer<typeof SmartNotificationsOutputSchema>;

export async function generatePaymentReminder(input: SmartNotificationsInput): Promise<SmartNotificationsOutput> {
  return smartNotificationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartNotificationsPrompt',
  input: {schema: SmartNotificationsInputSchema},
  output: {schema: SmartNotificationsOutputSchema},
  prompt: `You are an AI assistant specialized in generating personalized payment reminder notifications for a group savings and loan management system.

  Based on the group's deposit and loan data, craft a notification message that encourages timely payments.
  Consider the following information to create the most effective and personalized message:

  Group Name: {{groupName}}
  Member Names: {{memberNames}}
  Deposit Amount: {{depositAmount}}
  Loan Amount: {{loanAmount}}
  Interest Rate: {{interestRate}}
  Due Date: {{dueDate}}
  Past Payment History: {{pastPaymentHistory}}

  Example of good messages:

  "Dear [Member Name], this is a friendly reminder that your monthly deposit of [Deposit Amount] is due on [Due Date]. Please make your payment on time to avoid late fees."

  "Hi [Member Name], your loan payment of [Loan Amount] with an interest rate of [Interest Rate] is due on [Due Date]. We noticed you have been late with the payment in the past, please make the payment as soon as possible to avoid penalties."

  "Hello [Member Name], we hope you are doing well. The payment of [Deposit Amount] is due on [DueDate]. Make your payment today to help achieve our group savings goal."

  Output the notification message in a professional and friendly tone. Be concise, clear, and encouraging.

  Notification Message:`, 
});

const smartNotificationsFlow = ai.defineFlow(
  {
    name: 'smartNotificationsFlow',
    inputSchema: SmartNotificationsInputSchema,
    outputSchema: SmartNotificationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
