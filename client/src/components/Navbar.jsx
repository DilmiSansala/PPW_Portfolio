import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Reflection', href: '#reflection' },
        { name: 'Career Map', href: '#career' },
        { name: 'Resume', href: '#cv' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'}`}>
            <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
                <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">DS.</a>

                <div className="hidden md:flex gap-8">
                    {links.map(link => (
                        <a key={link.name} href={link.href} className="text-gray-300 hover:text-white font-medium transition-colors">{link.name}</a>
                    ))}
                </div>

                <button className="md:hidden text-white" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 shadow-xl py-4 flex flex-col items-center gap-4">
                    {links.map(link => (
                        <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="text-gray-300 hover:text-white font-medium">{link.name}</a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
