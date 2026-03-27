import React from 'react';

/**
 * CONVERSION STEPS FROM JAVASCRIPT TO TYPESCRIPT:
 * 
 * Step 1: Import React with proper TypeScript support
 * - In TypeScript, we explicitly import React to use JSX and type definitions
 * 
 * Step 2: Define Props Interface
 * - Create an interface to define the shape of the component's props
 * - This provides type safety and documentation for component usage
 * - TypeScript will enforce that required props are passed when using this component
 * 
 * Step 3: Add Type Annotation to Functional Component
 * - Use React.FC<GreetingProps> (React.FunctionComponent) generic type
 * - This specifies that Greeting is a functional component accepting GreetingProps
 * - Alternatively, we could use: const Greeting: React.FC<GreetingProps> = ({ name }) => { ... }
 * 
 * Step 4: Return Type Annotation
 * - JSX.Element is the return type of React components
 * - TypeScript automatically infers this, but it can be explicitly typed
 */

// Step 2: Define the Props interface
// This describes the structure of the props the component receives
interface GreetingProps {
  /**
   * name - The name to display in the greeting
   * Type: string
   * Required: yes
   */
  name: string;
}

/**
 * Step 3: Functional component with TypeScript typing
 * 
 * Original JavaScript:
 * const Greeting = ({ name }) => { return <div>Hello, {name}!</div>; };
 * 
 * TypeScript conversion:
 * - Added React.FC<GreetingProps> type annotation
 * - FC stands for FunctionComponent
 * - <GreetingProps> is the generic parameter specifying the props type
 * - Destructured parameter { name } is now type-safe
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
