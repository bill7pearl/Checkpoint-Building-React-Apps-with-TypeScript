import React, { Component } from 'react';

/**
 * CONVERSION STEPS FROM JAVASCRIPT TO TYPESCRIPT:
 * 
 * Step 1: Import React and Component with TypeScript support
 * - React: Core React library for JSX
 * - Component: Base class for class-based components
 * 
 * Step 2: Define State Interface
 * - Create an interface to define the component's internal state
 * - Provides type safety when accessing/modifying state
 * 
 * Step 3: Define Props Interface (optional for this component)
 * - Even though Counter has no props, we create an empty interface for consistency
 * - This makes the code more maintainable if props are added later
 * 
 * Step 4: Extend Component with Generic Types
 * - Component<Props, State> takes two generic parameters
 * - First parameter: Props type (what the component receives)
 * - Second parameter: State type (component's internal state)
 * - Syntax: class Counter extends Component<CounterProps, CounterState> { }
 * 
 * Step 5: Type Class Methods
 * - Arrow functions automatically bind 'this' context
 * - Type annotations can be added for method parameters and return types
 * 
 * Step 6: Type Event Handlers
 * - Event handlers are typed using React event types
 * - Example: onClick handler receives React.MouseEvent<HTMLButtonElement>
 */

// Step 2: Define the State interface
// This describes the shape of the component's internal state
interface CounterState {
  /**
   * count - Tracks the current counter value
   * Type: number
   * Initial value: 0
   */
  count: number;
}

// Step 3: Define the Props interface (empty in this case)
// Created for consistency and future extensibility
interface CounterProps {
  // This component currently accepts no props
  // If props are needed later, add them here
}

/**
 * Step 4: Class component with TypeScript generics
 * 
 * Original JavaScript:
 * class Counter extends Component { ... }
 * 
 * TypeScript conversion:
 * - Extends Component<CounterProps, CounterState>
 * - CounterProps: Type for props received by component (empty in this case)
 * - CounterState: Type for component's state
 * - TypeScript now enforces type safety for all state access
 */
class Counter extends Component<CounterProps, CounterState> {
  /**
   * Step 5: Initialize state with type safety
   * 
   * JavaScript version:
   * state = { count: 0 };
   * 
   * TypeScript behavior:
   * - The state property is now typed as CounterState
   * - TypeScript verifies that initial state matches CounterState interface
   * - IDEs provide autocomplete for state properties
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Step 5: Arrow function method binding
   * 
   * JavaScript version:
   * increment = () => { this.setState({ count: this.state.count + 1 }); };
   * 
   * TypeScript additions:
   * - Arrow function syntax automatically binds 'this'
   * - No parameter type annotation needed (method takes no args)
   * - Return type: void (implicitly inferred)
   * - Type-safe state update: setState receives Partial<CounterState>
   */
  increment = (): void => {
    // this.setState safely accepts only valid state properties
    // If you tried to set an invalid property, TypeScript would error
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Step 5: Render method with typed return
   * 
   * JavaScript version returned JSX without type annotation
   * TypeScript version explicitly types render return as React.ReactNode
   * 
   * The render method is inherited from Component and automatically typed
   */
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        {/* Step 6: Type-safe event handler */}
        {/* onClick handler is typed as React.MouseEvent<HTMLButtonElement> */}
        {/* TypeScript ensures increment method is compatible with onClick handler */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
