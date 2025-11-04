import { Instagram, WhatsApp } from "@mui/icons-material"

export function Footer() {
  return (
    <footer className="left-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Contact Us</h3>
          <p className="text-gray-600">123 Dream Street, Palm City</p>
          <p className="text-gray-600">Phone: +91 78987 14435</p>
          <p className="text-gray-600">Email: contact@laxyysaxyy.com</p>
        </div>

        {/* Social Media */}
        <div className="flex justify-center md:justify-start items-center space-x-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-pink-600 transition"
          >
            <Instagram fontSize="medium" />
          </a>
          <a
            href="https://wa.me/7898714435"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-green-600 transition"
          >
            <WhatsApp fontSize="medium" />
          </a>
        </div>

      </div>
    </footer>
  )
}
