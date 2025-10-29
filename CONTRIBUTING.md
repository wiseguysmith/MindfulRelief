# Contributing to MindfulRelief Protocol

Thank you for your interest in contributing! This document provides guidelines and best practices.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment (OS, browser, wallet)
   - Screenshots if applicable

### Suggesting Features

1. Open a new issue with the `enhancement` label
2. Describe the feature clearly
3. Explain the use case and benefits
4. Consider implementation challenges

### Code Contributions

1. **Fork** the repository
2. **Create a branch**: `git checkout -b feature/your-feature-name`
3. **Make changes**: Follow our coding standards
4. **Test**: Ensure all tests pass, test manually
5. **Commit**: Write clear, descriptive commit messages
6. **Push**: `git push origin feature/your-feature-name`
7. **Pull Request**: Describe your changes clearly

## Coding Standards

### Solidity
- Follow [Solidity Style Guide](https://docs.soliditylang.org/en/latest/style-guide.html)
- Add NatSpec comments to all public functions
- Write tests for all new functions
- Maximum line length: 120 characters

### TypeScript/React
- Use TypeScript strict mode
- Follow ESLint rules
- Use functional components and hooks
- Prefer named exports
- Add JSDoc comments for complex functions

### Git Commits
- Use clear, descriptive messages
- Format: `type(scope): description`
- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example:
```
feat(donation): add anonymous donation option
fix(contract): correct dev fee calculation
docs(readme): update deployment instructions
```

## Development Process

1. Always test on testnet before mainnet
2. Write or update tests for new code
3. Update documentation if needed
4. Get code review before merging
5. Follow security best practices

## Questions?

Open a GitHub Discussion or contact `dev@mindfulrelief.org`

Thank you for contributing! 🙏

