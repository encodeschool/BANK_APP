package uz.encode.bankapp.Account.dto;

public record AccountResponse(
    Long id,
    String accountNumber,
    Double balance
) {}