export interface Expense {
  id?: number;
  title: string;
  description?: string;
  amount: number;
  category: string;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ExpenseSummary {
  totalExpenses: number;
  totalCount: number;
  averageExpense: number;
  categoryBreakdown: CategoryBreakdown[];
  monthlyExpenses: MonthlyExpense[];
}

export interface CategoryBreakdown {
  category: string;
  total: number;
  count: number;
}

export interface MonthlyExpense {
  date: string;
  total: number;
} 