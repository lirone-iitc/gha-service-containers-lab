# Lab: Service Containers — Run MongoDB During CI

## Goal

Configure a GitHub Actions workflow that spins up a temporary MongoDB service container
alongside your Node.js job, so integration tests can connect to a real database during CI.
You will learn how to declare a service, map its ports, and wire environment variables so
the application can reach the database at `localhost`.

## What you have

A small Node.js project with a task management module and integration tests:

| File | What it does |
|------|-------------|
| `src/tasks.js` | Three functions: `addTask`, `getTask`, `completeTask` — all talk to MongoDB |
| `test/tasks.test.js` | Two integration tests: inserts and retrieves a task, marks a task complete |

The tests connect to MongoDB using these environment variables:

| Variable | Used for |
|----------|---------|
| `DB_HOST` | Hostname of the MongoDB server |
| `DB_PORT` | Port (default `27017`) |
| `DB_USERNAME` | Auth username |
| `DB_PASSWORD` | Auth password |

Run locally (if you have MongoDB running): `npm install && npm test`

Without a running MongoDB instance the tests will fail immediately with a connection error —
that is expected. Your job is to provide one via a service container in the workflow.

## Acceptance criteria

The workflow you write must:

- [ ] Trigger on every push (any branch)
- [ ] Run on `ubuntu-latest` — the job must **not** have a `container:` key (runner-based job, not containerised)
- [ ] Define a `services:` block that starts a MongoDB container (`image: mongo`) with `MONGO_INITDB_ROOT_USERNAME` and `MONGO_INITDB_ROOT_PASSWORD` set, and port `27017` exposed via port mapping `27017:27017`
- [ ] Set job-level environment variables `DB_HOST: 127.0.0.1`, `DB_PORT: 27017`, `DB_USERNAME`, and `DB_PASSWORD` — values must match what you set in the service `env:` block
- [ ] Check out the code, set up Node.js 20, install dependencies with `npm install`, run `npm test`, and all steps must complete successfully

## Hints

- `services:` is a job-level key — it sits alongside `runs-on:`, not inside a `steps:` entry.
- Port mapping syntax is `HOST_PORT:CONTAINER_PORT`. Since the job runs directly on the runner (no `container:` block), the runner reaches the service via `localhost` / `127.0.0.1`, not via the service name.
- You'll need `actions/checkout@v4` to access the code and `actions/setup-node@v4` to install Node.js. Pass `node-version: '20'` to the setup action.
- Set `env:` at the **job level** (not step level) so the values are available to every step, including the test runner.
- The credentials you put in `MONGO_INITDB_ROOT_USERNAME` / `MONGO_INITDB_ROOT_PASSWORD` are temporary — they only exist for the duration of this workflow run. Use simple values like `root` / `example`.

## Where the workflow goes

Create your workflow at `.github/workflows/ci.yml`.
