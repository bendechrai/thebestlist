# The Best List

[![Railway Deploy](https://railway.app/button.svg)](https://railway.app/template/thebestlist)

> The best ever todo list application in the world

The Best List reimagines task management with AI-powered intelligence, effortless usability, and novel organization paradigms.

## Features (In Development)

- **Effortless usability**: Keyboard shortcuts, intuitive navigation, mobile-first design
- **Multi-user collaboration**: Share lists with granular permission controls
- **AI-powered intelligence**: Natural language processing for smart task creation
- **Novel organization**: Moving beyond traditional list structures
- **Extensibility**: Voice input, MCP server integration, and more

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: tRPC (type-safe API layer)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Hosting**: Railway
- **Testing**: Vitest, Playwright, React Testing Library

## Deployment

This application is deployed to Railway with automatic deployments from the `main` branch.

**Staging Environment**: [Your Railway URL here]

For detailed deployment information, see [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Development

This project is built using an AI-driven development workflow. We use GitHub Issues for planning and Claude for implementation.

## Getting Started

### Local Development

```bash
# Clone the repository
git clone https://github.com/bendechrai/thebestlist.git
cd thebestlist

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your local database URL

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the application.

### Environment Variables

Copy `.env.example` to `.env` and configure:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: Your application URL
- `NEXTAUTH_SECRET`: Secret for NextAuth.js (generate with `openssl rand -base64 32`)

See `.env.example` for all required variables.

## Contributing

This project uses an AI-driven development workflow:

1. **File an issue** describing what you want to build
2. **Claude implements** the feature with tests
3. **Review the PR** and provide feedback
4. **Merge** when ready

See [CLAUDE.md](./CLAUDE.md) for detailed development workflow.

## Development Philosophy

- **Conversations, not code** - Describe what you want in GitHub Issues
- **Issues are the source of truth** - All decisions documented in issues and ADRs
- **Humans approve, Claude implements** - Product owner stays in control
- **Small iterations** - One feature per issue, one branch per issue
- **Quality through tests** - All changes include tests, CI enforces them

## Project Structure

```
thebestlist/
├── app/                   # Next.js app directory
├── lib/                   # Shared utilities and components
├── prisma/                # Database schema and migrations
├── docs/
│   ├── decisions/         # Architecture Decision Records (ADRs)
│   └── DEPLOYMENT.md      # Deployment guide
├── .github/
│   ├── workflows/         # CI/CD automation
│   └── ISSUE_TEMPLATE/    # Issue templates
├── CLAUDE.md              # Development workflow and instructions
├── package.json           # Dependencies and scripts
└── railway.json           # Railway deployment configuration
```

## Documentation

- [CLAUDE.md](./CLAUDE.md) - Development workflow and how to work with Claude
- [SETUP.md](./SETUP.md) - Project setup instructions
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) - Deployment guide for Railway
- [docs/decisions/](./docs/decisions/) - Architecture Decision Records (ADRs)

## License

MIT - Use this however you want.

---

Built with ❤️ and 🤖
