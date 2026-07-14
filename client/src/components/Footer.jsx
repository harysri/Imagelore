//client/src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Github, Heart } from "lucide-react";
import { BookOpen } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-purple-500/20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-7 h-7 text-purple-400" />
              <span className="text-2xl font-bold text-white">ImageLore</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Transform your imagination into stunning visuals with AI-powered
              image generation and analysis.
            </p>
            <div className="flex space-x-4">
              <Link
                to="https://github.com/harysri/ImageLore"
                className="text-slate-400 hover:text-purple-400 transition-colors duration-300 transform hover:scale-110"
              >
                <Github className="w-5 h-5" />
              </Link>
              <Link
                to="https://github.com/harysri/ImageLore/blob/main/README.md"
                className="text-slate-400 hover:text-purple-400 transition-colors duration-300 transform hover:scale-110"
              >
                <BookOpen className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/login"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                >
                  Signup
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  className="text-slate-400 hover:text-purple-400 transition-colors duration-300 text-sm"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <p className="text-slate-500 text-sm flex items-center">
              © {new Date().getFullYear()} ImageLore. Made with{" "}
              <Heart className="w-4 h-4 mx-1 text-pink-500 fill-pink-500" /> by
              ImageLore Team
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
