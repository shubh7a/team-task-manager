# Contributing Guidelines

## Welcome! 👋

Thank you for your interest in contributing to Team Task Manager. This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Report issues responsibly
- Maintain professional communication

## Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/team-task-manager.git
cd team-task-manager

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/team-task-manager.git
```

### 2. Create a Feature Branch

```bash
# Update master
git fetch upstream
git checkout master
git merge upstream/master

# Create feature branch
git checkout -b feature/your-feature-name
```

### 3. Make Changes

- Follow the existing code style
- Keep commits atomic and descriptive
- Write clear commit messages
- Add comments for complex logic

### 4. Test Your Changes

```bash
# Backend
cd server
npm test

# Frontend
cd client
npm test
```

### 5. Push and Create Pull Request

```bash
# Push to your fork
git push origin feature/your-feature-name

# Create Pull Request on GitHub
# Link any related issues
# Provide clear description of changes
```

## Development Setup

### Quick Setup

```bash
# Install dependencies
npm install  # root
cd client && npm install
cd ../server && npm install

# Start development
npm run dev  # in root, or start each separately
```

### Environment Variables

Create `.env` files:

**server/.env**
```
NODE_ENV=development
PORT=5000
DB_URI=mongodb://localhost:27017/team-task-manager
JWT_SECRET=dev_secret_key_here
FRONTEND_URL=http://localhost:3000
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## Coding Standards

### JavaScript/React

```javascript
// Use ES6+ syntax
const myFunction = () => {
  // Implementation
};

// Use meaningful variable names
const isUserAuthenticated = true;

// Add comments for complex logic
// Calculate task completion percentage
const completionPercentage = (completedTasks / totalTasks) * 100;

// Use async/await
const fetchData = async () => {
  try {
    const response = await apiClient.get('/endpoint');
    return response.data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};
```

### Component Structure

```javascript
// Functional component with hooks
const MyComponent = ({ prop1, prop2 }) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Effect logic
  }, [dependencies]);

  const handleAction = () => {
    // Handler logic
  };

  return (
    <div>
      {/* JSX */}
    </div>
  );
};

export default MyComponent;
```

### Backend Structure

```javascript
// Controllers should be thin
export const createProject = asyncHandler(async (req, res) => {
  const { title, description } = req.body;
  // Validate input
  // Call business logic
  // Return response
});

// Use meaningful names
const getUserProjects = async (userId) => {
  // Implementation
};

// Handle errors properly
try {
  // Do something
} catch (error) {
  throw new AppError(`Failed to create project: ${error.message}`, 400);
}
```

## File Structure Guidelines

### Frontend
```
components/
├─ feature-name/
│  ├─ Component.jsx
│  ├─ Component.module.css (if needed)
│  └─ index.js
```

### Backend
```
controllers/
├─ featureController.js
│  ├─ createFeature()
│  ├─ getFeatures()
│  └─ updateFeature()
```

## Commit Message Convention

```
type(scope): subject

body (optional)
footer (optional)
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructuring
- `test` - Test updates
- `chore` - Build/dependency updates

**Examples:**
```
feat(projects): add project filtering
fix(tasks): resolve status update issue
docs(readme): update installation guide
refactor(auth): improve token handling
```

## Pull Request Guidelines

### PR Title Format
```
[TYPE] Brief description

Examples:
[FEATURE] Add task notifications
[FIX] Resolve login timeout issue
[DOCS] Update API documentation
```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123

## How to Test
1. Step 1
2. Step 2
3. Step 3

## Screenshots (if applicable)
[Add screenshots]

## Checklist
- [ ] Code follows style guidelines
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No breaking changes
```

## Testing Guidelines

### Frontend Tests
```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

### Backend Tests
```bash
# Run tests
npm test

# Run specific test file
npm test -- auth.test.js
```

### Test Naming Convention
```javascript
describe('Feature Name', () => {
  it('should do something specific', () => {
    // Test implementation
  });

  it('should handle error case', () => {
    // Error handling test
  });
});
```

## Documentation Guidelines

- Update README.md for user-facing changes
- Update API_DOCUMENTATION.md for API changes
- Add comments for complex logic
- Keep documentation up to date
- Use clear, simple language

## Review Process

1. **Automated Checks**
   - Linting
   - Tests
   - Build verification

2. **Code Review**
   - At least one approval
   - Feedback incorporated
   - No conflicts with main branch

3. **Merge**
   - Squash commits (if needed)
   - Merge to main branch
   - Delete feature branch

## Reporting Issues

### Issue Guidelines

**Good Issue Title:**
```
LoginForm displays validation errors incorrectly
```

**Bad Issue Title:**
```
Bug in form
```

### Issue Template

```markdown
## Description
Brief description of the issue

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Screenshots
[If applicable]

## Environment
- OS: Windows/Mac/Linux
- Browser: Chrome/Firefox/Safari
- Version: [App version]

## Possible Solution
[Optional]
```

## Development Tips

### Frontend Development
- Use React DevTools
- Check Console for errors
- Use Chrome DevTools Network tab
- Test responsive design

### Backend Development
- Use Postman/REST Client
- Check server logs
- Use MongoDB Compass
- Monitor database queries

### Debugging
```javascript
// Frontend
console.log('Debug info:', variable);
debugger; // Breakpoint

// Backend
console.error('Error:', error);
// Use VS Code debugger
```

## Performance Considerations

- Avoid unnecessary re-renders
- Use pagination for large datasets
- Optimize database queries
- Cache when appropriate
- Lazy load components

## Security Considerations

- Never commit secrets (.env files)
- Validate all inputs
- Use HTTPS
- Sanitize user data
- Keep dependencies updated

## Changelog

### Adding Changelog Entries

```markdown
## [1.1.0] - 2024-01-20

### Added
- New project templates feature
- Real-time task notifications

### Fixed
- Task status update bug
- Login session timeout issue

### Changed
- Improved dashboard performance
```

## Resources

- [Git Documentation](https://git-scm.com/doc)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)

## Questions?

- Check existing issues and discussions
- Review documentation
- Ask in pull request comments
- Create a discussion topic

## Thank You!

Your contributions help make Team Task Manager better! 🙏

---

**Happy Contributing!** 🚀
