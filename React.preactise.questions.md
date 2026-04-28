### 1. Create toggle component

- Click button → show/hide text

```jsx
import { useState } from "react";

export default function Toggle() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle</button>

      {show && <h1>Hello User</h1>}
    </div>
  );
}
```

### 2. Create counter with:

- increment
- decrement
- reset
- disable decrement below 0

```jsx
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={increment}>+</button>

      <button onClick={decrement}>-</button>

      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### 3. Create Input box + live preview

- Typing in input → show below

```jsx
import { useState } from "react";

export default function LivePreview() {
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />

      <h2>Preview: {text}</h2>
    </div>
  );
}
```

### 4. Create TODO list:

- add item
- delete item
- list render
- input clear after add

```js
import { useState } from "react";

export default function Todo() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const addTodo = () => {
    if (!text) return;

    setList([...list, text]);
    setText("");
  };

  const deleteTodo = (index) => {
    let newList = [];

    for (let i = 0; i < list.length; i++) {
      if (i !== index) {
        newList[newList.length] = list[i];
      }
    }

    setList(newList);
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />

      <button onClick={addTodo}>Add</button>

      {list.map((item, index) => (
        <div key={index}>
          {item}
          <button onClick={() => deleteTodo(index)}>X</button>
        </div>
      ))}
    </div>
  );
}
```

### 5. Create search filter

- input search
- filter list
- case insensitive
- live filtering

```jsx
import { useState } from "react";

export default function Search() {
  const [search, setSearch] = useState("");

  const data = ["React", "Angular", "Vue", "Javascript"];

  let filtered = [];

  for (let i = 0; i < data.length; i++) {
    if (data[i].toLowerCase().includes(search.toLowerCase())) {
      filtered[filtered.length] = data[i];
    }
  }

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />

      {filtered.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  );
}
```

### 6. Fetch data on mount

- loading state
- show data
- error handling

```jsx
import { useState, useEffect } from "react";

export default function Users() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        setLoading(false);
      });
  }, []);

  if (loading) return <h1>Loading...</h1>;

  return (
    <div>
      {data.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  );
}
```

### 7. Tabs Component 🔥

- Requirements
- 3 tabs
- click switch content
- active highlight
- dynamic render

```jsx
import { useState } from "react";

export default function Tabs() {
  const [active, setActive] = useState(0);

  const tabs = [
    { title: "Home", content: "Home Content" },
    { title: "Profile", content: "Profile Content" },
    { title: "Settings", content: "Settings Content" },
  ];

  return (
    <div>
      <div style={{ display: "flex", gap: "10px" }}>
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActive(index)}
            style={{
              background: active === index ? "black" : "gray",
              color: "white",
            }}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div style={{ marginTop: "20px" }}>{tabs[active].content}</div>
    </div>
  );
}
```
