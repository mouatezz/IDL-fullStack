package com.example.graphQL.model;

public record TranslateResponse(
    String input,
    String translated,
    String targetLanguage
) {}

