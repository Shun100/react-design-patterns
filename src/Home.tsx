import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>React デザインパターン</h2>
      <ul>
        <li>01 HOC</li>
        <li><Link to="02-Provider">02 Provider</Link></li>
        <li><Link to="03-presentation-and-container">03 Presentation and Container</Link></li>
        <li><Link to="03-presentation-and-container">03-2 Presentation and Container 02</Link></li>
        <li><Link to="04-react-hooks">04 React Hooks</Link></li>
      </ul>
    </div>
  );
}

export default Home;