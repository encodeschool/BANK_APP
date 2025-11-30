package uz.encode.bankapp.Transcation.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import uz.encode.bankapp.Transcation.dto.TransactionResponse;
import uz.encode.bankapp.Transcation.dto.TransferRequest;
import uz.encode.bankapp.Transcation.models.Transaction;
import uz.encode.bankapp.Transcation.service.TransactionService;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
public class TransactionController {
    private final TransactionService transactionService;

    @PostMapping("/deposit/{accountNumber}")
    public ResponseEntity<?> deposit(@PathVariable String accountNumber, @RequestBody Map<String, Double> body) {
        transactionService.deposit(accountNumber, body.get("amount"));
        return ResponseEntity.ok(Map.of("message", "Deposit successful"));
    }

    @PostMapping("/withdraw/{accountNumber}")
    public ResponseEntity<?> withdraw(@PathVariable String accountNumber, @RequestBody Map<String, Double> body) {
        transactionService.withdraw(accountNumber, body.get("amount"));
        return ResponseEntity.ok(Map.of("message", "Withdrawal successful"));
    }

    @PostMapping("/transfer/{fromAccountNumber}")
    public ResponseEntity<?> transfer(
            @PathVariable String fromAccountNumber,
            @RequestBody TransferRequest request) {

        try {
            transactionService.transfer(fromAccountNumber, request);
            return ResponseEntity.ok(Map.of("message", "Transfer successful"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{accountNumber}")
    public ResponseEntity<List<TransactionResponse>> getHistory(@PathVariable String accountNumber) {
        List<TransactionResponse> history = transactionService.getTransactions(accountNumber);
        return ResponseEntity.ok(history);
    }
}