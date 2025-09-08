// import React from "react";
// import { FaCamera, FaPencilAlt, FaFilm } from "react-icons/fa";
// import { FaFacebookF, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

// import { IoHomeOutline } from "react-icons/io5";
// import { MdArrowForwardIos } from "react-icons/md";

// export default function Contact() {
//   return (
// <div>
// {/* // ============================= */}

// {/* for all
//         |
//         v               */}
//       <div
//   className="bg-cover bg-center h-14"
//   style={{ backgroundImage: `url(${'/banner.jpg'})` }}
// >
// {/* 
// <div className='text-red-700'><h1 className='text-white font-bold flex justify-center  relative top-40 text-4xl pl-[5rem] text-red-700	'>Contact</h1></div>

// <div ><a href="http://localhost:3000/" className='text-white flex justify-center text-center items-center relative top-44 text-xl '> <IoHomeOutline />
// All <span className='text-xs	relative left-2'><MdArrowForwardIos />
// </span> </a> </div> */}



// {/* 
// <div className='text-red-700'><a href="http://localhost:3000/gallery" className='text-white flex justify-center text-center items-center relative top-36 pl-[9rem]  text-red-700 text-xl '>Contact</a></div> */}

// </div>{/* end div for all */}

//     {/* //  =============== */}
//     <div className="bg-white px-4 md:px-20 py-12">

// {/* ================= */}


//         {/* ================== */}
//       {/* Top Text Section */}
//       <div className="mb-10">
//         <h2 className="text-4xl font-bold mb-6">Let’s Work <br /> Together</h2>

//         <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
//           {/* Email */}
//           {/* <div>
//             <p className="font-semibold text-black">Email</p>
//             <p>alizohaibpkp12@gmail.com</p>
//           </div> */}

//           {/* Visit */}
//           <div>
//             <p className="font-semibold text-black">Visit Us</p>
//             <p>16 D block, New lahore city, punjab, pakistan</p>
//           </div>

//           {/* Call */}
//           <div>
//             <p className="font-semibold text-black">Call Us</p>
//             <p> +923095691157</p>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Google Map */}
//       <div className="w-full h-[400px]">
//         <iframe
//           title="Arfa Tower Map"
//           src="https://www.google.com/maps/search/16+d+block+new+lahore+city+punjab+pakistan/@31.4229699,74.1250719,11z/data=!3m1!4b1?entry=ttu&g_ep=EgoyMDI1MDkwMy4wIKXMDSoASAFQAw%3D%3D"
//           width="100%"
//           height="100%"
//           className="w-full h-full rounded-md border-0"
//           allowFullScreen=""
//           loading="lazy"
//           referrerPolicy="no-referrer-when-downgrade"
//         ></iframe>
//       </div>
//     </div>

//     </div>
//   );
// }




import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { IoHomeOutline } from "react-icons/io5";
import { MdArrowForwardIos } from "react-icons/md";

export default function Contact() {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="bg-cover bg-center h-14"
        style={{ backgroundImage: `url(${'/banner.jpg'})` }}
      >
        {/* You can add banner content here if needed */}
      </div>

      {/* Contact Content Section */}
      <div className="bg-white px-4 md:px-20 py-12">
        {/* Top Text Section */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold mb-6">Let's Work <br /> Together</h2>

          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            {/* Visit Section */}
            <div>
              <p className="font-semibold text-black">Visit Us</p>
              <p>16 D block, New lahore city, punjab, pakistan</p>
            </div>

            {/* Call Section */}
            <div>
              <p className="font-semibold text-black">Call Us</p>
              <p>+923095691157</p>
            </div>

            {/* WhatsApp Section */}
            <div>
              <p className="font-semibold text-black">WhatsApp</p>
              <p>+923095691157</p>
            </div>
          </div>
        </div>

        {/* Bottom Google Map */}
        <div className="w-full h-[400px]">
          <iframe
            title="Office Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108939.1293219676!2d74.18223334999999!3d31.4826352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919045c4fe2e2c9%3A0x2e81a7d2c645383!2sNew%20Lahore%20City%2C%20Lahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1725541234567!5m2!1sen!2s"
            width="100%"
            height="100%"
            className="w-full h-full rounded-md border-0"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Additional Contact Information */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Get In Touch</h3>
            <p className="text-gray-600 mb-4">
              Have questions about our dispatch training programs? Reach out to us and we'll be happy to assist you.
            </p>
            {/* <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-blue-400 text-white p-2 rounded-full hover:bg-blue-500 transition">
                <FaTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="bg-blue-800 text-white p-2 rounded-full hover:bg-blue-900 transition">
                <FaLinkedinIn />
              </a>
            </div> */}
          </div>
{/*           
          <div>
            <h3 className="text-2xl font-semibold mb-4">Business Hours</h3>
            <div className="text-gray-600">
              <p className="flex justify-between"><span>Monday - Friday:</span> <span>9:00 AM - 6:00 PM</span></p>
              <p className="flex justify-between"><span>Saturday:</span> <span>10:00 AM - 4:00 PM</span></p>
              <p className="flex justify-between"><span>Sunday:</span> <span>Closed</span></p>
            </div>
          </div> */}
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923095691157" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-50"
      >
        <FaWhatsapp className="text-2xl" />
      </a>
    </div>
  );
}