import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

const whatsappNumber = "+923095691157"; // Replace with your number
const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
        {/* Left - Company Info */}
        <div className="text-center sm:text-left mb-4 sm:mb-0">
          <h2 className="text-lg font-semibold">Pro Edge Training Solutions</h2>
          <p className="text-sm">Empowering Dispatch & Logistics Training</p>
        </div>

        {/* Middle - Social Icons */}
        <div className="flex space-x-6 mb-4 sm:mb-0">
          <Link href={whatsappLink} target="_blank">
            <FaWhatsapp className="text-green-500 text-2xl hover:scale-110 transition" />
          </Link>
          <Link href="https://www.instagram.com/pro__edge?igsh=MXRxd2t6Ym5pNzVtNA==" target="_blank">
            <FaInstagram className="text-pink-500 text-2xl hover:scale-110 transition" />
          </Link>
          <Link href="http://tiktok.com/@pro_edge4" target="_blank">
            <FaTiktok className="text-white text-2xl hover:scale-110 transition" />
          </Link>
        </div>

        {/* Right - Contact */}
        <div className="text-center sm:text-right">
          <Link href={whatsappLink} target="_blank">
            <p className="text-sm hover:underline">{whatsappNumber}</p>
          </Link>
          <p className="text-xs text-gray-400">© {new Date().getFullYear()} Pro Edge</p>
        </div>
      </div>
    </footer>
  );
}
