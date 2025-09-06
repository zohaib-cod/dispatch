



// import Image from "next/image";
// import Link from "next/link";
// import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

// // ✅ WhatsApp Config
// const whatsappNumber = " +923095691157"; 
// const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

// // ✅ Main Course Data
// const course = {
//   name: "Dispatch Course",
//   purchaseCost: 15000,
//   trainingCost: 28000,
//   image: "/bg-about.webp",
//   whatsapp: whatsappLink,
// };

// // ✅ Sub Courses Data (name + image)
// const subCourses = [
//   { name: "Dispatch Introduction", image: "/introduction.png" },
//   { name: "Sales", image: "/sales.png" },
//   { name: "Trucks Type", image: "/truck-type.png" },
//   { name: "Dispatch Notes", image: "/notes.png" },
// ];

// export default function Home() {
//   return (
//     <div className="max-w-6xl mx-auto p-6">
      
//       {/* Company Info */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold mb-2">Pro Edge Training Solutions</h1>
//         <Link href={whatsappLink} target="_blank">
//           <p className="text-lg text-green-600 hover:underline">{whatsappNumber}</p>
//         </Link>
//       </div>

//       {/* Main Course */}
//       <div className="bg-white shadow-lg rounded-xl p-6 mb-10 text-center">
//         <Image
//           src={course.image}
//           alt={course.name}
//           width={300}
//           height={200}
//           className="rounded-xl mx-auto mb-4"
//         />
//         <h2 className="text-2xl font-semibold mb-2">{course.name}</h2>
//         <p className="text-gray-600"><strong>Purchase Cost:</strong> Rs. {course.purchaseCost}</p>
//         <p className="text-gray-600 mb-4"><strong>Training Cost:</strong> Rs. {course.trainingCost}</p>
//         <Link
//           href={course.whatsapp}
//           target="_blank"
//           className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
//         >
//           Contact on WhatsApp
//         </Link>
//       </div>

//       {/* Sub-Courses */}
//       <h3 className="text-2xl font-bold mb-4 text-center">Sub-Courses</h3>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
//         {subCourses.map((sub, i) => (
//           <div key={i} className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-xl transition">
//             <Link href={whatsappLink} target="_blank">
//               <Image
//                 src={sub.image}
//                 alt={sub.name}
//                 width={200}
//                 height={150}
//                 className="rounded-lg mx-auto mb-3"
//               />
//               <h4 className="text-lg font-medium">{sub.name}</h4>
//               <p className="text-sm text-gray-600 mt-1">Rs. {course.trainingCost}</p>
//             </Link>
//           </div>
//         ))}
//       </div>

//       {/* Social Links */}
//       <div className="flex justify-center space-x-6">
//         <Link href={whatsappLink} target="_blank">
//           <FaWhatsapp className="text-green-600 text-3xl hover:scale-110 transition" />
//         </Link>
//         <Link href="https://www.instagram.com/pro__edge?igsh=MXRxd2t6Ym5pNzVtNA==" target="_blank">
//           <FaInstagram className="text-pink-500 text-3xl hover:scale-110 transition" />
//         </Link>
//         <Link href="http://tiktok.com/@pro_edge4" target="_blank">
//           <FaTiktok className="text-black text-3xl hover:scale-110 transition" />
//         </Link>
//       </div>
//     </div>
//   );
// }



import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

// ✅ WhatsApp Config
const whatsappNumber = "+923095691157"; 
const message = "Hello, I want to ask about your services";
const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(message)}`;


// ✅ Main Course Data
const course = {
  name: "Dispatch Course",
  purchaseCost: 15000,
  trainingCost: 28000,
  image: "/bg-about.webp",
  whatsapp: whatsappLink,
};

// ✅ Sub Courses Data (name + image)
const subCourses = [
  { name: "Dispatch Introduction", image: "/introduction.png" },
  { name: "Sales", image: "/sales.png" },
  { name: "Trucks Type", image: "/truck-type.png" },
  { name: "Dispatch Notes", image: "/notes.png" },
];

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      
      {/* Company Info */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Pro Edge Training Solutions</h1>
        <Link href={whatsappLink} target="_blank">
          <p className="text-lg text-green-600 hover:underline">{whatsappNumber}</p>
        </Link>
      </div>

      {/* Main Course */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-10 text-center">
        <Image
          src={course.image}
          alt={course.name}
          width={300}
          height={200}
          className="rounded-xl mx-auto mb-4"
        />
        <h2 className="text-2xl font-semibold mb-2">{course.name}</h2>
        <p className="text-gray-600"><strong>Purchase Cost:</strong> Rs. {course.purchaseCost}</p>
        <p className="text-gray-600 mb-4"><strong>Training Cost:</strong> Rs. {course.trainingCost}</p>
        <Link
          href={course.whatsapp}
          target="_blank"
          className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Contact on WhatsApp
        </Link>
      </div>

      {/* Sub-Courses */}
      <h3 className="text-2xl font-bold mb-4 text-center">Sub-Courses</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {subCourses.map((sub, i) => (
          <div key={i} className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-xl transition">
            <Link href={whatsappLink} target="_blank">
              <Image
                src={sub.image}
                alt={sub.name}
                width={200}
                height={150}
                className="rounded-lg mx-auto mb-3"
              />
              <h4 className="text-lg font-medium">{sub.name}</h4>
              <p className="text-sm text-gray-600 mt-1">Rs. {course.trainingCost}</p>
            </Link>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex justify-center space-x-6">
        <Link href={whatsappLink} target="_blank">
          <FaWhatsapp className="text-green-600 text-3xl hover:scale-110 transition" />
        </Link>
        <Link href="https://www.instagram.com/pro__edge?igsh=MXRxd2t6Ym5pNzVtNA==" target="_blank">
          <FaInstagram className="text-pink-500 text-3xl hover:scale-110 transition" />
        </Link>
        <Link href="http://tiktok.com/@pro_edge4" target="_blank">
          <FaTiktok className="text-black text-3xl hover:scale-110 transition" />
        </Link>
      </div>

      {/* Floating WhatsApp Button */}
      <Link 
        href={whatsappLink} 
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-50"
      >
        <FaWhatsapp className="text-2xl" />
      </Link>
    </div>
  );
}





