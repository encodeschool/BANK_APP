package uz.encode.bankapp;

import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import uz.encode.bankapp.Account.models.Account;
import uz.encode.bankapp.Account.repository.AccountRepository;
import uz.encode.bankapp.Transcation.dto.TransferRequest;
import uz.encode.bankapp.Transcation.models.Transaction;
import uz.encode.bankapp.Transcation.repository.TransactionRepository;
import uz.encode.bankapp.Transcation.service.TransactionService;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class TransactionServiceTest {

    @Mock
    private AccountRepository accountRepository;

    @Mock
    private TransactionRepository transactionRepository;

    @InjectMocks
    private TransactionService transactionService;

    private Account aliceAccount;
    private Account bobAccount;

    @BeforeEach
    void setUp() {
        aliceAccount = new Account();
        aliceAccount.setId(1L);
        aliceAccount.setAccountNumber("ACC1001");
        aliceAccount.setBalance(1000.0);

        bobAccount = new Account();
        bobAccount.setId(2L);
        bobAccount.setAccountNumber("ACC1002");
        bobAccount.setBalance(500.0);

        lenient().when(accountRepository.findByAccountNumber("ACC1001"))
            .thenReturn(Optional.of(aliceAccount));
    }



    @Test
    @Order(1)
    @DisplayName("Deposit should increase balance and save transaction")
    void deposit_Success() {
        transactionService.deposit("ACC1001", 500.0);

        assertEquals(1500.0, aliceAccount.getBalance());
        verify(accountRepository).save(aliceAccount);
        verify(transactionRepository).save(any(Transaction.class));
    }


    @Test
    @Order(2)
    @DisplayName("Withdraw should decrease balance when sufficient funds")
    void withdraw_Success() {
        transactionService.withdraw("ACC1001", 300.0);

        assertEquals(700.0, aliceAccount.getBalance());
        verify(accountRepository).save(aliceAccount);
        verify(transactionRepository).save(any(Transaction.class));
    }

    @Test
    @Order(3)
    @DisplayName("Withdraw should throw exception when insufficient funds")
    void withdraw_InsufficientFunds() {
        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> transactionService.withdraw("ACC1001", 2000.0));

        assertEquals("Insufficient funds", ex.getMessage());
        assertEquals(1000.0, aliceAccount.getBalance());
        verify(transactionRepository, never()).save(any());
    }


    @Test
    @Order(4)
    @DisplayName("Transfer should work between two valid accounts")
    void transfer_Success() {
        bobAccount = new Account();
        bobAccount.setId(2L);
        bobAccount.setAccountNumber("ACC1002");
        bobAccount.setBalance(500.0);

        when(accountRepository.findByAccountNumber("ACC1002"))
                .thenReturn(Optional.of(bobAccount));

        TransferRequest request = new TransferRequest("ACC1002", 400.0);

        transactionService.transfer("ACC1001", request);

        assertEquals(600.0, aliceAccount.getBalance());
        assertEquals(900.0, bobAccount.getBalance());

        verify(accountRepository, times(2)).save(any());
        verify(transactionRepository, times(2)).save(any());
    }

    @Test
    @Order(5)
    @DisplayName("Transfer to same account should be blocked")
    void transfer_SameAccount() {
        TransferRequest request = new TransferRequest("ACC1001", 100.0);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> transactionService.transfer("ACC1001", request));

        assertEquals("Cannot transfer to the same account", ex.getMessage());
    }

    @Test
    @Order(6)
    @DisplayName("Transfer to non-existing account should fail")
    void transfer_RecipientNotFound() {
        when(accountRepository.findByAccountNumber("ACC9999"))
                .thenReturn(Optional.empty());

        TransferRequest request = new TransferRequest("ACC9999", 100.0);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> transactionService.transfer("ACC1001", request));

        assertEquals("Recipient account not found!", ex.getMessage());
    }

    @Test
    @Order(7)
    @DisplayName("Transfer with insufficient funds should fail")
    void transfer_InsufficientFunds() {
        bobAccount = new Account();
        bobAccount.setId(2L);
        bobAccount.setAccountNumber("ACC1002");
        bobAccount.setBalance(500.0);

        when(accountRepository.findByAccountNumber("ACC1002"))
                .thenReturn(Optional.of(bobAccount));

        TransferRequest request = new TransferRequest("ACC1002", 2000.0);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> transactionService.transfer("ACC1001", request));

        assertEquals("Insufficient funds", ex.getMessage());
        assertEquals(1000.0, aliceAccount.getBalance());
        assertEquals(500.0, bobAccount.getBalance());
    }
}
