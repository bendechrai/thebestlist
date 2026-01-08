# ADR 002: Hosting and Deployment Setup

## Status
Approved (2026-01-08)

## Context
The Best List needs a deployment strategy for Railway that enables rapid iteration while maintaining code quality. Key requirements:

- Deploy to Railway staging environment for continuous testing
- Enable product owner to test changes before they reach staging
- Maintain simple workflow during single-developer phase
- Allow for easy expansion as team grows
- Keep deployment fast and reliable

The product owner specifically requested:
- Railway staging site deployment
- Ability to test work before pushing to staging
- Starting branch to work from
- CI/CD for automated deployment

## Decision

### Main Branch Auto-Deploy (Recommended - Option 1)

Railway will watch the `main` branch and automatically deploy on every merge. This follows GitHub Flow:

1. Create feature branch from `main`
2. Implement changes and open PR
3. Product owner reviews and merges PR
4. Railway automatically deploys `main` to staging
5. Test on staging environment

**Deployment Configuration:**
- Railway project linked to GitHub repository
- Auto-deploy enabled on `main` branch
- PostgreSQL database provisioned in Railway
- Environment variables managed in Railway dashboard
- Build command: `npm run build` (includes Prisma migrations)
- Start command: `npm start`

**Branch Strategy:**
- `main` branch = staging environment
- Feature branches for all development work
- All PRs must pass CI checks before merge
- PRs reviewed before merge (human approval gate)

## Consequences

### Positive
- **Simple mental model**: One branch = one environment during single-developer phase
- **Fast feedback loop**: Changes deploy immediately after PR merge
- **Leverages Railway native features**: No custom CI/CD complexity
- **Cost-effective**: Single staging environment, no extra preview deployments
- **Single staging URL**: Easy to share and bookmark
- **Future-proof**: Can easily add PR previews, staging branch, or GitHub Actions later
- **Setup time**: Under 30 minutes to configure

### Negative
- **Main must be deployable**: Cannot merge broken code (mitigated by PR reviews)
- **No Railway-specific testing pre-merge**: Cannot test Railway environment issues before merge to main
- **No PR preview environments**: Product owner cannot test in deployed environment before merge (acceptable trade-off at current scale)

### Neutral
- **Railway-specific issues discovered post-merge**: If deployment fails, fix forward with new PR
- **Can upgrade deployment strategy later**: Option to add staging branch or PR previews when needed
- **Testing happens locally first**: Rely on local testing and CI checks before merge

## Alternatives Considered

### Option 2: Staging Branch with Auto-Deploy
Add a `staging` branch between feature branches and `main`:
- Feature → PR to `staging` → Deploy to Railway → Test → Merge to `main`
- **Rejected**: Adds ceremony and merge conflicts, better suited for multi-developer teams

### Option 3: Main Branch + PR Preview Environments
Railway deploys both `main` and preview environments for each PR:
- Feature → PR → Railway creates preview environment → Test → Merge to `main`
- **Rejected**: Costs extra money per PR, overkill for single-developer workflow

### Option 4: GitHub Actions CI/CD Pipeline
Build and deploy via GitHub Actions instead of Railway auto-deploy:
- More control over deployment process
- Can add custom checks and steps
- **Rejected**: Adds complexity, Railway's native auto-deploy is simpler and faster

## Implementation Notes

### Phase 1: Railway Setup (Product Owner)
1. Create Railway project from dashboard
2. Link to GitHub repository (`bendechrai/thebestlist`)
3. Add PostgreSQL service
4. Configure deployment settings:
   - Watch branch: `main`
   - Enable auto-deploy
5. Set environment variables (see documentation)
6. Trigger initial deployment

### Phase 2: Application Configuration (Claude)
1. Update `package.json` with deployment scripts
2. Ensure Prisma migrations run on build
3. Add Railway-specific configuration if needed
4. Document environment variables required

### Phase 3: Documentation (Claude)
1. Update README with deployment information
2. Document required environment variables
3. Add Railway status badge to README
4. Document deployment workflow for contributors

## References
- Railway Docs: https://docs.railway.app/
- GitHub Flow: https://guides.github.com/introduction/flow/
- Issue: #3
