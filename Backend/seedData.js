import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/User.model.js';
import { Income } from './models/Income.model.js';
import { Expense } from './models/Expense.model.js';

dotenv.config();

const seedData = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.DB_URL);
        console.log('✅ Connected to MongoDB');

        // Find the test user
        const user = await User.findOne({ email: 'Test001@gmail.com' });
        
        if (!user) {
            console.log('❌ User with email Test001@gmail.com not found!');
            console.log('Please signup with this email first.');
            process.exit(1);
        }

        console.log(`✅ Found user: ${user.fullName} (${user.email})`);

        // Clear existing data for this user
        await Income.deleteMany({ userId: user._id });
        await Expense.deleteMany({ userId: user._id });
        console.log('🗑️  Cleared existing transactions');

        // Generate dates for last 60 days
        const getRandomDate = (daysAgo) => {
            const date = new Date();
            date.setDate(date.getDate() - daysAgo);
            return date;
        };

        // Sample Income Data
        const incomeData = [
            { icon: '💼', source: 'Salary', amount: 5000, date: getRandomDate(5) },
            { icon: '💻', source: 'Freelance Project', amount: 1200, date: getRandomDate(10) },
            { icon: '📈', source: 'Investment Returns', amount: 800, date: getRandomDate(15) },
            { icon: '💼', source: 'Bonus', amount: 2000, date: getRandomDate(20) },
            { icon: '💻', source: 'Consulting', amount: 1500, date: getRandomDate(25) },
            { icon: '🎁', source: 'Gift', amount: 500, date: getRandomDate(30) },
            { icon: '💰', source: 'Side Business', amount: 900, date: getRandomDate(35) },
            { icon: '📊', source: 'Stock Dividends', amount: 400, date: getRandomDate(40) },
            { icon: '💼', source: 'Part-time Job', amount: 1100, date: getRandomDate(45) },
            { icon: '🏆', source: 'Prize Money', amount: 600, date: getRandomDate(50) },
            { icon: '💻', source: 'Freelance Design', amount: 850, date: getRandomDate(55) },
            { icon: '📈', source: 'Crypto Profit', amount: 700, date: getRandomDate(58) },
        ];

        // Sample Expense Data
        const expenseData = [
            { icon: '🍕', category: 'Food', amount: 120, date: getRandomDate(2) },
            { icon: '🚗', category: 'Transport', amount: 80, date: getRandomDate(3) },
            { icon: '🎬', category: 'Entertainment', amount: 150, date: getRandomDate(4) },
            { icon: '🏠', category: 'Rent', amount: 1500, date: getRandomDate(5) },
            { icon: '💡', category: 'Utilities', amount: 200, date: getRandomDate(6) },
            { icon: '🍔', category: 'Food', amount: 90, date: getRandomDate(8) },
            { icon: '👕', category: 'Shopping', amount: 300, date: getRandomDate(9) },
            { icon: '🏥', category: 'Healthcare', amount: 250, date: getRandomDate(12) },
            { icon: '📱', category: 'Subscriptions', amount: 50, date: getRandomDate(13) },
            { icon: '🚕', category: 'Transport', amount: 60, date: getRandomDate(14) },
            { icon: '🍿', category: 'Entertainment', amount: 100, date: getRandomDate(16) },
            { icon: '🍕', category: 'Food', amount: 75, date: getRandomDate(18) },
            { icon: '📚', category: 'Education', amount: 400, date: getRandomDate(20) },
            { icon: '⚽', category: 'Sports', amount: 180, date: getRandomDate(22) },
            { icon: '🎮', category: 'Entertainment', amount: 120, date: getRandomDate(24) },
            { icon: '🍔', category: 'Food', amount: 85, date: getRandomDate(26) },
            { icon: '🚌', category: 'Transport', amount: 45, date: getRandomDate(28) },
            { icon: '🛒', category: 'Groceries', amount: 220, date: getRandomDate(30) },
            { icon: '☕', category: 'Food', amount: 40, date: getRandomDate(32) },
            { icon: '🎵', category: 'Entertainment', amount: 90, date: getRandomDate(35) },
            { icon: '👔', category: 'Shopping', amount: 280, date: getRandomDate(38) },
            { icon: '🚗', category: 'Transport', amount: 95, date: getRandomDate(40) },
            { icon: '🍽️', category: 'Food', amount: 110, date: getRandomDate(42) },
            { icon: '🎪', category: 'Entertainment', amount: 140, date: getRandomDate(45) },
            { icon: '💊', category: 'Healthcare', amount: 180, date: getRandomDate(48) },
            { icon: '📱', category: 'Subscriptions', amount: 35, date: getRandomDate(50) },
            { icon: '🍕', category: 'Food', amount: 95, date: getRandomDate(52) },
            { icon: '🚕', category: 'Transport', amount: 70, date: getRandomDate(54) },
            { icon: '🎬', category: 'Entertainment', amount: 160, date: getRandomDate(56) },
            { icon: '🍔', category: 'Food', amount: 65, date: getRandomDate(58) },
        ];

        // Insert Income Data
        const incomeRecords = incomeData.map(income => ({
            userId: user._id,
            ...income
        }));
        await Income.insertMany(incomeRecords);
        console.log(`✅ Added ${incomeRecords.length} income records`);

        // Insert Expense Data
        const expenseRecords = expenseData.map(expense => ({
            userId: user._id,
            ...expense
        }));
        await Expense.insertMany(expenseRecords);
        console.log(`✅ Added ${expenseRecords.length} expense records`);

        // Calculate totals
        const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
        const totalExpense = expenseData.reduce((sum, item) => sum + item.amount, 0);
        const balance = totalIncome - totalExpense;

        console.log('\n📊 Summary:');
        console.log(`   Total Income: $${totalIncome.toFixed(2)}`);
        console.log(`   Total Expense: $${totalExpense.toFixed(2)}`);
        console.log(`   Balance: $${balance.toFixed(2)}`);
        console.log('\n✨ Dummy data added successfully!');
        console.log('You can now login and test all features.\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
