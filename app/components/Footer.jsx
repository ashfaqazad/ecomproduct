export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              FreebieCentral
            </h3>
            <p className="text-gray-400 text-sm">
              Download premium digital products absolutely free. Quality resources for everyone.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">Resume Templates</a></li>
              <li><a href="#" className="hover:text-white transition">PowerPoint</a></li>
              <li><a href="#" className="hover:text-white transition">Excel Templates</a></li>
              <li><a href="#" className="hover:text-white transition">Graphics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-3">
              Get weekly free resources
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2 rounded-l-lg text-gray-900 focus:outline-none"
              />
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-r-lg transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          © 2024 FreebieCentral. All rights reserved. Made with ❤️ for creators.
        </div>
      </div>
    </footer>
  );
}
