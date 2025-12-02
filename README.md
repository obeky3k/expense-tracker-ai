# Expense Tracker AI

A modern, professional NextJS expense tracking application built with TypeScript and Tailwind CSS. This application helps users manage their personal finances with an intuitive interface, comprehensive analytics, and export capabilities.

![Expense Tracker AI](https://via.placeholder.com/800x400?text=Expense+Tracker+AI+Dashboard)

## ✨ Features

### Core Functionality
- **Add Expenses**: Create new expenses with amount, category, description, and date
- **View & Filter Expenses**: Browse expenses with advanced filtering by date range, category, and search
- **Edit & Delete**: Full CRUD operations on expenses
- **Data Persistence**: Uses localStorage for client-side data storage

### Categories
- 🍽️ Food
- 🚗 Transportation
- 🎬 Entertainment
- 🛍️ Shopping
- 💡 Bills
- 📋 Other

### Dashboard & Analytics
- **Summary Cards**: Total spending, monthly spending, daily averages, and expense counts
- **Spending Trends**: Interactive line chart showing monthly spending patterns
- **Category Breakdown**: Visual pie chart and detailed breakdown by category
- **Recent Expenses**: Quick view of latest transactions

### Data Management
- **Export to CSV**: Download expenses as CSV files
- **Form Validation**: Comprehensive client-side validation
- **Error Handling**: User-friendly error messages and loading states
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0 or higher
- npm or yarn package manager

### Installation

1. **Clone or download the project**
   ```bash
   # If using git
   git clone <repository-url>
   cd expense-tracker-ai

   # Or if you have the project files
   cd expense-tracker-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Data Storage**: localStorage

## 📱 Usage Guide

### Adding Your First Expense

1. Click **"Add Expense"** in the navigation or the dashboard button
2. Fill out the form:
   - **Amount**: Enter the expense amount (must be positive)
   - **Category**: Select from 6 predefined categories
   - **Description**: Brief description of the expense
   - **Date**: Date of the expense (cannot be future dated)
3. Click **"Add Expense"** to save

### Managing Expenses

1. Go to the **"Expenses"** page to view all expenses
2. Use the search bar to find specific expenses
3. Apply filters:
   - **Category**: Filter by expense category
   - **Date Range**: Set start and end dates
   - **Search**: Search in descriptions and categories
4. **Edit**: Click the edit icon on any expense
5. **Delete**: Click the trash icon (requires confirmation)

### Viewing Analytics

The dashboard provides comprehensive analytics:

- **Summary Cards**: Key metrics at a glance
- **Spending Trends**: 6-month trend analysis
- **Category Distribution**: See where your money goes
- **Recent Activity**: Latest expenses with quick access

### Exporting Data

1. Go to the **"Expenses"** page
2. Click the **"Export"** button
3. A CSV file will be downloaded with all your expense data

## 📊 Sample Data

To test the application with sample data, you can manually add a few expenses or use the browser's developer console:

```javascript
// Open browser console and run this to add sample data
const sampleExpenses = [
  {
    id: '1',
    amount: 25.50,
    category: 'Food',
    description: 'Lunch at downtown restaurant',
    date: '2024-12-01',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    amount: 60.00,
    category: 'Transportation',
    description: 'Gas for the week',
    date: '2024-11-30',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    amount: 15.99,
    category: 'Entertainment',
    description: 'Netflix subscription',
    date: '2024-11-28',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

localStorage.setItem('expense-tracker-data', JSON.stringify(sampleExpenses));
window.location.reload();
```

## 🎨 Design System

### Color Scheme
- **Primary**: Blue (#0ea5e9) - Professional and trustworthy
- **Success**: Green (#10b981) - Positive actions and confirmations
- **Warning**: Amber (#f59e0b) - Cautions and alerts
- **Danger**: Red (#ef4444) - Destructive actions and errors

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, hierarchical sizing
- **Body**: Regular weight, readable sizing

### Components
- **Cards**: Clean white backgrounds with subtle shadows
- **Buttons**: Consistent styling with hover states
- **Forms**: Clear labels, validation feedback
- **Charts**: Interactive with tooltips and legends

## 📱 Responsive Design

The application is fully responsive and tested on:
- **Desktop**: 1920px and down
- **Tablet**: 768px - 1024px
- **Mobile**: 320px - 767px

Key responsive features:
- Collapsible navigation menu on mobile
- Stacked layout for mobile devices
- Touch-friendly buttons and inputs
- Optimized chart sizing for small screens

## 🔧 Configuration

### Customizing Categories

To add or modify expense categories, update these files:

1. **Types**: `src/types/expense.ts`
2. **Constants**: `src/lib/constants.ts`

### Changing Colors

Update the color scheme in:
- **Tailwind Config**: `tailwind.config.ts`
- **Category Colors**: `src/lib/constants.ts`

### Storage Options

Currently uses localStorage. To implement a backend:
1. Modify `src/lib/storage.ts`
2. Update the hooks in `src/hooks/use-expenses.ts`
3. Add API endpoints as needed

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```

### Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── add/            # Add expense page
│   ├── expenses/       # Expenses list page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Dashboard page
├── components/         # React components
│   ├── charts/         # Chart components
│   ├── dashboard/      # Dashboard-specific components
│   ├── expenses/       # Expense-related components
│   ├── forms/          # Form components
│   ├── layout/         # Layout components
│   └── ui/             # Reusable UI components
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and services
└── types/              # TypeScript type definitions
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: Expenses not persisting
- **Solution**: Ensure localStorage is available and not full

**Issue**: Charts not displaying
- **Solution**: Check that you have expense data and refresh the page

**Issue**: Form validation errors
- **Solution**: Ensure all required fields are filled correctly

**Issue**: Mobile layout issues
- **Solution**: Clear browser cache and ensure latest version

### Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 📄 License

This project is built for educational and personal use. Feel free to modify and extend it for your own needs.

## 🤝 Contributing

This is a personal expense tracker project. If you'd like to suggest improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review the code comments and documentation
3. Open an issue in the repository

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**