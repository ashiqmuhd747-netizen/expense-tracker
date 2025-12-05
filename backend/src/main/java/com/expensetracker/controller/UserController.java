package com.expensetracker.controller;

import com.expensetracker.model.User;
import com.expensetracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    @Autowired
    private com.expensetracker.repository.BudgetRepository budgetRepository;
    
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        String password = payload.get("password");

        User user = userRepository.findByEmail(email);
        if (user == null) {
            user = new User(email, password);
            return userRepository.save(user);
        } else {
            if (user.getPassword().equals(password)) {
                return user;
            } else {
                throw new RuntimeException("Invalid password");
            }
        }
    }

    @GetMapping("/budget")
    public Double getBudget(@RequestParam String email) {
        com.expensetracker.model.Budget budget = budgetRepository.findByEmail(email);
        return budget != null ? budget.getAmount() : 5000.0;
    }

    @PostMapping("/budget")
    public void saveBudget(@RequestBody Map<String, Object> payload) {
        String email = (String) payload.get("email");
        Double amount = Double.valueOf(payload.get("amount").toString());
        
        com.expensetracker.model.Budget budget = budgetRepository.findByEmail(email);
        if (budget == null) {
            budget = new com.expensetracker.model.Budget(email, amount);
        } else {
            budget.setAmount(amount);
        }
        budgetRepository.save(budget);
    }
}
