# React Interview Questions - Practical Coding Round

## Introduction

This collection contains React coding questions that are commonly asked in technical interviews on platforms like HackerRank, LeetCode, and similar assessment platforms. These questions test practical skills, problem-solving abilities, and React best practices.

---

## Difficulty Levels

- **Easy**: Basic React concepts and simple implementations
- **Medium**: Intermediate concepts, state management, and patterns
- **Hard**: Advanced scenarios, performance optimization, and complex patterns

---

## Table of Contents

1. [Basic Component Questions](#basic-component-questions)
2. [Hooks & State Management](#hooks--state-management)
3. [Performance Optimization](#performance-optimization)
4. [Custom Hooks](#custom-hooks)
5. [Context & API](#context--api)
6. [Forms & Validation](#forms--validation)
7. [Error Handling & Edge Cases](#error-handling--edge-cases)
8. [Real-world Scenarios](#real-world-scenarios)

---

## Basic Component Questions

### Q1: Counter Component [Easy]

**Problem**: Create a counter component with increment, decrement, and reset functionality. The counter should not go below 0.

```jsx
// Your solution here:
```

**Time Limit**: 10 minutes
**Points**: 10
**Constraints**:

- Must use React Hooks
- Counter value should be displayed
- Buttons for increment (+), decrement (-), and reset
- Counter minimum value: 0

---

### Q2: Toggle Component [Easy]

**Problem**: Implement a toggle switch that changes between "ON" and "OFF" states. When toggled ON, display a message.

```jsx
// Your solution here:
```

**Time Limit**: 8 minutes
**Points**: 10
**Requirements**:

- Visual toggle button or switch
- Display current state
- Show message when ON
- Clean toggle animation

---

### Q3: List Rendering with Keys [Easy]

**Problem**: Given an array of items, render them as a list. Implement functionality to add new items and remove items by index.

```jsx
// Your solution here:
const initialItems = ["Apple", "Banana", "Orange", "Mango"];
```

**Time Limit**: 12 minutes
**Points**: 15
**Key Concepts**:

- Proper use of `key` prop
- Array state management
- Conditional rendering

---

## Hooks & State Management

### Q4: useEffect Cleanup [Medium]

**Problem**: Create a component that starts a timer when mounted and clears it when unmounted. Display the elapsed time in seconds.

```jsx
// Your solution here:
```

**Time Limit**: 15 minutes
**Points**: 20
**Requirements**:

- Timer starts on mount
- Display real-time counter
- Proper cleanup on unmount
- Handle potential memory leaks

---

### Q5: Search Filter [Medium]

**Problem**: Implement a search component that filters a list of products based on user input. Debounce the search to avoid excessive re-renders.

```jsx
// Your solution here:
const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
  { id: 3, name: "Headphones", price: 199 },
  { id: 4, name: "Keyboard", price: 79 },
];
```

**Time Limit**: 20 minutes
**Points**: 25
**Key Concepts**:

- Controlled inputs
- Debouncing
- Array filtering
- Performance optimization

---

### Q6: Form State Management [Medium]

**Problem**: Create a multi-step form with validation. Step 1: Personal Info, Step 2: Address, Step 3: Review. Validate each step before proceeding.

```jsx
// Your solution here:
```

**Time Limit**: 25 minutes
**Points**: 30
**Requirements**:

- Step navigation
- Form validation
- State persistence between steps
- Final review page

---

## Performance Optimization

### Q7: Memoization Challenge [Medium]

**Problem**: Given a parent component that receives a large list and a callback function, optimize child component re-renders using appropriate React patterns.

```jsx
// Your solution here:
// Optimize this pattern to prevent unnecessary re-renders
const Parent = ({ items, onSelect }) => {
  // Parent implementation
};

const Child = ({ item, onSelect }) => {
  // Child implementation
};
```

**Time Limit**: 20 minutes
**Points**: 25
**Key Concepts**:

- React.memo
- useMemo
- useCallback
- Reference equality

---

### Q8: Virtual List [Hard]

**Problem**: Implement a virtualized list that only renders visible items, capable of handling 10,000+ items efficiently.

```jsx
// Your solution here:
```

**Time Limit**: 30 minutes
**Points**: 35
**Requirements**:

- Handle large datasets (10,000+ items)
- Only render visible items
- Smooth scrolling
- Dynamic item heights (optional)

---

### Q9: Image Lazy Loading [Medium]

**Problem**: Implement an image component that loads images only when they come into the viewport.

```jsx
// Your solution here:
```

**Time Limit**: 18 minutes
**Points**: 20
**Key Concepts**:

- Intersection Observer API
- Loading states
- Error handling
- Placeholder/blur effect

---

## Custom Hooks

### Q10: useLocalStorage Hook [Easy]

**Problem**: Create a custom hook `useLocalStorage` that synchronizes state with localStorage.

```jsx
// Your solution here:
// Usage: const [value, setValue] = useLocalStorage('key', defaultValue);
```

**Time Limit**: 15 minutes
**Points**: 20
**Requirements**:

- Persist state to localStorage
- Initialize from localStorage
- Handle errors gracefully
- Support any JSON-serializable value

---

### Q11: useFetch Hook [Medium]

**Problem**: Create a custom hook `useFetch` for API calls with loading, error, and data states, along with retry functionality.

```jsx
// Your solution here:
// Usage: const { data, loading, error, refetch } = useFetch(url);
```

**Time Limit**: 25 minutes
**Points**: 30
**Requirements**:

- Handle loading state
- Handle errors
- Retry mechanism
- AbortController support
- Cache support (optional)

---

### Q12: useDebounce Hook [Medium]

**Problem**: Implement a `useDebounce` hook that delays the update of a value until after a specified delay.

```jsx
// Your solution here:
// Usage: const debouncedValue = useDebounce(value, 500);
```

**Time Limit**: 15 minutes
**Points**: 20
**Key Concepts**:

- Timer management
- Cleanup functions
- Effect dependencies

---

### Q13: usePrevious Hook [Easy]

**Problem**: Create a hook that returns the previous value of a state or prop.

```jsx
// Your solution here:
// Usage: const prevCount = usePrevious(count);
```

**Time Limit**: 10 minutes
**Points**: 15
**Requirements**:

- Return previous value
- Handle initial render (should return undefined)
- Work with any value type

---

## Context & API

### Q14: Theme Context [Medium]

**Problem**: Implement a theme provider with light/dark mode toggle using React Context.

```jsx
// Your solution here:
```

**Time Limit**: 20 minutes
**Points**: 25
**Requirements**:

- Context for theme
- Provider component
- Custom hook for consuming
- Persist theme preference
- Smooth theme transitions

---

### Q15: User Authentication Context [Hard]

**Problem**: Create an authentication context with login, logout, and protected route functionality.

```jsx
// Your solution here:
```

**Time Limit**: 30 minutes
**Points**: 35
**Requirements**:

- Auth state management
- Login/logout functions
- Protected route component
- Token management
- Auto-refresh token (optional)

---

### Q16: API Data Caching [Hard]

**Problem**: Implement a data fetching system with caching, stale-while-revalidate, and background refresh.

```jsx
// Your solution here:
```

**Time Limit**: 35 minutes
**Points**: 40
**Requirements**:

- Cache responses
- Stale data display
- Background refresh
- Cache invalidation
- Error recovery

---

## Forms & Validation

### Q17: Dynamic Form Fields [Medium]

**Problem**: Create a form where users can dynamically add/remove form fields (e.g., adding multiple phone numbers).

```jsx
// Your solution here:
```

**Time Limit**: 20 minutes
**Points**: 25
**Requirements**:

- Add/remove fields
- Validate each field
- Submit all field values
- Minimum one field constraint

---

### Q18: Form Validation Hook [Medium]

**Problem**: Create a `useFormValidation` hook that handles form validation with custom rules and error messages.

```jsx
// Your solution here:
// Usage: const { values, errors, handleChange, validate, isValid } = useFormValidation(schema, initialValues);
```

**Time Limit**: 25 minutes
**Points**: 30
**Requirements**:

- Custom validation rules
- Error messages
- Field-level validation
- Form-level validation
- Touch state tracking

---

### Q19: Auto-complete Component [Medium]

**Problem**: Implement an autocomplete input that suggests options as the user types.

```jsx
// Your solution here:
```

**Time Limit**: 22 minutes
**Points**: 28
**Requirements**:

- Filter suggestions
- Keyboard navigation (arrows, enter, escape)
- Highlight matching text
- Click to select
- Debounce input

---

## Error Handling & Edge Cases

### Q20: Error Boundary [Medium]

**Problem**: Create an Error Boundary component that catches errors in child components and displays a fallback UI.

```jsx
// Your solution here:
```

**Time Limit**: 18 minutes
**Points**: 22
**Requirements**:

- Catch component errors
- Display fallback UI
- Log errors (optional)
- Recovery mechanism

---

### Q21: Component Lifecycle Race Condition [Hard]

**Problem**: Handle the scenario where a component unmounts before an async operation completes. Implement proper cleanup.

```jsx
// Your solution here:
// Scenario: User navigates away before API response arrives
```

**Time Limit**: 20 minutes
**Points**: 28
**Key Concepts**:

- AbortController
- Mounted state tracking
- Cleanup functions
- Memory leak prevention

---

### Q22: Suspense Integration [Hard]

**Problem**: Implement React Suspense with data fetching and error boundaries for a smooth loading experience.

```jsx
// Your solution here:
```

**Time Limit**: 30 minutes
**Points**: 35
**Requirements**:

- Suspense implementation
- Fallback UI
- Error boundaries
- Resource caching
- Concurrent features

---

## Real-world Scenarios

### Q23: Infinite Scroll [Hard]

**Problem**: Implement an infinite scroll component that loads more data as the user scrolls to the bottom.

```jsx
// Your solution here:
```

**Time Limit**: 25 minutes
**Points**: 32
**Requirements**:

- Detect scroll position
- Load more data
- Loading indicator
- End of list indicator
- Error handling
- Debounce/throttle

---

### Q24: Drag and Drop Todo List [Hard]

**Problem**: Create a todo list with drag-and-drop reordering capability.

```jsx
// Your solution here:
```

**Time Limit**: 30 minutes
**Points**: 35
**Requirements**:

- Drag to reorder
- Visual feedback during drag
- Add/remove todos
- Mark as complete
- Persist order

---

### Q25: Real-time Chat Component [Hard]

**Problem**: Build a chat component that displays messages and handles sending messages in real-time (simulated).

```jsx
// Your solution here:
```

**Time Limit**: 35 minutes
**Points**: 40
**Requirements**:

- Display messages
- Send new messages
- Auto-scroll to bottom
- Timestamp display
- User identification
- Typing indicator (optional)

---

### Q26: File Upload with Progress [Medium]

**Problem**: Create a file upload component with drag-and-drop support and upload progress indicator.

```jsx
// Your solution here:
```

**Time Limit**: 25 minutes
**Points**: 30
**Requirements**:

- Drag and drop zone
- File selection dialog
- Upload progress
- Multiple file support
- Cancel upload
- Error handling

---

### Q27: Data Table with Sorting & Filtering [Hard]

**Problem**: Implement a data table with sortable columns and multi-column filtering.

```jsx
// Your solution here:
// Sample data:
const data = [
  { id: 1, name: "John", age: 25, city: "New York" },
  { id: 2, name: "Jane", age: 30, city: "London" },
  { id: 3, name: "Bob", age: 25, city: "Paris" },
];
```

**Time Limit**: 35 minutes
**Points**: 40
**Requirements**:

- Sortable columns
- Multi-column filters
- Pagination
- Responsive design
- Loading states

---

### Q28: Modal with Portal [Medium]

**Problem**: Create a modal component using React Portal that renders outside the main DOM hierarchy.

```jsx
// Your solution here:
```

**Time Limit**: 20 minutes
**Points**: 25
**Requirements**:

- Portal implementation
- Backdrop/overlay
- Close on backdrop click
- Close on Escape key
- Accessibility (ARIA)
- Focus management

---

### Q29: Tab Component [Easy]

**Problem**: Implement a reusable tab component with active state management and keyboard navigation.

```jsx
// Your solution here:
```

**Time Limit**: 15 minutes
**Points**: 20
**Requirements**:

- Multiple tabs
- Active tab indicator
- Keyboard navigation (arrows)
- Accessible (ARIA)
- Customizable content

---

### Q30: Star Rating Component [Easy]

**Problem**: Create an interactive star rating component that allows users to select a rating from 1 to 5.

```jsx
// Your solution here:
```

**Time Limit**: 15 minutes
**Points**: 20
**Requirements**:

- Display 5 stars
- Click to set rating
- Hover preview
- Display numeric rating
- Read-only mode support

---

## Bonus Challenges

### BC1: HOC Pattern [Medium]

**Problem**: Create a Higher-Order Component that adds loading state and error handling to any component.

```jsx
// Your solution here:
// Usage: const EnhancedComponent = withLoadingAndFetching(MyComponent);
```

**Time Limit**: 22 minutes
**Points**: 28

---

### BC2: Render Props Pattern [Medium]

**Problem**: Implement a component using the render props pattern for sharing mouse position tracking logic.

```jsx
// Your solution here:
// Usage: <Mouse>{({ x, y }) => <div>Mouse: {x}, {y}</div>}</Mouse>
```

**Time Limit**: 18 minutes
**Points**: 25

---

### BC3: Compound Component Pattern [Hard]

**Problem**: Create a compound component system for a select dropdown (Select, Option, OptionGroup).

```jsx
// Your solution here:
// Usage:
// <Select>
//   <OptionGroup label="Fruits">
//     <Option value="apple">Apple</Option>
//     <Option value="banana">Banana</Option>
//   </OptionGroup>
//   <OptionGroup label="Vegetables">
//     <Option value="carrot">Carrot</Option>
//   </OptionGroup>
// </Select>
```

**Time Limit**: 30 minutes
**Points**: 35

---

## Scoring Guide

| Score Range | Rating            |
| ----------- | ----------------- |
| 90-100      | Expert            |
| 80-89       | Senior            |
| 70-79       | Mid-level         |
| 60-69       | Junior            |
| Below 60    | Needs Improvement |

## Tips for Success

1. **Read requirements carefully** - Don't miss edge cases
2. **Think before coding** - Plan your approach
3. **Use React best practices** - Hooks, proper state management
4. **Handle edge cases** - Empty states, loading, errors
5. **Consider accessibility** - ARIA labels, keyboard navigation
6. **Optimize when needed** - Don't over-optimize prematurely
7. **Test your code** - Think of test cases
8. **Clean code** - Meaningful names, proper organization

---

## Additional Resources

- [React Official Documentation](https://react.dev)
- [React Hooks FAQ](https://react.dev/reference/react)
- [React Testing Library](https://testing-library.com/react)
- [React Performance](https://react.dev/learn/render-and-commit)

---

_Last Updated: 2025-01-02_

Rahul OPEN AI

Build a Multi-Step Form Wizard with Undo/Redo.
Build a Workflow Approval System.
Build a React State Machine without XState.
Design a Generic Undo/Redo Hook.
Build a Document Status Management System (Draft → Review → Publish).
Create a Role-Based State Transition Engine.
