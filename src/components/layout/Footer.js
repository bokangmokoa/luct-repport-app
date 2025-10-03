import React from 'react';
import { FaGithub, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-dark text-white mt-5">
            <div className="container py-5">
                <div className="row">
                    {/* About Section */}
                    <div className="col-lg-4 col-md-6 mb-4">
                        <h5 className="text-uppercase mb-3">LUCT Reporting System</h5>
                        <p className="text-light opacity-75">
                            A comprehensive platform for managing academic reports, monitoring progress,
                            and facilitating communication between students, lecturers, and administrators.
                        </p>
                        <div className="d-flex">
                            <button className="btn btn-link text-white p-0 me-3" title="GitHub">
                                <FaGithub size={24} />
                            </button>
                            <a href="mailto:support@luct.edu" className="text-white me-3" title="Email">
                                <FaEnvelope size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6 mb-4">
                        <h5 className="text-uppercase mb-3">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="/student/dashboard" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    Student Portal
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/lecturer/dashboard" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    Lecturer Portal
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/pl/dashboard" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    Program Leader
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/prl/dashboard" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    PRL Portal
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h5 className="text-uppercase mb-3">Support</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2 d-flex align-items-center">
                                <FaEnvelope className="me-2" />
                                <a href="mailto:support@luct.edu" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    support@luct.edu
                                </a>
                            </li>
                            <li className="mb-2 d-flex align-items-center">
                                <FaPhone className="me-2" />
                                <a href="tel:+1234567890" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    +1 (234) 567-8900
                                </a>
                            </li>
                            <li className="mb-2 d-flex align-items-center">
                                <FaMapMarkerAlt className="me-2" />
                                <span className="text-light opacity-75">
                                    123 University Street, Academic City
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* System Info */}
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h5 className="text-uppercase mb-3">System</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <span className="text-light opacity-75">Version: 1.0.0</span>
                            </li>
                            <li className="mb-2">
                                <span className="text-light opacity-75">Last Updated: {currentYear}</span>
                            </li>
                            <li className="mb-2">
                                <a href="/login" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    Login
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/register" className="text-light text-decoration-none opacity-75 hover-opacity-100">
                                    Register
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="bg-black bg-opacity-50 py-3">
                <div className="container text-center">
                    <small className="text-light opacity-75">
                        &copy; {currentYear} LUCT Reporting System. All rights reserved. |
                        <button className="btn btn-link text-light text-decoration-none p-0 ms-2 opacity-75">
                            Privacy Policy
                        </button> |
                        <button className="btn btn-link text-light text-decoration-none p-0 ms-2 opacity-75">
                            Terms of Service
                        </button>
                    </small>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
