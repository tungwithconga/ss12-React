function App() {
  let arr = [1, 2, 3, 4, 5];
  return (
    <div>
      <h1 style={{color : "pink"}}>Hello, World!</h1>
      <p>This is a simple React application.</p>
      <ul>
        {arr.map((item, index) => (
          <li key={index}>Item {item}</li>
        ))}
      </ul>
    </div> 
  );
}
export default App;