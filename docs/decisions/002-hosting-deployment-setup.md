# ADR 002: Hosting and Deployment Setup

**Status:** Proposed

**Date:** 2026-01-08

**Issue:** #3

## Context

We need to deploy The Best List to Railway for staging/testing purposes and establish a CI/CD pipeline. The requirements are:

1. A staging environment for continuous testing
2. A branch strategy that supports Railway deployments
3. CI/CD automation for deployments
4. Ideally, PR preview deployments for testing before merging

Railway was already selected in ADR-001, but we need to determine:
- Branch strategy (main-only vs staging branch vs develop branch)
- Deployment triggers (auto-deploy on push vs manual vs PR-based)
- PR preview environment strategy
- Environment configuration management

## Options Considered

### Option 1: Main Branch Auto-Deploy (Simplest)

**Description:**
- Railway watches `main` branch
- Every merge to main automatically deploys to staging
- No separate staging branch
- Manual promotion to production when ready (future)

**Pros:**
- Simplest setup - minimal configuration
- Fast feedback loop - see changes immediately after merge
- Railway native auto-deploy (no GitHub Actions needed for deployment)
- One environment to manage initially
- Follows GitHub Flow pattern

**Cons:**
- Main branch must always be in deployable state
- No "staging gate" before deployment
- Can't test deployments before merging to main
- May need to revert commits if staging breaks

**Implementation:**
- Railway service configured to watch `main` branch
- Auto-deploy enabled in Railway
- Environment variables managed in Railway dashboard
- PR previews require Railway PR deploy feature (additional cost/config)

---

### Option 2: Staging Branch with Auto-Deploy

**Description:**
- Create a `staging` branch that Railway watches
- PRs merge to `staging` first, auto-deploy to Railway staging
- Periodically merge `staging` → `main` for production releases
- Main remains protected and production-ready

**Pros:**
- Staging branch acts as integration environment
- Main branch stays clean and production-ready
- Can batch multiple PRs before production release
- Clear separation of staging vs production code

**Cons:**
- Extra merge step (PR → staging → main)
- Two branches to maintain and keep in sync
- More complex workflow for contributors
- Risk of staging and main diverging
- Doesn't align well with single-developer workflow initially

**Implementation:**
- Create protected `staging` branch
- Railway watches `staging` branch
- GitHub branch protection on both `staging` and `main`
- PRs target `staging`, periodic releases to `main`

---

### Option 3: Main with Railway PR Previews

**Description:**
- Railway watches `main` branch for staging
- Enable Railway's PR Preview Deployments
- Each PR gets ephemeral preview deployment
- Preview deployments auto-destroyed when PR closes

**Pros:**
- Test changes in Railway environment before merging
- Isolated environments per PR
- Can share preview URLs with stakeholders
- Main branch is staging, previews are for testing

**Cons:**
- Railway PR previews cost extra (not on free tier)
- Ephemeral databases complicate testing (need seed data)
- More complex Railway configuration
- Each preview needs its own DB or shared DB (tricky)

**Implementation:**
- Railway PR Deploy feature enabled
- Railway.json config for preview environments
- Database strategy: either shared staging DB or ephemeral DBs per PR
- Preview URLs posted to PR automatically

---

### Option 4: GitHub Actions CI/CD Pipeline

**Description:**
- Use GitHub Actions to handle deployment
- Build and deploy on merge to `main`
- Can add custom checks, tests, migrations before deploy
- Railway CLI in GitHub Actions workflow

**Pros:**
- Full control over deployment process
- Can run tests, migrations, build checks before deploy
- Deploy logs visible in GitHub Actions
- Can implement custom preview deployment logic
- Works with Railway CLI

**Cons:**
- More complex setup than Railway auto-deploy
- Need to manage Railway API tokens in GitHub secrets
- Another workflow file to maintain
- Slower than Railway native deploys

**Implementation:**
- GitHub Actions workflow triggered on push to `main`
- Install Railway CLI in workflow
- Run tests → build → deploy sequence
- Railway token stored in GitHub secrets

## Recommendation

**Option 1: Main Branch Auto-Deploy** for the following reasons:

### Why Option 1?

1. **Current project stage**: Single developer (with AI assist), greenfield project
   - Don't need complex staging gates yet
   - Can iterate quickly without ceremony
   - Can add complexity later as team grows

2. **Railway native features**:
   - Auto-deploy is Railway's strength - use it
   - Simpler configuration = fewer moving parts
   - Fast deployment feedback

3. **GitHub Flow alignment**:
   - Work in feature branches (`claude/issue-X`)
   - PR to main includes review/approval gate
   - Main is always deployable to staging
   - When ready for production, we can add production environment

4. **Incremental complexity**:
   - Start simple, add PR previews later if needed (can upgrade to Option 3)
   - Can introduce staging branch later if team/workflow demands it (upgrade to Option 2)
   - Can add GitHub Actions checks later if needed (hybrid with Option 4)

### Implementation Plan (Option 1)

**Phase 1: Railway Setup**
1. Create Railway project linked to GitHub repo
2. Add PostgreSQL database to project
3. Configure environment variables (DATABASE_URL, etc.)
4. Set deployment branch to `main`
5. Enable auto-deploy
6. Configure build command: `npm run build`
7. Configure start command: `npm run start`
8. Add healthcheck endpoint (optional but recommended)

**Phase 2: Application Config**
1. Create `railway.json` for Railway-specific config (optional)
2. Ensure Prisma migrations run on deploy
3. Add seed data script for staging DB
4. Configure environment-specific settings

**Phase 3: Documentation**
1. Update README with deployment info
2. Document environment variables needed
3. Add Railway badge to README
4. Create deployment troubleshooting guide

**Phase 4: Validation**
1. Test deployment by merging a small PR
2. Verify database migrations work
3. Verify environment variables are correct
4. Test staging URL

### Future Enhancements (Not in this ADR)

When the project needs it, we can add:
- **Production environment**: Separate Railway service for production
- **PR previews**: If budget allows and testing requires it
- **CI/CD pipeline**: GitHub Actions for tests before deploy
- **Database migrations strategy**: More sophisticated migration handling
- **Monitoring**: Logging, error tracking, uptime monitoring

## Consequences

### Positive
- ✅ Quick setup - can be done in < 30 minutes
- ✅ Fast deployment feedback
- ✅ Simple mental model for contributors
- ✅ Leverages Railway's strengths
- ✅ Easy to upgrade to more complex setup later
- ✅ One staging URL to share with stakeholders

### Negative
- ❌ Main branch must always be deployable
- ❌ Can't test Railway-specific issues before merge
- ❌ No preview deployments without additional setup
- ❌ Deployment issues may require reverts

### Neutral
- Railway costs will be minimal initially (single service + DB)
- Will need Railway account with billing enabled
- Environment variables managed in Railway dashboard
- Deployment logs in Railway, not GitHub Actions

## Notes

- **Database migrations**: Railway can run Prisma migrations automatically using `npm run build` script that includes `prisma generate && prisma migrate deploy`
- **Environment variables**: Will need to document required env vars for others to replicate setup
- **Rollbacks**: Railway has built-in rollback to previous deployments
- **Domains**: Railway provides `.railway.app` subdomain, can add custom domain later
