import './header.css'

function Header() {
    return (
        <header>
            <h1>Welcome to My React App</h1>
            <nav className="menu" style={{ border: '1px solid red' }}>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/contact">Contact</a>
            </nav>
        </header>
    );
}

export default Header;
