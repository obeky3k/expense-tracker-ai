/**
 * Setup script to add sample data for testing the Expense Tracker AI
 * Run this in the browser console after opening the application
 */

const sampleExpenses = [
  {
    id: '1701234567890-abc123',
    amount: 25.50,
    category: 'Food',
    description: 'Lunch at downtown restaurant',
    date: '2024-12-01',
    createdAt: new Date('2024-12-01T12:30:00Z').toISOString(),
    updatedAt: new Date('2024-12-01T12:30:00Z').toISOString()
  },
  {
    id: '1701234567891-def456',
    amount: 60.00,
    category: 'Transportation',
    description: 'Gas for the week',
    date: '2024-11-30',
    createdAt: new Date('2024-11-30T08:15:00Z').toISOString(),
    updatedAt: new Date('2024-11-30T08:15:00Z').toISOString()
  },
  {
    id: '1701234567892-ghi789',
    amount: 15.99,
    category: 'Entertainment',
    description: 'Netflix subscription',
    date: '2024-11-28',
    createdAt: new Date('2024-11-28T18:00:00Z').toISOString(),
    updatedAt: new Date('2024-11-28T18:00:00Z').toISOString()
  },
  {
    id: '1701234567893-jkl012',
    amount: 89.99,
    category: 'Shopping',
    description: 'New running shoes',
    date: '2024-11-25',
    createdAt: new Date('2024-11-25T14:22:00Z').toISOString(),
    updatedAt: new Date('2024-11-25T14:22:00Z').toISOString()
  },
  {
    id: '1701234567894-mno345',
    amount: 120.00,
    category: 'Bills',
    description: 'Electric bill',
    date: '2024-11-24',
    createdAt: new Date('2024-11-24T09:45:00Z').toISOString(),
    updatedAt: new Date('2024-11-24T09:45:00Z').toISOString()
  },
  {
    id: '1701234567895-pqr678',
    amount: 45.75,
    category: 'Food',
    description: 'Groceries for the week',
    date: '2024-11-23',
    createdAt: new Date('2024-11-23T16:30:00Z').toISOString(),
    updatedAt: new Date('2024-11-23T16:30:00Z').toISOString()
  },
  {
    id: '1701234567896-stu901',
    amount: 12.50,
    category: 'Transportation',
    description: 'Bus ticket',
    date: '2024-11-22',
    createdAt: new Date('2024-11-22T07:20:00Z').toISOString(),
    updatedAt: new Date('2024-11-22T07:20:00Z').toISOString()
  },
  {
    id: '1701234567897-vwx234',
    amount: 35.00,
    category: 'Entertainment',
    description: 'Movie tickets',
    date: '2024-11-20',
    createdAt: new Date('2024-11-20T19:45:00Z').toISOString(),
    updatedAt: new Date('2024-11-20T19:45:00Z').toISOString()
  },
  {
    id: '1701234567898-yza567',
    amount: 8.99,
    category: 'Other',
    description: 'Coffee shop',
    date: '2024-11-18',
    createdAt: new Date('2024-11-18T10:15:00Z').toISOString(),
    updatedAt: new Date('2024-11-18T10:15:00Z').toISOString()
  },
  {
    id: '1701234567899-bcd890',
    amount: 150.00,
    category: 'Bills',
    description: 'Internet bill',
    date: '2024-11-15',
    createdAt: new Date('2024-11-15T11:30:00Z').toISOString(),
    updatedAt: new Date('2024-11-15T11:30:00Z').toISOString()
  }
];

function loadSampleData() {
  try {
    localStorage.setItem('expense-tracker-data', JSON.stringify(sampleExpenses));
    console.log('✅ Sample data loaded successfully!');
    console.log(`📊 Added ${sampleExpenses.length} sample expenses`);
    console.log('🔄 Reloading page to show data...');
    window.location.reload();
  } catch (error) {
    console.error('❌ Error loading sample data:', error);
  }
}

function clearAllData() {
  try {
    localStorage.removeItem('expense-tracker-data');
    console.log('🗑️ All data cleared successfully!');
    console.log('🔄 Reloading page...');
    window.location.reload();
  } catch (error) {
    console.error('❌ Error clearing data:', error);
  }
}

// Export functions for use in console
window.loadSampleData = loadSampleData;
window.clearAllData = clearAllData;

console.log(`
🎉 Expense Tracker AI - Setup Utilities
=====================================

Available commands:
• loadSampleData() - Add sample expenses for testing
• clearAllData()   - Remove all stored expenses

To get started with sample data, run:
loadSampleData()
`);