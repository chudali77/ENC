import Link from 'next/link'
import Image from 'next/image'
import { Mountain, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Image src="/logo.svg" alt="Infinite Computer Solutions" width={120} height={40} className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Infinite Computer Solutions Nepal Employee Committee platform for employee engagement, fostering team spirit and innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/hiking" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Hiking Events
                </Link>
              </li>
              <li>
                <Link href="/sports" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Sports Activities
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Company Events
                </Link>
              </li>
              <li>
                <Link href="/calendar" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Event Calendar
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-primary-500 transition-colors">
                  About NEC
                </Link>
              </li>
              <li>
                <Link href="/guidelines" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Event Guidelines
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-primary-500 transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-primary-500 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary-500" />
                <span className="text-gray-400 text-sm">Hattisar Sadak 429, Ward No. 1<br/>Kathmandu, Nepal - 44600</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-500" />
                <a href="mailto:nec@infinite.com" className="text-gray-400 hover:text-primary-500 transition-colors">
                  nec@infinite.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-500" />
                <a href="https://www.infinite.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary-500 transition-colors">
                  www.infinite.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© {currentYear} Infinite Computer Solutions - Nepal Employee Committee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
