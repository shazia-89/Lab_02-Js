Student Name: Shazia Azimi
Date" 02/26/2026

## Task 2: Common Solution Approach

All three implementations solve the same problem of managing a list of tasks. Each implementation allows adding tasks, removing tasks, and listing all tasks. The internal structure is different, but the overall behavior is the same.

## Similarities in Structure

All implementations use a tasks array to store task data and provide functions to add, remove, and list tasks.

## Similarities in Behavior

Each implementation performs the same operations and produces similar output when managing tasks.

## Differences Between Implementations

The first implementation uses an object literal.  
The second implementation uses a constructor function to create instances.  
The third implementation uses the module pattern with an IIFE to keep data private.

## Pattern Qualification (Rule of Three)

According to the Rule of Three, a solution becomes a pattern when it appears in at least three independent implementations. Since the task manager was implemented three times independently using different approaches, it qualifies as a true pattern rather than a proto-pattern.