
const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <a className="footer-logo" >
                            <span className="brand-mark" aria-hidden="true">◆</span>
                            <span>PriyaApp</span>
                        </a>
                        <p className="footer-tagline">
                            Building clean, fast, and responsive web experiences with React and React Router.
                        </p>
                    </div>

                    <div>
                        <h2 className="footer-heading">Navigation</h2>
                        <ul className="footer-links">
                            <li><a >Home</a></li>
                            <li><a >About</a></li>
                            <li><a >Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="footer-heading">Resources</h2>
                        <ul className="footer-links">
                            <li><a href="https://react.dev" target="_blank" rel="noreferrer">React Docs</a></li>
                            <li><a href="https://reactrouter.com" target="_blank" rel="noreferrer">React Router</a></li>
                            <li><a href="https://vite.dev" target="_blank" rel="noreferrer">Vite</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} PriyaApp. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
