/**
 * ============================================================================
 * JAVASCRIPT TO TYPESCRIPT CONVERSION GUIDE
 * ============================================================================
 * 
 * This document outlines the complete conversion process for converting
 * React JavaScript components to TypeScript, with detailed explanations
 * of each step.
 */

/**
 * ============================================================================
 * CODE 01: FUNCTIONAL COMPONENT (Greeting)
 * ============================================================================
 */

// ORIGINAL JAVASCRIPT CODE:
// ────────────────────────────────────────────────────────────────────────
// import React from 'react'; 
// const Greeting = ({ name }) => { 
//   return <div>Hello, {name}!</div>;
// };
// export default Greeting;

// CONVERSION STEPS:
// ────────────────────────────────────────────────────────────────────────

// STEP 1: Import React
// • Same as JavaScript - imports React library
// • In TypeScript, React types are included in the @types/react package
import React from 'react';

// STEP 2: Define Props Interface
// • Create an interface to define the shape of props
// • Props are input parameters to the component
// • This provides autocomplete and type checking in the IDE
// • Prevents bugs from incorrect prop usage
interface GreetingProps {
  name: string;  // Required string prop named 'name'
}

// STEP 3: Add Type Annotation to Component
// • Use React.FC<GreetingProps> to type the component
// • FC = FunctionComponent
// • <GreetingProps> = Generic type parameter specifying props type
// • Return type is automatically JSX.Element
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  // STEP 4: Type-safe prop destructuring
  // • The 'name' parameter is now known to be a string
  // • TypeScript will warn if this component is used without the 'name' prop
  return <div>Hello, {name}!</div>;
};

export default Greeting;

// USAGE EXAMPLE:
// ────────────────────────────────────────────────────────────────────────
// <Greeting name="John" />              // ✓ Correct - name is required
// <Greeting name={123} />               // ✗ Error - name must be string
// <Greeting />                          // ✗ Error - name prop is required


/**
 * ============================================================================
 * CODE 02: CLASS COMPONENT (Counter)
 * ============================================================================
 */

// ORIGINAL JAVASCRIPT CODE:
// ────────────────────────────────────────────────────────────────────────
// import React, { Component } from 'react'; 
// class Counter extends Component { 
//   state = { count: 0 }; 
//   
//   increment = () => {
//     this.setState({ count: this.state.count + 1 }); 
//   }; 
//   
//   render() { 
//     return (
//       <div> 
//         <p>Count: {this.state.count}</p> 
//         <button onClick={this.increment}>Increment</button> 
//       </div> 
//     );
//   }
// } 
// export default Counter;

// CONVERSION STEPS:
// ────────────────────────────────────────────────────────────────────────

// STEP 1: Import React and Component
// • Same as JavaScript
import React, { Component } from 'react';

// STEP 2: Define State Interface
// • Create an interface describing the component's internal state
// • State is data that can change over time
// • This ensures type safety when reading/writing state
interface CounterState {
  count: number;  // The counter value, must be a number
}

// STEP 3: Define Props Interface
// • Even if component has no props, define an empty interface
// • Ensures consistency and allows future prop additions
interface CounterProps {
  // This component currently has no props
}

// STEP 4: Class Declaration with Generics
// • class Counter extends Component<CounterProps, CounterState>
// • Component is a generic class taking two type parameters
// • First <CounterProps> = Type of props this component receives
// • Second <CounterState> = Type of state this component manages
// • TypeScript will enforce correct usage of props and state
class Counter extends Component<CounterProps, CounterState> {
  
  // STEP 5: Initialize State with Type
  // • state property is typed as CounterState
  // • Initial value { count: 0 } matches the CounterState interface
  // • TypeScript verifies that only valid state properties are set
  state: CounterState = {
    count: 0,
  };

  // STEP 6: Type Class Method (increment)
  // • Arrow function syntax automatically binds 'this' context
  // • No parameters, so no parameter types needed
  // • Return type void = method doesn't return anything
  // • this.setState() will only accept valid state properties
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // STEP 7: Type Render Method
  // • render() is inherited from Component base class
  // • Return type is React.ReactNode (all valid JSX)
  // • No explicit return type annotation needed (auto-inferred)
  // • All JSX is type-checked
  render(): React.ReactNode {
    return (
      <div> 
        <p>Count: {this.state.count}</p> 
        <button onClick={this.increment}>Increment</button> 
      </div> 
    );
  }
}

export default Counter;

// KEY BENEFITS OF TYPESCRIPT VERSION:
// ────────────────────────────────────────────────────────────────────────
// 1. Type Safety
//    • Cannot accidentally set invalid state properties
//    • Props must match the defined interface
// 
// 2. IDE Support (IntelliSense)
//    • Autocomplete for state properties (this.state.count)
//    • Autocomplete for props when using component
//    • Refactoring tools work reliably
//
// 3. Runtime Error Prevention
//    • Catches type mismatches at compile time
//    • Invalid prop types caught before runtime
//
// 4. Self-Documentation
//    • Interfaces serve as documentation
//    • Developers immediately see what props/state are available
//
// 5. Refactoring Safety
//    • Rename state properties with confidence
//    • TypeScript finds all usages automatically


/**
 * ============================================================================
 * SUMMARY OF TYPESCRIPT CONVERSION TECHNIQUES
 * ============================================================================
 */

// 1. INTERFACES
//    • Used to define object shapes
//    • Props: interface ComponentProps { prop1: string; prop2: number; }
//    • State: interface ComponentState { count: number; }

// 2. GENERICS
//    • Allow type parameters: Component<Props, State>
//    • React.FC<Props> for functional components
//    • Enables reusable, type-safe components

// 3. TYPE ANNOTATIONS
//    • Variables: const name: string = "John";
//    • Functions: const add = (a: number, b: number): number => a + b;
//    • Methods: increment = (): void => { };

// 4. IMPLICIT TYPE INFERENCE
//    • TypeScript often infers types automatically
//    • const name = "John"; // TypeScript infers: string
//    • return <div>...</div>; // TypeScript infers: JSX.Element

// 5. REACT SPECIFIC TYPES
//    • React.FC<Props> = Function Component with Props
//    • React.ReactNode = Valid JSX return type
//    • React.MouseEvent<HTMLButtonElement> = Button click event
//    • Component<Props, State> = Class component with Props and State
