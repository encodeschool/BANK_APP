package uz.encode.bankapp.Account.controller;

import java.util.List;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.RequiredArgsConstructor;
import uz.encode.bankapp.Account.dto.AccountResponse;
import uz.encode.bankapp.Account.models.Account;
import uz.encode.bankapp.Account.service.AccountService;
import uz.encode.bankapp.Transcation.service.TransactionService;
import uz.encode.bankapp.User.models.User;
import uz.encode.bankapp.User.service.UserService;

@RestController
@RequestMapping("/accounts")
@RequiredArgsConstructor
public class AccountController {
    private final AccountService accountService;
    private final TransactionService transactionService;
    private final UserService userService;

    @GetMapping
    public List<AccountResponse> getMyAccounts(Authentication authentication) {
        User user = userService.getCurrentUser(authentication); // Now works!
        return accountService.getUserAccounts(user.getId())
                .stream()
                .map(a -> new AccountResponse(a.getId(), a.getAccountNumber(), a.getBalance()))
                .toList();
    }
    
}