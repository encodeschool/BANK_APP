package uz.encode.bankapp.Transcation.dto;

import java.time.LocalDateTime;

public record TransactionResponse(
    Long id,
    String type,
    Double amount,
    LocalDateTime timestamp,
    String description,
    String fromAccountNumber,
    String toAccountNumber
) {}