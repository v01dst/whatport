# Port dataset policy

whatport ships a curated offline dataset so lookups remain deterministic and network-free.

## Entry requirements

Each entry should include port number, transport protocol, service name, concise description, and category.

Entries should represent stable, recognizable service assignments rather than guesses about what a port might be used for.

## Adding an entry

When extending the dataset:
1. add the service to the source data;
2. add a lookup test;
3. add or update search/category coverage when appropriate;
4. verify JSON output remains stable;
5. document unusual or ambiguous assignments.

## Offline guarantee

The normal lookup path must not require a network request. Optional future dataset updates should remain separate from the deterministic built-in database.
