import React from 'react';

const Footer = () => {
    return (
        <footer className="footer mt-5 py-5">
            <div className="container">
                <div className="row">
                    {/* Customer Care Section */}
                    <div className="col-lg-4 col-md-6 mb-4">
                        <div className="footer-section">
                            <h5 className="footer-title">Customer Care</h5>
                            <ul className="footer-links">
                                <li><a href="#help">Help Center</a></li>
                                <li><a href="#contact">Contact Us</a></li>
                                <li><a href="#support">Technical Support</a></li>
                                <li><a href="#feedback">Feedback</a></li>
                                <li><a href="#faq">FAQ</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="col-lg-4 col-md-6 mb-4">
                        <div className="footer-section">
                            <h5 className="footer-title">About</h5>
                            <ul className="footer-links">
                                <li><a href="#company">Our Company</a></li>
                                <li><a href="#team">Our Team</a></li>
                                <li><a href="#careers">Careers</a></li>
                                <li><a href="#press">Press</a></li>
                                <li><a href="#blog">Blog</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Licenses Section */}
                    <div className="col-lg-4 col-md-6 mb-4">
                        <div className="footer-section">
                            <h5 className="footer-title">Licenses</h5>
                            <ul className="footer-links">
                                <li><a href="#terms">Terms of Service</a></li>
                                <li><a href="#privacy">Privacy Policy</a></li>
                                <li><a href="#cookies">Cookie Policy</a></li>
                                <li><a href="#licenses">Content Licenses</a></li>
                                <li><a href="#compliance">Compliance</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer-bottom">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="copyright mb-0">
                                © 2024 Movie App. All rights reserved.
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end">
                            <div className="social-links">
                                <a href="#facebook" className="social-link">
                                    <span>f</span>
                                </a>
                                <a href="#twitter" className="social-link">
                                    <span>t</span>
                                </a>
                                <a href="#instagram" className="social-link">
                                    <span>i</span>
                                </a>
                                <a href="#linkedin" className="social-link">
                                    <span>in</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
