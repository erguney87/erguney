import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
    EXPENSES: '@expenses',
    DEBTS: '@debts',
    BUDGET: '@budget',
};

export const StorageService = {
    // Expenses
    getExpenses: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.EXPENSES);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error reading expenses', e);
            return [];
        }
    },

    saveExpense: async (expense) => {
        try {
            const currentExpenses = await StorageService.getExpenses();
            const newExpenses = [expense, ...currentExpenses];
            await AsyncStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(newExpenses));
            return true;
        } catch (e) {
            console.error('Error saving expense', e);
            return false;
        }
    },

    // Debts
    getDebts: async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.DEBTS);
            return jsonValue != null ? JSON.parse(jsonValue) : [];
        } catch (e) {
            console.error('Error reading debts', e);
            return [];
        }
    },

    saveDebt: async (debt) => {
        try {
            const currentDebts = await StorageService.getDebts();
            const newDebts = [debt, ...currentDebts];
            await AsyncStorage.setItem(STORAGE_KEYS.DEBTS, JSON.stringify(newDebts));
            return true;
        } catch (e) {
            console.error('Error saving debt', e);
            return false;
        }
    },

    // Budget
    getBudget: async () => {
        try {
            const value = await AsyncStorage.getItem(STORAGE_KEYS.BUDGET);
            return value != null ? parseFloat(value) : 15000; // Default budget
        } catch (e) {
            return 15000;
        }
    },

    setBudget: async (amount) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.BUDGET, amount.toString());
            return true;
        } catch (e) {
            return false;
        }
    },
};
