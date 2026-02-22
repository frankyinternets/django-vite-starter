# A simple Vite starter for my Django projects.

## Requirements

- [uv](https://docs.astral.sh/uv/) (Python package manager)
- [pnpm](https://pnpm.io/) (Node package manager)

## Setup

### 1. Install Python Stuff

```bash
uv sync
```

### 2. Install TS Stuff

```bash
cd app ; pnpm install
```

### 3. Run migrations

```bash
cd app ; uv run manage.py migrate
```

---

**You know the rest you filthy animal...**