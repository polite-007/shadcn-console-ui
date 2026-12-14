# Shadcn Console UI - common tasks

UPSTREAM_REMOTE ?= upstream
UPSTREAM_BRANCH ?= main
UPSTREAM_URL ?= https://github.com/satnaing/shadcn-admin.git
ORIGIN_REMOTE ?= origin

.DEFAULT_GOAL := help

.PHONY: help install dev build preview lint format test update push

help: ## Show available targets
	@awk 'BEGIN {FS = ":.*##"; printf "\nUsage:\n  make \033[36m<target>\033[0m\n\nTargets:\n"} /^[a-zA-Z_-]+:.*?##/ { printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

install: ## Install dependencies
	pnpm install

dev: ## Start the dev server
	pnpm dev

build: ## Type-check and build for production
	pnpm build

preview: ## Preview the production build
	pnpm preview

lint: ## Run ESLint
	pnpm lint

format: ## Format the codebase with Prettier
	pnpm format

test: ## Run browser tests
	pnpm test

update: ## Fetch and merge upstream (satnaing/shadcn-admin) into the current branch
	@test -d .git || { echo "Not a git repository"; exit 1; }
	@git diff --quiet && git diff --cached --quiet || \
		{ echo "Working tree is not clean. Commit or stash your changes first."; exit 1; }
	@git remote get-url $(UPSTREAM_REMOTE) >/dev/null 2>&1 || \
		git remote add $(UPSTREAM_REMOTE) $(UPSTREAM_URL)
	git fetch $(UPSTREAM_REMOTE) --prune
	git merge --no-edit $(UPSTREAM_REMOTE)/$(UPSTREAM_BRANCH)
	@echo "Upstream merged. Run 'make push' to publish the current branch."

push: ## Push the current branch to origin
	git push -u $(ORIGIN_REMOTE) HEAD
