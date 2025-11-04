# Contributing to AI SEO Studio

Thank you for your interest in contributing to AI SEO Studio! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `pnpm install`
3. Set up environment variables (see `.env.example`)
4. Start development services: `pnpm dev:stack`
5. Run the application: `pnpm dev:all`

## Code Style

- **TypeScript**: Follow ESLint rules, use strict type checking
- **Python**: Follow PEP 8, use type hints
- **Commits**: Use conventional commits format
  - `feat:` - New features
  - `fix:` - Bug fixes
  - `docs:` - Documentation changes
  - `test:` - Test additions/changes
  - `refactor:` - Code refactoring
  - `chore:` - Maintenance tasks

## Testing

- Write tests for all new features
- Ensure existing tests pass: `pnpm test`
- Maintain code coverage above 70%
- Test both happy paths and error cases

## Pull Request Process

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes with clear, focused commits
3. Add tests for new functionality
4. Update documentation as needed
5. Ensure all tests and linting pass
6. Push your branch and create a pull request
7. Wait for review and address feedback

## Pull Request Checklist

- [ ] Code follows project style guidelines
- [ ] Tests added/updated and passing
- [ ] Documentation updated
- [ ] No breaking changes (or clearly documented)
- [ ] Commit messages are clear and conventional
- [ ] PR description explains what and why

## Areas for Contribution

- **Features**: New AI capabilities, UI improvements, integrations
- **Tests**: Increase coverage, add edge cases
- **Documentation**: Tutorials, examples, API docs
- **Performance**: Optimization, caching, efficiency
- **Bug Fixes**: Address open issues
- **Refactoring**: Code quality improvements

## Questions?

Open an issue for discussion before major changes.

Thank you for contributing! 🙏

