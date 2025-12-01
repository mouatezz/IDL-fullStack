package com.example.graphQL.input;

public record CourseInput(
    String name,
    String instructor,
    String category,
    String schedule
) {}
