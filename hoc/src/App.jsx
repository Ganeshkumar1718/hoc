import { useState } from "react";

 
// Task 1 - withBackgroundColor 

function UserCard({ name, role, bgColor }) {
  return (
    <div
      style={{
        backgroundColor: bgColor,
        padding: "20px",
        margin: "10px 0",
        borderRadius: "8px",
      }}
    >
      <h3>Name: {name}</h3>
      <h4>Role: {role}</h4>
    </div>
  );
}

function withBackgroundColor(Component) {
  return function WrappedComponent(props) {
    const [color, setColor] = useState("");

    return (
      <>
        <input
          type="text"
          placeholder="Enter Background Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <Component {...props} bgColor={color} />
      </>
    );
  };
}

const ColoredUserCard = withBackgroundColor(UserCard);

 
// Task 2 - withUpperCase 

function MessageComponent({ text }) {
  return <h3>{text}</h3>;
}

function withUpperCase(Component) {
  return function WrappedComponent() {
    const [message, setMessage] = useState("");

    return (
      <>
        <input
          type="text"
          placeholder="Type Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <Component text={message.toUpperCase()} />
      </>
    );
  };
}

const UpperCaseMessage = withUpperCase(MessageComponent);

 
// Task 3 - withCounter 

function CounterDisplay({ count, increment, decrement }) {
  return (
    <>
      <h3>Count : {count}</h3>

      <button onClick={increment}>+</button>

      <button onClick={decrement} style={{ marginLeft: "10px" }}>
        -
      </button>
    </>
  );
}

function withCounter(Component) {
  return function WrappedComponent() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);

    const decrement = () => setCount(count - 1);

    return (
      <Component
        count={count}
        increment={increment}
        decrement={decrement}
      />
    );
  };
}

const Counter = withCounter(CounterDisplay);

 
// Task 4 - withAuthentication 

function Dashboard() {
  return <h2>Welcome to Dashboard</h2>;
}

function withAuth(Component) {
  return function WrappedComponent() {
    const [isLogin, setIsLogin] = useState(false);

    return (
      <>
        <button onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Logout" : "Login"}
        </button>

        <br />
        <br />

        {isLogin ? (
          <Component />
        ) : (
          <h3 style={{ color: "red" }}>Please Login First</h3>
        )}
      </>
    );
  };
}

const ProtectedDashboard = withAuth(Dashboard);

// App component

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Higher Order Component (HOC) Tasks</h1>

      <hr />

      <h2>Task 1 - withBackgroundColor</h2>

      <ColoredUserCard
        name="Ganesh Kumar"
        role="React Developer"
      />

      <hr />

      <h2>Task 2 - withUpperCase</h2>

      <UpperCaseMessage />

      <hr />

      <h2>Task 3 - withCounter</h2>

      <Counter />

      <hr />

      <h2>Task 4 - withAuthentication</h2>

      <ProtectedDashboard />
    </div>
  );
}

export default App;