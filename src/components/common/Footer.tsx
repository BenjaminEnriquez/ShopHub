import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-gray-900">ShopHub</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Your trusted e-commerce destination for quality products at great prices. Shop with confidence and style.
            </p>
            <div className="flex space-x-4">
              <button className="text-gray-400 hover:text-indigo-400 transition-colors" onClick={() => alert('Twitter link - would open in new tab')}>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </button>
              <button className="text-gray-400 hover:text-indigo-400 transition-colors" onClick={() => alert('Facebook link - would open in new tab')}>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                </svg>
              </button>
              <button className="text-gray-400 hover:text-indigo-400 transition-colors" onClick={() => alert('Pinterest link - would open in new tab')}>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.197.199.225.373.166.576-.053.174-.172.402-.402.402-.402 0-.402-.225-.402-.225-.346-1.391-1.281-4.36-1.281-7.734C3.90 7.29 7.395 3.975 12.017 3.975c4.623 0 8.23 3.315 8.23 7.734 0 4.623-2.309 8.230-5.508 8.230-1.073 0-2.849-.402-3.315-1.281 0 0-.7 2.676-.87 3.33-.314 1.203-1.16 2.702-1.729 3.616C9.934 23.027 10.943 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </button>
              <button className="text-gray-400 hover:text-indigo-400 transition-colors" onClick={() => alert('GitHub link - would open in new tab')}>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.216 0c-6.628 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.30.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="/about" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">About Us</a></li>
              <li><a href="/contact" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Contact</a></li>
              <li><a href="/careers" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Careers</a></li>
              <li><a href="/blog" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Blog</a></li>
              <li><a href="/press" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Press</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Customer Service</h4>
            <ul className="space-y-3">
              <li><a href="/help" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Help Center</a></li>
              <li><a href="/shipping" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Shipping Info</a></li>
              <li><a href="/returns" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Returns</a></li>
              <li><a href="/size-guide" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Size Guide</a></li>
              <li><a href="/track-order" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">Track Order</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-6">Stay Updated</h4>
            <p className="text-gray-600 mb-6 leading-relaxed">Subscribe to get special offers, free giveaways, and updates.</p>
            <form className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-indigo-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-indigo-700 transition-all transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 mt-16 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="flex flex-wrap justify-center lg:justify-start space-x-8">
              <a href="/privacy" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">
                Privacy Policy
              </a>
              <a href="/terms" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">
                Terms of Service
              </a>
              <a href="/cookies" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">
                Cookie Policy
              </a>
              <a href="/accessibility" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm font-medium">
                Accessibility
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-gray-600 text-sm">
                © 2025 ShopHub. All rights reserved.
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-500">Powered by</span>
                <span className="text-xs text-indigo-600 font-semibold">React & TypeScript</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;