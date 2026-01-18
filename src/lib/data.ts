import { PlaceHolderImages } from './placeholder-images';

export const currentUser = {
  name: 'Alex Minh',
  email: 'alex.minh@example.com',
  avatar: PlaceHolderImages.find(p => p.id === 'user1')?.imageUrl,
};

export const dashboardStats = [
  {
    title: "Total Balance",
    value: "₹54,232",
    change: "+2.5%",
    description: "Compared to last month",
  },
  {
    title: "Monthly Deposit",
    value: "₹5,000",
    change: "+1.2%",
    description: "Fixed monthly contribution",
  },
  {
    title: "Loan Summary",
    value: "₹15,000",
    change: "-10.0%",
    description: "Total active loans",
  },
  {
    title: "Group Balance",
    value: "₹1,25,000",
    change: "+5.8%",
    description: "Across all groups",
  },
];

export const expenseData = [
  { category: 'Food', value: 400, fill: 'hsl(var(--chart-1))' },
  { category: 'Travel', value: 300, fill: 'hsl(var(--chart-2))' },
  { category: 'Bills', value: 300, fill: 'hsl(var(--chart-3))' },
  { category: 'Shopping', value: 200, fill: 'hsl(var(--chart-4))' },
  { category: 'Other', value: 278, fill: 'hsl(var(--chart-5))' },
];

export const recentTransactions = [
  {
    id: "txn1",
    name: 'Sarah Lee',
    email: 'sarah.lee@example.com',
    amount: '+₹1,000.00',
    type: 'deposit',
    avatar: PlaceHolderImages.find(p => p.id === 'user2')?.imageUrl,
  },
  {
    id: "txn2",
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    amount: '-₹500.00',
    type: 'expense',
    avatar: PlaceHolderImages.find(p => p.id === 'user3')?.imageUrl,
  },
  {
    id: "txn3",
    name: 'Emily Rodriguez',
    email: 'emily.r@example.com',
    amount: '+₹1,000.00',
    type: 'deposit',
    avatar: PlaceHolderImages.find(p => p.id === 'user4')?.imageUrl,
  },
  {
    id: "txn4",
    name: 'David Kim',
    email: 'david.kim@example.com',
    amount: '+₹1,000.00',
    type: 'deposit',
    avatar: PlaceHolderImages.find(p => p.id === 'user5')?.imageUrl,
  },
];

export const groups = [
    {
        id: 'grp1',
        name: 'RAIN-30',
        members: 30,
        balance: '₹75,000',
        deposit: '₹1,000',
    },
    {
        id: 'grp2',
        name: 'Summer-15',
        members: 15,
        balance: '₹30,000',
        deposit: '₹1,000',
    },
    {
        id: 'grp3',
        name: 'WINTER-50',
        members: 50,
        balance: '₹1,50,000',
        deposit: '₹1,500',
    }
]

export const loans = [
    {
        id: 'loan1',
        memberName: 'Michael Chen',
        amount: '₹5,000',
        interestRate: '2%',
        dueDate: '2024-07-30',
        status: 'Pending',
    },
    {
        id: 'loan2',
        memberName: 'David Kim',
        amount: '₹10,000',
        interestRate: '2.5%',
        dueDate: '2024-08-15',
        status: 'Pending',
    },
     {
        id: 'loan3',
        memberName: 'Sarah Lee',
        amount: '₹2,500',
        interestRate: '1.5%',
        dueDate: '2024-07-25',
        status: 'Paid',
    }
]
