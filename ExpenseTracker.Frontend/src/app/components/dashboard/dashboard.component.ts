import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../../services/expense.service';
import { Expense, ExpenseSummary } from '../../models/expense.model';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  expenses: Expense[] = [];
  summary: ExpenseSummary | null = null;
  categories: string[] = [];
  loading = true;
  error = '';
  
  // Form data
  newExpense: Expense = {
    title: '',
    description: '',
    amount: 0,
    category: '',
    date: new Date().toISOString().split('T')[0]
  };
  
  editingExpense: Expense | null = null;
  showAddForm = false;

  // Chart configurations
  pieChartType: ChartType = 'pie';
  pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };
  pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  barChartType: ChartType = 'bar';
  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };
  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  constructor(private expenseService: ExpenseService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading = true;
    this.error = '';

    // Load expenses
    this.expenseService.getExpenses().subscribe({
      next: (expenses) => {
        this.expenses = expenses;
        this.loading = false;
      },
      error: (error) => {
        this.error = 'Failed to load expenses';
        this.loading = false;
        console.error('Error loading expenses:', error);
      }
    });

    // Load summary
    this.expenseService.getSummary().subscribe({
      next: (summary) => {
        this.summary = summary;
        this.updateCharts();
      },
      error: (error) => {
        console.error('Error loading summary:', error);
      }
    });

    // Load categories
    this.expenseService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  updateCharts(): void {
    if (!this.summary) return;

    // Update pie chart
    this.pieChartData = {
      labels: this.summary.categoryBreakdown.map(c => c.category),
      datasets: [{
        data: this.summary.categoryBreakdown.map(c => c.total),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40'
        ]
      }]
    };

    // Update bar chart
    this.barChartData = {
      labels: this.summary.monthlyExpenses.map(m => new Date(m.date).toLocaleDateString()),
      datasets: [{
        label: 'Daily Expenses',
        data: this.summary.monthlyExpenses.map(m => m.total),
        backgroundColor: '#36A2EB'
      }]
    };
  }

  addExpense(): void {
    if (!this.newExpense.title || !this.newExpense.category || this.newExpense.amount <= 0) {
      this.error = 'Please fill in all required fields';
      return;
    }

    // Format the expense data properly for the API
    const expenseData: Expense = {
      title: this.newExpense.title.trim(),
      description: this.newExpense.description?.trim() || '',
      amount: Number(this.newExpense.amount),
      category: this.newExpense.category.trim(),
      date: this.newExpense.date + 'T00:00:00' // Ensure proper date format
    };

    console.log('Sending expense data:', expenseData);

    this.expenseService.createExpense(expenseData).subscribe({
      next: (response) => {
        console.log('Expense created successfully:', response);
        this.loadData();
        this.resetForm();
        this.showAddForm = false;
        this.error = ''; // Clear any previous errors
      },
      error: (error) => {
        this.error = 'Failed to add expense: ' + (error.error?.message || error.message || 'Unknown error');
        console.error('Error adding expense:', error);
      }
    });
  }

  editExpense(expense: Expense): void {
    this.editingExpense = { 
      ...expense,
      date: expense.date.split('T')[0] // Convert to date format for input field
    };
  }

  updateExpense(): void {
    if (!this.editingExpense) return;

    // Format the expense data properly for the API
    const expenseData: Expense = {
      ...this.editingExpense,
      title: this.editingExpense.title.trim(),
      description: this.editingExpense.description?.trim() || '',
      amount: Number(this.editingExpense.amount),
      category: this.editingExpense.category.trim(),
      date: this.editingExpense.date + (this.editingExpense.date.includes('T') ? '' : 'T00:00:00')
    };

    console.log('Updating expense data:', expenseData);

    this.expenseService.updateExpense(this.editingExpense.id!, expenseData).subscribe({
      next: () => {
        console.log('Expense updated successfully');
        this.loadData();
        this.editingExpense = null;
        this.error = ''; // Clear any previous errors
      },
      error: (error) => {
        this.error = 'Failed to update expense: ' + (error.error?.message || error.message || 'Unknown error');
        console.error('Error updating expense:', error);
      }
    });
  }

  deleteExpense(id: number): void {
    if (confirm('Are you sure you want to delete this expense?')) {
      console.log('Deleting expense with ID:', id);
      
      this.expenseService.deleteExpense(id).subscribe({
        next: () => {
          console.log('Expense deleted successfully');
          this.loadData();
          this.error = ''; // Clear any previous errors
        },
        error: (error) => {
          this.error = 'Failed to delete expense: ' + (error.error?.message || error.message || 'Unknown error');
          console.error('Error deleting expense:', error);
        }
      });
    }
  }

  resetForm(): void {
    this.newExpense = {
      title: '',
      description: '',
      amount: 0,
      category: '',
      date: new Date().toISOString().split('T')[0]
    };
    this.error = '';
  }

  cancelEdit(): void {
    this.editingExpense = null;
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
    if (!this.showAddForm) {
      this.resetForm();
    }
  }
} 