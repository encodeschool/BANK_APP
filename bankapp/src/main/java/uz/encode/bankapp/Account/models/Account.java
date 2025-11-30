package uz.encode.bankapp.Account.models;

import java.util.ArrayList;
import java.util.List;


import jakarta.persistence.*;
import lombok.*;
import uz.encode.bankapp.Transcation.models.Transaction;
import uz.encode.bankapp.User.models.User;

@Entity
@Table(name = "accounts")
@Data 
@NoArgsConstructor 
@AllArgsConstructor
public class Account {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String accountNumber;

    private Double balance = 0.0;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    
    @OneToMany(mappedBy = "fromAccount", cascade = CascadeType.ALL)
    private List<Transaction> outgoingTransactions = new ArrayList<>();

    @OneToMany(mappedBy = "toAccount", cascade = CascadeType.ALL)
    private List<Transaction> incomingTransactions = new ArrayList<>();
}