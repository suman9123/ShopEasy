
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 px-6">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-6">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold">
            Shop<span className="text-purple-500">Ease</span>
          </h2>
          <p className="text-gray-400 mt-2">
            Your one-stop online shopping store.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/shop" className="hover:text-white">Shop</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-400">Email: support@shopease.com</p>
          <p className="text-gray-400 mt-2">Phone: +91 9876543210</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-8 pt-5 text-center">
        <p className="text-gray-400 text-sm">
          © 2026 ShopEase. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
