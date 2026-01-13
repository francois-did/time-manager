import { Link } from "react-router-dom";
import '../styles/Header.scss';

function Header() {
  return (
    <header className="header">
      <h1 className="header-logo">Time Management App</h1>
      <div className="header-user">
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/todo">To do</Link></li>
                <li><Link to="/done">Done</Link></li>
                <li><Link to="/time-management">Time management</Link></li>
            </ul>
        </nav>
      </div>
    </header>
  );
}


export default Header;