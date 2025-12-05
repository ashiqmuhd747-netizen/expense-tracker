package com.expensetracker.controller;

import com.expensetracker.model.Expense;
import com.expensetracker.service.ExpenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    @Autowired
    private ExpenseService service;

    @GetMapping
    public List<Expense> getExpenses(@RequestParam String email) {
        return service.getExpensesByEmail(email);
    }

    @PostMapping
    public Expense createExpense(@RequestBody Expense expense) {
        // Default date to today if missing
        if (expense.getDate() == null) {
            expense.setDate(LocalDate.now());
        }
        return service.saveExpense(expense);
    }

    @DeleteMapping("/{id}")
    public void deleteExpense(@PathVariable Long id) {
        service.deleteExpense(id);
    }
}
