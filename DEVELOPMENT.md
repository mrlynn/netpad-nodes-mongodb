# Development Guide

This guide explains how to develop, test, and publish NetPad community nodes.

## Quick Start

1. **Clone and Setup**
   ```bash
   git clone https://github.com/netpad-io/netpad-nodes-mongodb.git
   cd netpad-nodes-mongodb
   npm install
   ```

2. **Development Workflow**
   ```bash
   # Watch for changes and auto-compile
   npm run watch
   
   # In another terminal, link for local testing
   npm link
   
   # In your NetPad project directory
   npm link netpad-nodes-mongodb
   ```

3. **Testing in NetPad**
   - Start NetPad: `npm run dev`
   - Go to Community Nodes page
   - Your package should appear in "Installed" tab
   - Drag nodes from Node Palette to test

## Package Structure

```
netpad-nodes-mongodb/
├── src/
│   ├── nodes/           # React components for node UI
│   ├── executors/       # Node execution logic
│   ├── credentials/     # Credential configuration UI
│   └── types/           # TypeScript type definitions
├── dist/                # Compiled output (auto-generated)
├── .github/workflows/   # CI/CD automation
└── package.json         # NetPad configuration
```

## Creating New Nodes

### 1. Node Component (UI)
Create a React component in `src/nodes/`:

```tsx
import React from 'react';
import { Handle, Position } from 'reactflow';
import { MyIcon } from '@mui/icons-material';
import { Box, Typography } from '@mui/material';

export function MyCustomNode({ data, selected, id }) {
  return (
    <Box sx={{ /* styling */ }}>
      <Handle type="target" position={Position.Left} id="input" />
      
      {/* Node content */}
      
      <Handle type="source" position={Position.Right} id="output" />
    </Box>
  );
}
```

### 2. Executor Function (Logic)
Create execution logic in `src/executors/`:

```ts
interface ExecutionContext {
  nodeId: string;
  input: any;
  credentials: any;
  parameters: any;
  logger: (message: string) => void;
}

export async function myCustomExecutor(context: ExecutionContext) {
  const { input, parameters, logger } = context;
  
  logger('Starting execution...');
  
  try {
    // Your logic here
    const result = await doSomething(input, parameters);
    
    return {
      success: true,
      data: result
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
```

### 3. Update package.json
Add your new files to the `netpad` configuration:

```json
{
  "netpad": {
    "nodes": ["dist/nodes/MyCustomNode.js"],
    "executors": ["dist/executors/MyCustomExecutor.js"]
  }
}
```

## Testing

### Local Testing
```bash
# Build the package
npm run build

# Link for local development
npm link

# In your NetPad project
npm link netpad-nodes-mongodb

# Start NetPad to test
npm run dev
```

### Automated Testing
Tests run automatically on:
- Every push to main/develop
- Every pull request
- Multiple Node.js versions (16, 18, 20)

## Publishing

### Manual Publishing
```bash
# Bump version
npm version patch  # or minor, major

# Publish to npm
npm publish
```

### Automatic Publishing
- Push to main branch with version bump in package.json
- Create a GitHub Release
- CI automatically publishes to npm

## Requirements

### Package Structure Requirements
- Must include `netpad-community-node-package` in keywords
- Must have `netpad` configuration in package.json
- All files in `netpad.nodes` must exist in dist/
- Must follow semantic versioning

### Node Requirements
- React components using Material-UI
- Handle components for input/output connections
- Proper TypeScript typing
- Error handling in executors

### Publishing Requirements
- All tests must pass
- No TypeScript errors
- Valid NetPad package structure
- Version must not exist on npm

## Best Practices

1. **Error Handling**: Always return structured error responses
2. **Logging**: Use the provided logger for debugging
3. **Types**: Use TypeScript for all files
4. **Documentation**: Update README.md with usage examples
5. **Testing**: Add tests for complex logic
6. **Security**: Never log sensitive credential data

## Support

- Issues: [GitHub Issues](https://github.com/netpad-io/netpad-nodes-mongodb/issues)
- NetPad Docs: [Community Node Guide](https://docs.netpad.io/community-nodes)
- Discord: [NetPad Community](https://discord.gg/netpad)