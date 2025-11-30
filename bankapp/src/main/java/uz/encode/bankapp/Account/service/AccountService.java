package uz.encode.bankapp.Account.service;

import java.util.List;

import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;
import uz.encode.bankapp.Account.models.Account;
import uz.encode.bankapp.Account.repository.AccountRepository;
import uz.encode.bankapp.User.models.User;
import uz.encode.bankapp.User.repository.UserRepository;

@Service
@RequiredArgsConstructor
public class AccountService {
    private final AccountRepository accountRepository;
    private final UserRepository userRepository;

    public Account createAccountForUser(User user) {
        Account account = new Account();
        account.setAccountNumber(generateAccountNumber());
        account.setBalance(0.0);
        account.setUser(user);
        return accountRepository.save(account);
    }

    public List<Account> getUserAccounts(Long id) {
        return accountRepository.findByUserId(id);
    }

    public Account findByAccountNumber(String number) {
        return accountRepository.findByAccountNumber(number)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }

    private String generateAccountNumber() {
        return "ACC" + System.currentTimeMillis();
    }
}