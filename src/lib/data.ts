import { PlaceHolderImages } from './placeholder-images';

export const users = [
  { id: 'user1', name: 'Alex Minh', email: 'alex.minh@example.com', avatar: PlaceHolderImages.find(p => p.id === 'user1')?.imageUrl },
  { id: 'user2', name: 'Sarah Lee', email: 'sarah.lee@example.com', avatar: PlaceHolderImages.find(p => p.id === 'user2')?.imageUrl },
  { id: 'user3', name: 'Michael Chen', email: 'michael.chen@example.com', avatar: PlaceHolderImages.find(p => p.id === 'user3')?.imageUrl },
  { id: 'user4', name: 'Emily Rodriguez', email: 'emily.r@example.com', avatar: PlaceHolderImages.find(p => p.id === 'user4')?.imageUrl },
  { id: 'user5', name: 'David Kim', email: 'david.kim@example.com', avatar: PlaceHolderImages.find(p => p.id === 'user5')?.imageUrl },
  { id: 'user6', name: 'Jessica Wang', email: 'jessica.w@example.com', avatar: 'https://picsum.photos/seed/user6/40/40' },
  { id: 'user7', name: 'Chris Green', email: 'chris.g@example.com', avatar: 'https://picsum.photos/seed/user7/40/40' },
];

export const currentUser = users[0];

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

export const groups: {
  id: string;
  name: string;
  adminIds: string[];
  members: (typeof users[0])[];
  balance: string;
  deposit: string;
  transactions: {
    id: string;
    date: string;
    description: string;
    type: 'deposit' | 'withdrawal' | 'interest';
    amount: string;
  }[];
  messages: {
    id: string;
    senderId: string;
    senderName: string;
    text: string;
    timestamp: string;
  }[];
  loanRequests: {
    id: string;
    memberId: string;
    memberName: string;
    amount: number;
    reason: string;
    status: 'pending' | 'approved' | 'rejected' | 'paid';
  }[];
}[] = [
    {
        id: 'grp1',
        name: 'RAIN-30',
        adminIds: ['user1'],
        members: [
            users[0],
            users[1],
            users[2],
        ],
        balance: '₹75,000',
        deposit: '₹1,000',
        transactions: [
            { id: 'gtx1', date: '2024-07-01', description: 'Monthly Deposits', type: 'deposit', amount: '+₹3,000' },
            { id: 'gtx2', date: '2024-07-15', description: 'Loan to M. Chen', type: 'withdrawal', amount: '-₹5,000' },
            { id: 'gtx3', date: '2024-06-01', description: 'Monthly Deposits', type: 'deposit', amount: '+₹3,000' },
        ],
        messages: [
            { id: 'msg1', senderId: 'user1', senderName: 'Alex Minh', text: 'Hey everyone, reminder about the meeting tomorrow!', timestamp: '10:30 AM' },
            { id: 'msg2', senderId: 'user2', senderName: 'Sarah Lee', text: 'Thanks for the reminder, Alex!', timestamp: '10:31 AM' },
            { id: 'msg3', senderId: 'user1', senderName: 'Alex Minh', text: 'And please prepare your suggestions for the next investment.', timestamp: '10:32 AM' },
        ],
        loanRequests: [
            { id: 'lr1', memberId: 'user2', memberName: 'Sarah Lee', amount: 2000, reason: 'Emergency medical bill', status: 'pending' },
            { id: 'lr2', memberId: 'user3', memberName: 'Michael Chen', amount: 3500, reason: 'For home repairs', status: 'approved' },
        ]
    },
    {
        id: 'grp2',
        name: 'Summer-15',
        adminIds: ['user4'],
        members: [
            users[3],
            users[4],
        ],
        balance: '₹30,000',
        deposit: '₹1,000',
        transactions: [
             { id: 'gtx4', date: '2024-07-01', description: 'Monthly Deposits', type: 'deposit', amount: '+₹2,000' },
             { id: 'gtx5', date: '2024-06-01', description: 'Monthly Deposits', type: 'deposit', amount: '+₹2,000' },
        ],
        messages: [],
        loanRequests: []
    },
    {
        id: 'grp3',
        name: 'WINTER-50',
        adminIds: ['user1', 'user2'],
        members: [
            users[0],
            users[1],
            users[2],
            users[3],
            users[4],
            users[5],
            users[6]
        ],
        balance: '₹1,50,000',
        deposit: '₹1,500',
        transactions: [
             { id: 'gtx6', date: '2024-07-01', description: 'Monthly Deposits', type: 'deposit', amount: '+₹10,500' },
        ],
        messages: [],
        loanRequests: [
             { id: 'lr3', memberId: 'user5', memberName: 'David Kim', amount: 10000, reason: 'Business investment', status: 'rejected' },
        ]
    }
];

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
