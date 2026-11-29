# Gradient Playground

An interactive, client-side CSS gradient editor built with React,
TypeScript, and MobX. Create, customize, preview, and combine linear,
radial, and conic gradients, and instantly generate ready-to-use CSS.

## Live Demo

[Gradient Playground](https://thomas367.github.io/gradientPlayground/)

## Features

### Gradient Editor

- Linear, radial, and conic gradient support.
- Multiple gradient layers.
- Layer duplication, removal, reordering, and visibility controls.
- Dynamic gradient type switching.
- Customizable angles, shapes, and center positions.

### Color Stops

- Add and remove color stops dynamically.
- Interactive color picker.
- Individual color stop positioning and opacity.
- Automatic positioning of newly added color stops.
- Support for empty and single-color gradients.

### Live Preview and CSS Output

- Real-time gradient preview.
- Predefined and custom preview aspect ratios.
- Automatic CSS generation.
- Copy generated CSS to the clipboard.
- Notification feedback for supported actions.

### Presets and Customization

- Built-in gradient presets.
- Independent and editable preset configurations.
- Reset to default configuration.
- Responsive layout with a dark-themed interface.

## Tech Stack

| Technology            | Purpose                                 |
| --------------------- | --------------------------------------- |
| React                 | Component-based user interface          |
| TypeScript            | Static typing and type-safe data models |
| MobX                  | Reactive state management               |
| styled-components     | Component-level styling                 |
| Vite                  | Development server and build tooling    |
| Jest                  | Automated testing                       |
| React Testing Library | Component testing                       |
| Lucide React          | Icons                                   |
| React Color           | Interactive color picker                |
| React Toastify        | Notifications                           |
| ESLint                | Static code analysis                    |
| Prettier              | Code formatting                         |

## Architecture

Gradient Playground follows a modular, component-based architecture
with separation between presentation, state management, data models,
and gradient generation logic.

### State Management

MobX manages gradient layers, color stops, and preset selection.

Gradient modifications are handled through dedicated store actions,
allowing the editor, live preview, and CSS output to remain
synchronized through reactive state updates.

Transient UI state is managed locally within React components.

### Gradient Models

TypeScript discriminated unions represent the supported gradient
types, providing type-safe access to shared and type-specific
properties.

Color stop positions and opacity values are stored in normalized
formats, independently of their presentation and CSS representation.

### CSS Generation

Gradient serialization is handled by dedicated utility functions,
independently of the presentation layer.

The generation process handles:

- Gradient-specific CSS syntax.
- Color stop ordering.
- Opacity conversion.
- Layer visibility and ordering.
- Empty and single-stop gradients.

CSS generation does not mutate the underlying application state.

### Project Structure

```text
src/
├── components/    # UI components and gradient controls
├── data/          # Gradient presets and predefined configurations
├── stores/        # MobX state management
├── styles/        # Global styles and CSS variables
├── types/         # TypeScript data models
└── utils/         # Gradient generation and utility functions
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/thomas367/gradientPlayground.git
cd gradientPlayground
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run dev`           | Start the Vite development server                        |
| `npm run build`         | Run TypeScript compilation and create a production build |
| `npm run preview`       | Preview the production build locally                     |
| `npm run typecheck`     | Run the TypeScript compiler                              |
| `npm test`              | Run all Jest tests                                       |
| `npm run test:watch`    | Run Jest in watch mode                                   |
| `npm run test:coverage` | Generate a test coverage report                          |
| `npm run lint`          | Check code for ESLint violations                         |
| `npm run lint:fix`      | Automatically fix supported ESLint violations            |
| `npm run prettier`      | Check code formatting                                    |
| `npm run prettier:fix`  | Automatically format code                                |

## Testing

The project uses Jest and React Testing Library to test gradient
generation, state management, and component behavior.

Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Generate a test coverage report:

```bash
npm run test:coverage
```

## Privacy

Gradient Playground runs entirely in the browser.

Gradient generation and editing do not require a backend, database,
user account, or external API.

## License

Copyright © 2026 Thomas Liakos. All rights reserved.

## Author

**Thomas Liakos**

- [Portfolio](https://thomasliakos.gr/)
- [GitHub](https://github.com/thomas367)
