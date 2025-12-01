package com.example.graphQL.input;

public record StudentInput(
    String firstName,
    String lastName,
    String email,
    Long universityId
) {}
