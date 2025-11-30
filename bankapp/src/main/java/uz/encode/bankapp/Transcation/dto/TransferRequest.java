package uz.encode.bankapp.Transcation.dto;

public record TransferRequest(String toAccountNumber, Double amount) {}