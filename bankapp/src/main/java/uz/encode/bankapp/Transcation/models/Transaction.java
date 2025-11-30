package uz.encode.bankapp.Transcation.models;

import jakarta.persistence.*;
import lombok.*;
import uz.encode.bankapp.Account.models.Account;

import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data 
@NoArgsConstructor 
@AllArgsConstructor
public class Transaction {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type; // DEPOSIT, WITHDRAWAL, TRANSFER_IN, TRANSFER_OUT
    private Double amount;
    private LocalDateTime timestamp = LocalDateTime.now();
    private String description;

    @ManyToOne
    @JoinColumn(name = "from_account_id")
    private Account fromAccount;

    @ManyToOne
    @JoinColumn(name = "to_account_id")
    private Account toAccount;
}