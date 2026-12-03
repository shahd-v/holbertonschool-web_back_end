# NoSQL: MongoDB tasks 0–5

This folder contains the six MongoDB shell scripts for the first six tasks of the Holberton NoSQL project.

Run command files with `mongo` (MongoDB 4.4):

```sh
mongo < 0-list_databases
mongo < 1-use_or_create_database
mongo my_db < 2-insert
mongo my_db < 3-all
mongo my_db < 4-match
mongo my_db < 5-count
```

Tasks 2–5 use the database name supplied on the `mongo` command line. Task 2 inserts `{ name: "Holberton school" }` into `school`; the remaining scripts list all documents, filter by that name, and print the collection count.
