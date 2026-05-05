import React from 'react';
import './Footer.css';

class Footer extends React.Component {
    render() {
        const footerStyle = {
            backgroundColor: '#0b0b0f',
            color: 'white',
            padding: '56px 0'
        };

        return (
            <footer style={footerStyle} className="footer-modern">
                <div className="container">
                    <div className="row align-items-center gy-4 text-center text-md-start">
                        
                        <div className="col-md-4">
                            <h5 className="text-uppercase mb-3 fw-semibold footer-heading">Get In Touch</h5>
                            <p className="mb-2 footer-contact-item">
                                <i className="bi bi-envelope-fill me-2"></i>
                                nesmaeid422@gmail.com
                            </p>
                            <p className="mb-0 footer-contact-item">
                                <i className="bi bi-telephone-fill me-2"></i>
                                01017053212
                            </p>
                        </div>

                        <div className="col-md-4 d-flex justify-content-center">
                            <button className="btn btn-outline-light px-4 py-2 text-uppercase footer-btn">
                                Contact Me
                            </button>
                        </div>

                        <div className="col-md-4 text-center text-md-end">
                            <div className="h4 mb-2 footer-socials">
                                <i className="bi bi-linkedin me-3 footer-icon"></i>
                                <i className="bi bi-facebook me-3 footer-icon"></i>
                                <i className="bi bi-twitter footer-icon"></i>
                            </div>
                            <p className="small mb-0 mt-3 footer-copyright">
                                Copyright &copy; 2026
                            </p>
                        </div>

                    </div>
                </div>
            </footer>
        );
    }
}

export default Footer;