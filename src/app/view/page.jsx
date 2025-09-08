// "use client";

// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { useSearchParams } from 'next/navigation';
// import { FaDownload, FaArrowLeft, FaWhatsapp, FaTimes, FaHome } from 'react-icons/fa';

// // WhatsApp Configuration
// const whatsappNumber = "03095691157";
// const whatsappLink = "https://wa.me/qr/7T4BO5WPQ5Q3L1";

// export default function PdfViewPage() {
//   const searchParams = useSearchParams();
//   const [pdfFile, setPdfFile] = useState('');
//   const [pdfTitle, setPdfTitle] = useState('');
//   const [hasError, setHasError] = useState(false);

//   useEffect(() => {
//     // Check if we're running on the client side
//     if (typeof window !== 'undefined') {
//       const urlParams = new URLSearchParams(window.location.search);
//       const file = urlParams.get('file');
//       const title = urlParams.get('title');
      
//       if (file && title) {
//         setPdfFile(decodeURIComponent(file));
//         setPdfTitle(decodeURIComponent(title));
//       } else {
//         setHasError(true);
//       }
//     }
//   }, []);

//   const handleDownload = () => {
//     const link = document.createElement('a');
//     link.href = `/pdfs/${encodeURIComponent(pdfFile)}`;
//     link.download = pdfFile;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   if (hasError) {
//     return (
//       <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex items-center justify-center p-4">
//         <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-md w-full">
//           <FaTimes className="text-red-500 text-5xl mx-auto mb-4" />
//           <h1 className="text-2xl font-bold text-gray-800 mb-4">Error Loading PDF</h1>
//           <p className="text-gray-600 mb-6">The requested PDF could not be found. Please check the URL and try again.</p>
//           <div className="flex flex-col space-y-3">
//             <Link href="/document" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
//               Back to Documents
//             </Link>
//             <Link href="/" className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
//               <FaHome className="inline mr-2" /> Back to Home
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-900">
//       {/* Header */}
//       <header className="bg-gray-800 shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center flex-wrap gap-2">
//           <Link href="/document" className="flex items-center text-white hover:text-gray-300">
//             <FaArrowLeft className="mr-2" /> Back to Documents
//           </Link>
          
//           <h1 className="text-xl font-bold text-white text-center mx-2 truncate max-w-xs">
//             {pdfTitle || 'Loading...'}
//           </h1>
          
//           <div className="flex items-center space-x-2">
//             <button 
//               onClick={handleDownload}
//               className="bg-green-600 text-white px-3 py-2 rounded-lg flex items-center hover:bg-green-700 transition text-sm"
//             >
//               <FaDownload className="mr-1" /> Download
//             </button>
//             <Link href={whatsappLink} target="_blank" className="bg-green-600 text-white px-3 py-2 rounded-lg flex items-center hover:bg-green-700 transition text-sm">
//               <FaWhatsapp className="mr-1" /> Help
//             </Link>
//           </div>
//         </div>
//       </header>

//       {/* PDF Viewer */}
//       <div className="w-full h-[calc(100vh-76px)]">
//         {pdfFile ? (
//           <iframe
//             src={`/pdfs/${encodeURIComponent(pdfFile)}#toolbar=1`}
//             className="w-full h-full border-none"
//             title={pdfTitle}
//           >
//             <div className="text-white text-center p-8">
//               <p>Your browser does not support PDF viewing.</p>
//               <button 
//                 onClick={handleDownload} 
//                 className="text-blue-300 underline mt-2"
//               >
//                 Download the PDF
//               </button>
//             </div>
//           </iframe>
//         ) : (
//           <div className="flex items-center justify-center h-full">
//             <div className="text-white text-center">
//               <p>Loading PDF viewer...</p>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Floating WhatsApp Button */}
//       <Link 
//         href={whatsappLink} 
//         target="_blank"
//         className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-40"
//       >
//         <FaWhatsapp className="text-2xl" />
//       </Link>
//     </div>
//   );
// }



// src/app/view/page.jsx
export default function ViewPDF() {
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        src="/documents/Dispatch-notes.pdf"
        width="100%"
        height="100%"
        style={{ border: "none" }}
      />
    </div>
  );
}
