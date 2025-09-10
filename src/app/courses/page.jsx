// import Image from "next/image";
// import Link from "next/link";
// import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

// const whatsappNumber = "+923001234567"; // Replace with your actual WhatsApp number
// const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

// const mainCourse = {
//   name: "Dispatch Course",
//   purchaseCost: 15000,
//   trainingCost: 28000,
//   image: "/bg-about.webp",
//   whatsapp: whatsappLink,
// };

// const subCourses = [
//   { name: "Dispatch Introduction", link: whatsappLink, image: "/sales.png" },
//   { name: "Sales", link: whatsappLink, image: "/introduction.png" },
//   { name: "Trucks Type", link: whatsappLink },
//   { name: "Dispatch Notes", link: whatsappLink },
// ];

// export default function CoursesPage() {
//   return (
//     <div className="max-w-6xl mx-auto p-6">
//       {/* Page Title */}
//       <h1 className="text-4xl font-bold text-center mb-8">Our Courses</h1>
//       <p className="text-center text-gray-600 mb-10">
//         Learn dispatching, sales, and logistics skills with <strong>Pro Edge Training Solutions</strong>.
//       </p>

//       {/* Main Course */}
//       <div className="bg-white shadow-lg rounded-xl p-6 mb-10 text-center">
//         <Image
//           src={mainCourse.image}
//           alt={mainCourse.name}
//           width={400}
//           height={250}
//           className="rounded-xl mx-auto mb-4"
//         />
//         <h2 className="text-3xl font-semibold mb-2">{mainCourse.name}</h2>
//         <p className="text-gray-700 mb-2">
//           <strong>Purchase Cost:</strong> Rs. {mainCourse.purchaseCost}
//         </p>
//         <p className="text-gray-700 mb-4">
//           <strong>Training Cost:</strong> Rs. {mainCourse.trainingCost}
//         </p>
//         <Link
//           href={mainCourse.whatsapp}
//           target="_blank"
//           className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
//         >
//           Contact on WhatsApp
//         </Link>
//       </div>

//       {/* Sub-Courses */}
//       <h3 className="text-2xl font-bold mb-4 text-center">Sub-Courses</h3>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
//         {subCourses.map((sub, index) => (
//           <div
//             key={index}
//             className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-xl transition"
//           >
//             <Link href={sub.link} target="_blank">
//               <Image
//                 src={mainCourse.image}
//                 alt={sub.name}
//                 width={200}
//                 height={150}
//                 className="rounded-lg mx-auto mb-3"
//               />
//               <h4 className="text-lg font-medium">{sub.name}</h4>
//               <p className="text-sm text-gray-600 mt-1">Rs. {mainCourse.trainingCost}</p>
//             </Link>
//           </div>
//         ))}
//       </div>

//       {/* Social Links */}
      
//     </div>
//   );
// }



import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

const whatsappNumber = "+923095691157"; // Replace with your actual WhatsApp number
const whatsappLink = `https://wa.me/${whatsappNumber.replace("+", "")}`;

const mainCourse = {
  name: "Dispatch Course",
  purchaseCost: 15000,
  trainingCost: 28000,
  image: "/bg-about.webp", // Main image
  whatsapp: whatsappLink,
};

const subCourses = [
  { name: "Dispatch Introduction", link: whatsappLink, image: "/introduction.png" },
  { name: "Sales", link: whatsappLink, image: "/sales.png" },
  { name: "Trucks Type", link: whatsappLink, image: "/truck-type.png" },
  { name: "Dispatch Notes", link: whatsappLink, image: "/notes.png" },
];

export default function CoursesPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center mb-8">Our Courses</h1>
      <p className="text-center text-gray-600 mb-10">
        Learn dispatching, sales, and logistics skills with{" "}
        <strong>Pro Edge Training Solutions</strong>.
      </p>

      {/* Main Course */}
      <div className="bg-white shadow-lg rounded-xl p-6 mb-10 text-center">
        <Image
          src={mainCourse.image}
          alt={mainCourse.name}
          width={400}
          height={250}
          className="rounded-xl mx-auto mb-4"
        />
        <h2 className="text-3xl font-semibold mb-2">{mainCourse.name}</h2>
        <p className="text-gray-700 mb-2">
          <strong>Purchase Cost:</strong> Rs. {mainCourse.purchaseCost}
        </p>
        <p className="text-gray-700 mb-4">
          <strong>Training Cost:</strong> Rs. {mainCourse.trainingCost}
        </p>
        <Link
          href={mainCourse.whatsapp}
          target="_blank"
          className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Contact on WhatsApp
        </Link>
      </div>

      {/* Sub-Courses */}
      <h3 className="text-2xl font-bold mb-4 text-center">Sub-Courses</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {subCourses.map((sub, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl p-4 text-center hover:shadow-xl transition"
          >
            <Link href={sub.link} target="_blank">
              <Image
                src={sub.image}
                alt={sub.name}
                width={200}
                height={150}
                className="rounded-lg mx-auto mb-3"
              />
              <h4 className="text-lg font-medium">{sub.name}</h4>
              <p className="text-sm text-gray-600 mt-1">
                Rs. {mainCourse.trainingCost}
              </p>
            </Link>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-6">
        <Link href={whatsappLink} target="_blank">
          <FaWhatsapp className="text-3xl text-green-600 hover:scale-110 transition" />
        </Link>
        <Link href="https://www.instagram.com/pro__edge?igsh=MXRxd2t6Ym5pNzVtNA==" target="_blank">
          <FaInstagram className="text-3xl text-pink-500 hover:scale-110 transition" />
        </Link>
        <Link href="http://tiktok.com/@pro_edge4" target="_blank">
          <FaTiktok className="text-3xl text-black hover:scale-110 transition" />
        </Link>
      </div>
    </div>
  );
}
