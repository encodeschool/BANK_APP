package uz.encode.bankapp.Transcation.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import uz.encode.bankapp.Account.models.Account;
import uz.encode.bankapp.Account.repository.AccountRepository;
import uz.encode.bankapp.Transcation.dto.TransactionResponse;
import uz.encode.bankapp.Transcation.dto.TransferRequest;
import uz.encode.bankapp.Transcation.models.Transaction;
import uz.encode.bankapp.Transcation.repository.TransactionRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class TransactionService {
    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;

    public void deposit(String accountNumber, Double amount) {
        Account account = getAccountByNumber(accountNumber);

        account.setBalance(account.getBalance() + amount);
        accountRepository.save(account);

        Transaction tx = new Transaction();
        tx.setType("DEPOSIT");
        tx.setAmount(amount);
        tx.setDescription("Deposit");
        tx.setFromAccount(null);
        tx.setToAccount(account);
        tx.setTimestamp(LocalDateTime.now());
        transactionRepository.save(tx);
    }

    public void withdraw(String accountNumber, Double amount) {
        Account account = getAccountByNumber(accountNumber);

        if (account.getBalance() < amount) {
            throw new RuntimeException("Insufficient funds");
        }

        account.setBalance(account.getBalance() - amount);
        accountRepository.save(account);

        Transaction tx = new Transaction();
        tx.setType("WITHDRAWAL");
        tx.setAmount(amount);
        tx.setDescription("Withdrawal");
        tx.setFromAccount(account);
        tx.setToAccount(null);
        tx.setTimestamp(LocalDateTime.now());
        transactionRepository.save(tx);
    }

    public void transfer(String fromAccountNumber, TransferRequest request) {
        if (fromAccountNumber.equals(request.toAccountNumber())) {
            throw new RuntimeException("Cannot transfer to the same account");
        }

        Account fromAccount = getAccountByNumber(fromAccountNumber);
        Account toAccount = getAccountByNumber(request.toAccountNumber());

        if (fromAccount.getBalance() < request.amount()) {
            throw new RuntimeException("Insufficient funds");
        }

        // Update balances
        fromAccount.setBalance(fromAccount.getBalance() - request.amount());
        toAccount.setBalance(toAccount.getBalance() + request.amount());
        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        LocalDateTime now = LocalDateTime.now();

        // Outgoing transaction
        Transaction outgoing = new Transaction();
        outgoing.setType("TRANSFER_OUT");
        outgoing.setAmount(request.amount());
        outgoing.setDescription("Transfer to " + request.toAccountNumber());
        outgoing.setFromAccount(fromAccount);
        outgoing.setToAccount(toAccount);
        outgoing.setTimestamp(now);
        transactionRepository.save(outgoing);

        // Incoming transaction
        Transaction incoming = new Transaction();
        incoming.setType("TRANSFER_IN");
        incoming.setAmount(request.amount());
        incoming.setDescription("Transfer from " + fromAccountNumber);
        incoming.setFromAccount(fromAccount);
        incoming.setToAccount(toAccount);
        incoming.setTimestamp(now);
        transactionRepository.save(incoming);
    }

    // Helper method to avoid code duplication
    private Account getAccountByNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Recipient account not found!"));
    }

    // TransactionService.java
    public List<TransactionResponse> getTransactions(String accountNumber) {
        Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        return transactionRepository.findByFromAccountIdOrToAccountIdOrderByTimestampDesc(account.getId(), account.getId())
                .stream()
                .map(tx -> new TransactionResponse(
                    tx.getId(),
                    tx.getType(),
                    tx.getAmount(),
                    tx.getTimestamp(),
                    tx.getDescription(),
                    tx.getFromAccount() != null ? tx.getFromAccount().getAccountNumber() : null,
                    tx.getToAccount() != null ? tx.getToAccount().getAccountNumber() : null
                ))
                .sorted((a, b) -> b.timestamp().compareTo(a.timestamp()))
                .toList();
    }
}