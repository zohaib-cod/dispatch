// // // // // import Image from "next/image";
// // // // // import Link from "next/link";

// // // // // const pdfs = [
// // // // //   {
// // // // //     title: "PDF Document 1",
// // // // //     file: "/pdfs/file1.pdf",
// // // // //     image: "/images/pdf-thumbnail.jpg",
// // // // //   },
// // // // //   {
// // // // //     title: "PDF Document 2",
// // // // //     file: "/pdfs/file2.pdf",
// // // // //     image: "/images/pdf-thumbnail.jpg",
// // // // //   },
// // // // //   {
// // // // //     title: "PDF Document 3",
// // // // //     file: "/pdfs/Dispatch Introduction.pdf",
// // // // //     image: "/images/pdf-thumbnail.jpg",
// // // // //   },
// // // // //   {
// // // // //     title: "PDF Document 4",
// // // // //     file: "/pdfs/file3.pdf",
// // // // //     image: "/images/pdf-thumbnail.jpg",
// // // // //   },
// // // // // ];

// // // // // export default function DocumentPage() {
// // // // //   return (
// // // // //     <div className="max-w-6xl mx-auto p-6">
// // // // //       <h1 className="text-3xl font-bold text-center mb-8">Documents</h1>
      
// // // // //       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
// // // // //         {pdfs.map((pdf, index) => (
// // // // //           <div
// // // // //             key={index}
// // // // //             className="bg-white shadow-lg rounded-xl p-4 hover:shadow-2xl transition cursor-pointer"
// // // // //           >
// // // // //             <Link href={pdf.file} target="_blank" download>
// // // // //               <div className="flex flex-col items-center">
// // // // //                 <Image
// // // // //                   src={pdf.image}
// // // // //                   alt={pdf.title}
// // // // //                   width={200}
// // // // //                   height={250}
// // // // //                   className="rounded-lg mb-4"
// // // // //                 />
// // // // //                 <h2 className="text-lg font-semibold text-center">{pdf.title}</h2>
// // // // //               </div>
// // // // //             </Link>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }


// // // // "use client";
// // // // import { useState } from 'react';
// // // // import Image from 'next/image';
// // // // import Link from 'next/link';
// // // // import { FaDownload, FaEye, FaTimes, FaWhatsapp, FaArrowLeft } from 'react-icons/fa';

// // // // // WhatsApp Configuration
// // // // const whatsappNumber = "03095691157";
// // // // const whatsappLink = "https://wa.me/qr/7T4BO5WPQ5Q3L1";

// // // // const pdfs = [
// // // //   {
// // // //     title: "Dispatch Introduction",
// // // //     file: "/pdf/dispatch-introduction.pdf",
// // // //     image: "/images/pdf-thumbnail.jpg",
// // // //   },
// // // //   {
// // // //     title: "Dispatch Notes",
// // // //     file: "/pdf/dispatch-notes.pdf",
// // // //     image: "/images/pdf-thumbnail.jpg",
// // // //   },
// // // //   {
// // // //     title: "Sales Notes",
// // // //     file: "/pdf/sales-notes.pdf",
// // // //     image: "/images/pdf-thumbnail.jpg",
// // // //   },
// // // //   {
// // // //     title: "Trucks Type",
// // // //     file: "/pdf/trucks-type.pdf",
// // // //     image: "/notes.png",
// // // //   },
// // // // ];

// // // // export default function DocumentPage() {
// // // //   const [selectedPdf, setSelectedPdf] = useState(null);
// // // //   const [showModal, setShowModal] = useState(false);

// // // //   const handleViewPdf = (pdf) => {
// // // //     setSelectedPdf(pdf);
// // // //     setShowModal(true);
// // // //   };

// // // //   const handleDownloadPdf = (pdf) => {
// // // //     // Create a temporary anchor element to trigger download
// // // //     const link = document.createElement('a');
// // // //     link.href = pdf.file;
// // // //     link.download = pdf.title + '.pdf';
// // // //     document.body.appendChild(link);
// // // //     link.click();
// // // //     document.body.removeChild(link);
// // // //   };

// // // //   const closeModal = () => {
// // // //     setShowModal(false);
// // // //     setSelectedPdf(null);
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
// // // //       {/* Header */}
// // // //       <header className="bg-white shadow-sm">
// // // //         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
// // // //           <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800">
// // // //             <FaArrowLeft className="mr-2" /> Back to Home
// // // //           </Link>
// // // //           <div className="flex items-center">
// // // //             <div className="bg-green-600 text-white p-2 rounded-lg mr-3">
// // // //               <FaWhatsapp className="text-xl" />
// // // //             </div>
// // // //             <h1 className="text-xl font-bold text-gray-800">Pro Edge Training</h1>
// // // //           </div>
// // // //           <Link href={whatsappLink} target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition">
// // // //             <FaWhatsapp className="mr-2" /> Contact Us
// // // //           </Link>
// // // //         </div>
// // // //       </header>

// // // //       <div className="max-w-6xl mx-auto p-6">
// // // //         <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Training Documents</h1>
// // // //         <p className="text-center text-gray-600 mb-8">Click on any document to view or download</p>
        
// // // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
// // // //           {pdfs.map((pdf, index) => (
// // // //             <div
// // // //               key={index}
// // // //               className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition-all cursor-pointer border border-gray-200"
// // // //             >
// // // //               <div className="flex flex-col items-center">
// // // //                 <div className="relative w-full h-48 bg-gray-200 rounded-lg mb-4 overflow-hidden">
// // // //                   <div className="absolute inset-0 flex items-center justify-center">
// // // //                     <div className="text-center">
// // // //                       <div className="text-red-600 text-5xl mb-2">PDF</div>
// // // //                       <div className="text-gray-500 text-sm">Document</div>
// // // //                     </div>
// // // //                   </div>
// // // //                 </div>
// // // //                 <h2 className="text-lg font-semibold text-center mb-4 text-gray-800">{pdf.title}</h2>
                
// // // //                 <div className="flex space-x-3 w-full">
// // // //                   <button 
// // // //                     onClick={() => handleViewPdf(pdf)}
// // // //                     className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-blue-700 transition"
// // // //                   >
// // // //                     <FaEye className="mr-1" /> View
// // // //                   </button>
// // // //                   <button 
// // // //                     onClick={() => handleDownloadPdf(pdf)}
// // // //                     className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-green-700 transition"
// // // //                   >
// // // //                     <FaDownload className="mr-1" /> Download
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         {/* Additional Info Section */}
// // // //         <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
// // // //           <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Need Help?</h2>
// // // //           <p className="text-center text-gray-600 mb-6">
// // // //             If you have any questions about these documents or our training programs, 
// // // //             feel free to contact us on WhatsApp. We're here to help!
// // // //           </p>
// // // //           <div className="text-center">
// // // //             <Link
// // // //               href={whatsappLink}
// // // //               target="_blank"
// // // //               className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition text-lg font-medium"
// // // //             >
// // // //               <FaWhatsapp className="inline-block mr-2" /> Contact on WhatsApp
// // // //             </Link>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* PDF Modal */}
// // // //       {showModal && selectedPdf && (
// // // //         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
// // // //           <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-screen overflow-hidden">
// // // //             <div className="flex justify-between items-center p-4 border-b">
// // // //               <h3 className="text-xl font-semibold text-gray-800">{selectedPdf.title}</h3>
// // // //               <button 
// // // //                 onClick={closeModal}
// // // //                 className="text-gray-500 hover:text-gray-700"
// // // //               >
// // // //                 <FaTimes className="text-xl" />
// // // //               </button>
// // // //             </div>
// // // //             <div className="p-4 h-96 md:h-[500px] overflow-auto">
// // // //               <div className="flex items-center justify-center h-full">
// // // //                 <div className="text-center">
// // // //                   <div className="text-red-600 text-6xl mb-4">PDF</div>
// // // //                   <p className="text-gray-600 mb-4">This is a preview of {selectedPdf.title}</p>
// // // //                   <p className="text-gray-500 text-sm mb-6">In a real application, the PDF would be displayed here</p>
// // // //                   <div className="flex justify-center space-x-4">
// // // //                     <a 
// // // //                       href={selectedPdf.file} 
// // // //                       target="_blank" 
// // // //                       rel="noopener noreferrer"
// // // //                       className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition"
// // // //                     >
// // // //                       <FaEye className="mr-2" /> Open in New Tab
// // // //                     </a>
// // // //                     <button 
// // // //                       onClick={() => handleDownloadPdf(selectedPdf)}
// // // //                       className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition"
// // // //                     >
// // // //                       <FaDownload className="mr-2" /> Download
// // // //                     </button>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Floating WhatsApp Button */}
// // // //       <Link 
// // // //         href={whatsappLink} 
// // // //         target="_blank"
// // // //         className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-40"
// // // //       >
// // // //         <FaWhatsapp className="text-2xl" />
// // // //       </Link>


// // // //     </div>
// // // //   );
// // // // }





// // // "use client";

// // // import { useState } from 'react';
// // // import Link from 'next/link';
// // // import { FaDownload, FaEye, FaTimes, FaWhatsapp, FaArrowLeft, FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';

// // // // WhatsApp Configuration
// // // const whatsappNumber = "03095691157";
// // // const whatsappLink = "https://wa.me/qr/7T4BO5WPQ5Q3L1";

// // // // PDF data - these should be in your public/pdfs/ directory
// // // const pdfs = [
// // //   {
// // //     title: "Dispatch Introduction",
// // //     filename: "Dispatch Introduction.pdf",
// // //     description: "Learn the fundamentals of dispatch operations",
// // //   },
// // //   {
// // //     title: "Dispatch Notes",
// // //     filename: "Dispatch Notes.pdf",
// // //     description: "Important notes for dispatchers",
// // //   },
// // //   {
// // //     title: "Sales Notes",
// // //     filename: "Sales Notes.pdf",
// // //     description: "Sales strategies and techniques",
// // //   },
// // //   {
// // //     title: "Trucks Type",
// // //     filename: "Trucks Type.pdf",
// // //     description: "Guide to different truck types and their uses",
// // //   },
// // // ];

// // // export default function DocumentPage() {
// // //   const [selectedPdf, setSelectedPdf] = useState(null);
// // //   const [showModal, setShowModal] = useState(false);

// // //   const handleViewPdf = (pdf) => {
// // //     // Directly open PDF in the same tab
// // //     window.location.href = `/pdfs/${pdf.filename}`;
// // //   };

// // //   const handleDownloadPdf = (pdf) => {
// // //     // Create a temporary anchor element to trigger download
// // //     const link = document.createElement('a');
// // //     link.href = `/pdfs/${pdf.filename}`;
// // //     link.download = pdf.filename;
// // //     document.body.appendChild(link);
// // //     link.click();
// // //     document.body.removeChild(link);
// // //   };

// // //   const showPdfInfo = (pdf) => {
// // //     setSelectedPdf(pdf);
// // //     setShowModal(true);
// // //   };

// // //   const closeModal = () => {
// // //     setShowModal(false);
// // //     setSelectedPdf(null);
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
// // //       {/* Header */}
// // //       <header className="bg-white shadow-sm">
// // //         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
// // //           <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800">
// // //             <FaArrowLeft className="mr-2" /> Back to Home
// // //           </Link>
// // //           <div className="flex items-center">
// // //             <div className="bg-green-600 text-white p-2 rounded-lg mr-3">
// // //               <FaWhatsapp className="text-xl" />
// // //             </div>
// // //             <h1 className="text-xl font-bold text-gray-800">Pro Edge Training</h1>
// // //           </div>
// // //           <Link href={whatsappLink} target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition">
// // //             <FaWhatsapp className="mr-2" /> Contact Us
// // //           </Link>
// // //         </div>
// // //       </header>

// // //       <div className="max-w-6xl mx-auto p-6">
// // //         <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Training Documents</h1>
// // //         <p className="text-center text-gray-600 mb-8">Access our training materials - view online or download</p>
        
// // //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
// // //           {pdfs.map((pdf, index) => (
// // //             <div
// // //               key={index}
// // //               className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition-all border border-gray-200"
// // //             >
// // //               <div className="flex flex-col items-center">
// // //                 <div 
// // //                   className="relative w-full h-48 bg-red-50 rounded-lg mb-4 overflow-hidden flex items-center justify-center cursor-pointer"
// // //                   onClick={() => showPdfInfo(pdf)}
// // //                 >
// // //                   <div className="text-center p-4">
// // //                     <FaFilePdf className="text-red-600 text-5xl mx-auto mb-2" />
// // //                     <div className="text-red-700 font-medium">PDF Document</div>
// // //                     <p className="text-gray-600 text-sm mt-2">{pdf.description}</p>
// // //                   </div>
// // //                 </div>
// // //                 <h2 className="text-lg font-semibold text-center mb-4 text-gray-800">{pdf.title}</h2>
                
// // //                 <div className="flex space-x-3 w-full">
// // //                   <button 
// // //                     onClick={() => handleViewPdf(pdf)}
// // //                     className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-blue-700 transition"
// // //                   >
// // //                     <FaEye className="mr-1" /> View
// // //                   </button>
// // //                   <button 
// // //                     onClick={() => handleDownloadPdf(pdf)}
// // //                     className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-green-700 transition"
// // //                   >
// // //                     <FaDownload className="mr-1" /> Download
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>

// // //         {/* Instructions Section */}
// // //         <div className="bg-blue-50 rounded-xl p-6 mt-12">
// // //           <h2 className="text-2xl font-bold text-center mb-4 text-blue-800">How to Access PDFs</h2>
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// // //             <div className="bg-white p-4 rounded-lg shadow">
// // //               <h3 className="text-lg font-semibold mb-2 flex items-center">
// // //                 <FaEye className="text-blue-600 mr-2" /> View Online
// // //               </h3>
// // //               <p className="text-gray-700">Click the "View" button to open the PDF directly in your browser. This allows you to read the document without downloading it.</p>
// // //             </div>
// // //             <div className="bg-white p-4 rounded-lg shadow">
// // //               <h3 className="text-lg font-semibold mb-2 flex items-center">
// // //                 <FaDownload className="text-green-600 mr-2" /> Download
// // //               </h3>
// // //               <p className="text-gray-700">Click the "Download" button to save the PDF to your device. This allows you to access the document offline.</p>
// // //             </div>
// // //           </div>
// // //         </div>

// // //         {/* Direct Link Section */}
// // //         <div className="bg-yellow-50 rounded-xl p-6 mt-8">
// // //           <h2 className="text-xl font-bold text-center mb-4 text-yellow-800">Trouble Viewing PDFs?</h2>
// // //           <p className="text-center text-gray-700 mb-4">
// // //             If the View button doesn't work, you can try these direct links:
// // //           </p>
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //             {pdfs.map((pdf, index) => (
// // //               <a
// // //                 key={index}
// // //                 href={`/pdfs/${pdf.filename}`}
// // //                 target="_blank"
// // //                 rel="noopener noreferrer"
// // //                 className="bg-white p-3 rounded-lg border border-yellow-300 flex items-center justify-between hover:bg-yellow-50 transition"
// // //               >
// // //                 <span className="text-gray-800">{pdf.title}</span>
// // //                 <FaExternalLinkAlt className="text-yellow-600" />
// // //               </a>
// // //             ))}
// // //           </div>
// // //         </div>

// // //         {/* Additional Info Section */}
// // //         <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
// // //           <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Need Help?</h2>
// // //           <p className="text-center text-gray-600 mb-6">
// // //             If you have any questions about these documents or our training programs, 
// // //             feel free to contact us on WhatsApp. We're here to help!
// // //           </p>
// // //           <div className="text-center">
// // //             <Link
// // //               href={whatsappLink}
// // //               target="_blank"
// // //               className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition text-lg font-medium"
// // //             >
// // //               <FaWhatsapp className="inline-block mr-2" /> Contact on WhatsApp
// // //             </Link>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* PDF Info Modal */}
// // //       {showModal && selectedPdf && (
// // //         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
// // //           <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden">
// // //             <div className="flex justify-between items-center p-4 border-b">
// // //               <h3 className="text-xl font-semibold text-gray-800">{selectedPdf.title}</h3>
// // //               <button 
// // //                 onClick={closeModal}
// // //                 className="text-gray-500 hover:text-gray-700"
// // //               >
// // //                 <FaTimes className="text-xl" />
// // //               </button>
// // //             </div>
// // //             <div className="p-6">
// // //               <div className="flex items-center justify-center mb-6">
// // //                 <div className="bg-red-100 p-6 rounded-full">
// // //                   <FaFilePdf className="text-red-600 text-4xl" />
// // //                 </div>
// // //               </div>
              
// // //               <p className="text-gray-700 mb-6 text-center">{selectedPdf.description}</p>
              
// // //               <div className="bg-gray-100 p-4 rounded-lg mb-6">
// // //                 <h4 className="font-semibold mb-2">File Information:</h4>
// // //                 <p className="text-sm text-gray-600">Filename: {selectedPdf.filename}</p>
// // //                 <p className="text-sm text-gray-600">Location: /pdfs/{selectedPdf.filename}</p>
// // //               </div>
              
// // //               <div className="flex justify-center space-x-4">
// // //                 <button 
// // //                   onClick={() => handleViewPdf(selectedPdf)}
// // //                   className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition"
// // //                 >
// // //                   <FaEye className="mr-2" /> View Now
// // //                 </button>
// // //                 <button 
// // //                   onClick={() => handleDownloadPdf(selectedPdf)}
// // //                   className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition"
// // //                 >
// // //                   <FaDownload className="mr-2" /> Download
// // //                 </button>
// // //               </div>

// // //               <div className="mt-6 text-center">
// // //                 <a
// // //                   href={`/pdfs/${selectedPdf.filename}`}
// // //                   target="_blank"
// // //                   rel="noopener noreferrer"
// // //                   className="text-blue-600 hover:text-blue-800 inline-flex items-center"
// // //                 >
// // //                   Or open in new tab <FaExternalLinkAlt className="ml-1" />
// // //                 </a>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {/* Floating WhatsApp Button */}
// // //       <Link 
// // //         href={whatsappLink} 
// // //         target="_blank"
// // //         className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-40"
// // //       >
// // //         <FaWhatsapp className="text-2xl" />
// // //       </Link>

// // //       {/* Footer */}
// // //       <footer className="bg-gray-800 text-white py-8 mt-12">
// // //         <div className="max-w-6xl mx-auto px-6 text-center">
// // //           <p>© {new Date().getFullYear()} Pro Edge Training Solutions. All rights reserved.</p>
// // //           <p className="mt-2 text-gray-400">WhatsApp: {whatsappNumber}</p>
// // //         </div>
// // //       </footer>
// // //     </div>
// // //   );
// // // }








// // "use client";

// // import { useState } from 'react';
// // import Link from 'next/link';
// // import { FaDownload, FaEye, FaTimes, FaWhatsapp, FaArrowLeft, FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';
// // import { Document, Page, pdfjs } from 'react-pdf';
// // import 'react-pdf/dist/Page/AnnotationLayer.css';
// // import 'react-pdf/dist/Page/TextLayer.css';

// // // Configure PDF.js worker
// // pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

// // // WhatsApp Configuration
// // const whatsappNumber = "03095691157";
// // const whatsappLink = "https://wa.me/qr/7T4BO5WPQ5Q3L1";

// // // PDF data - these should be in your public/pdfs/ directory
// // const pdfs = [
// //   {
// //     title: "Dispatch Introduction",
// //     filename: "Dispatch Introduction.pdf",
// //     description: "Learn the fundamentals of dispatch operations",
// //   },
// //   {
// //     title: "Dispatch Notes",
// //     filename: "Dispatch Notes.pdf",
// //     description: "Important notes for dispatchers",
// //   },
// //   {
// //     title: "Sales Notes",
// //     filename: "Sales Notes.pdf",
// //     description: "Sales strategies and techniques",
// //   },
// //   {
// //     title: "Trucks Type",
// //     filename: "Trucks Type.pdf",
// //     description: "Guide to different truck types and their uses",
// //   },
// // ];

// // export default function DocumentPage() {
// //   const [selectedPdf, setSelectedPdf] = useState(null);
// //   const [showModal, setShowModal] = useState(false);
// //   const [numPages, setNumPages] = useState(null);
// //   const [pageNumber, setPageNumber] = useState(1);

// //   function onDocumentLoadSuccess({ numPages }) {
// //     setNumPages(numPages);
// //     setPageNumber(1);
// //   }

// //   function changePage(offset) {
// //     setPageNumber(prevPageNumber => prevPageNumber + offset);
// //   }

// //   function previousPage() {
// //     changePage(-1);
// //   }

// //   function nextPage() {
// //     changePage(1);
// //   }

// //   const handleViewPdf = (pdf) => {
// //     setSelectedPdf(pdf);
// //     setShowModal(true);
// //     setPageNumber(1);
// //   };

// //   const handleDownloadPdf = (pdf) => {
// //     // Create a temporary anchor element to trigger download
// //     const link = document.createElement('a');
// //     link.href = `/pdfs/${pdf.filename}`;
// //     link.download = pdf.filename;
// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //   };

// //   const showPdfInfo = (pdf) => {
// //     setSelectedPdf(pdf);
// //     setShowModal(true);
// //   };

// //   const closeModal = () => {
// //     setShowModal(false);
// //     setSelectedPdf(null);
// //     setPageNumber(1);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
// //       {/* Header */}
// //       <header className="bg-white shadow-sm">
// //         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
// //           <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800">
// //             <FaArrowLeft className="mr-2" /> Back to Home
// //           </Link>
// //           <div className="flex items-center">
// //             <div className="bg-green-600 text-white p-2 rounded-lg mr-3">
// //               <FaWhatsapp className="text-xl" />
// //             </div>
// //             <h1 className="text-xl font-bold text-gray-800">Pro Edge Training</h1>
// //           </div>
// //           <Link href={whatsappLink} target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition">
// //             <FaWhatsapp className="mr-2" /> Contact Us
// //           </Link>
// //         </div>
// //       </header>

// //       <div className="max-w-6xl mx-auto p-6">
// //         <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Training Documents</h1>
// //         <p className="text-center text-gray-600 mb-8">Access our training materials - view online or download</p>
        
// //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
// //           {pdfs.map((pdf, index) => (
// //             <div
// //               key={index}
// //               className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition-all border border-gray-200"
// //             >
// //               <div className="flex flex-col items-center">
// //                 <div 
// //                   className="relative w-full h-48 bg-red-50 rounded-lg mb-4 overflow-hidden flex items-center justify-center cursor-pointer"
// //                   onClick={() => showPdfInfo(pdf)}
// //                 >
// //                   <div className="text-center p-4">
// //                     <FaFilePdf className="text-red-600 text-5xl mx-auto mb-2" />
// //                     <div className="text-red-700 font-medium">PDF Document</div>
// //                     <p className="text-gray-600 text-sm mt-2">{pdf.description}</p>
// //                   </div>
// //                 </div>
// //                 <h2 className="text-lg font-semibold text-center mb-4 text-gray-800">{pdf.title}</h2>
                
// //                 <div className="flex space-x-3 w-full">
// //                   <button 
// //                     onClick={() => handleViewPdf(pdf)}
// //                     className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-blue-700 transition"
// //                   >
// //                     <FaEye className="mr-1" /> View
// //                   </button>
// //                   <button 
// //                     onClick={() => handleDownloadPdf(pdf)}
// //                     className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-green-700 transition"
// //                   >
// //                     <FaDownload className="mr-1" /> Download
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>

// //         {/* Instructions Section */}
// //         <div className="bg-blue-50 rounded-xl p-6 mt-12">
// //           <h2 className="text-2xl font-bold text-center mb-4 text-blue-800">How to Access PDFs</h2>
// //           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// //             <div className="bg-white p-4 rounded-lg shadow">
// //               <h3 className="text-lg font-semibold mb-2 flex items-center">
// //                 <FaEye className="text-blue-600 mr-2" /> View Online
// //               </h3>
// //               <p className="text-gray-700">Click the "View" button to open the PDF directly in your browser. This allows you to read the document without downloading it.</p>
// //             </div>
// //             <div className="bg-white p-4 rounded-lg shadow">
// //               <h3 className="text-lg font-semibold mb-2 flex items-center">
// //                 <FaDownload className="text-green-600 mr-2" /> Download
// //               </h3>
// //               <p className="text-gray-700">Click the "Download" button to save the PDF to your device. This allows you to access the document offline.</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Additional Info Section */}
// //         <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
// //           <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Need Help?</h2>
// //           <p className="text-center text-gray-600 mb-6">
// //             If you have any questions about these documents or our training programs, 
// //             feel free to contact us on WhatsApp. We're here to help!
// //           </p>
// //           <div className="text-center">
// //             <Link
// //               href={whatsappLink}
// //               target="_blank"
// //               className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition text-lg font-medium"
// //             >
// //               <FaWhatsapp className="inline-block mr-2" /> Contact on WhatsApp
// //             </Link>
// //           </div>
// //         </div>
// //       </div>

// //       {/* PDF Modal */}
// //       {showModal && selectedPdf && (
// //         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 overflow-auto">
// //           <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-screen overflow-hidden">
// //             <div className="flex justify-between items-center p-4 border-b">
// //               <h3 className="text-xl font-semibold text-gray-800">{selectedPdf.title}</h3>
// //               <button 
// //                 onClick={closeModal}
// //                 className="text-gray-500 hover:text-gray-700"
// //               >
// //                 <FaTimes className="text-xl" />
// //               </button>
// //             </div>
// //             <div className="p-4 max-h-[70vh] overflow-auto">
// //               <div className="flex justify-center mb-4">
// //                 <div className="flex items-center space-x-4">
// //                   <button
// //                     type="button"
// //                     disabled={pageNumber <= 1}
// //                     onClick={previousPage}
// //                     className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-300"
// //                   >
// //                     Previous
// //                   </button>
// //                   <span className="text-sm">
// //                     Page {pageNumber} of {numPages}
// //                   </span>
// //                   <button
// //                     type="button"
// //                     disabled={pageNumber >= numPages}
// //                     onClick={nextPage}
// //                     className="px-3 py-1 bg-blue-600 text-white rounded disabled:bg-gray-300"
// //                   >
// //                     Next
// //                   </button>
// //                 </div>
// //               </div>
              
// //               <div className="flex justify-center border rounded-lg p-2 bg-gray-50">
// //                 <Document
// //                   file={`/pdfs/${selectedPdf.filename}`}
// //                   onLoadSuccess={onDocumentLoadSuccess}
// //                   loading={<div className="text-center py-8">Loading PDF...</div>}
// //                   error={<div className="text-center py-8 text-red-600">Error loading PDF. Please try downloading instead.</div>}
// //                 >
// //                   <Page 
// //                     pageNumber={pageNumber} 
// //                     width={Math.min(800, window.innerWidth - 100)}
// //                     loading={<div className="text-center py-8">Loading page...</div>}
// //                   />
// //                 </Document>
// //               </div>
              
// //               <div className="flex justify-center space-x-4 mt-6">
// //                 <button 
// //                   onClick={() => handleDownloadPdf(selectedPdf)}
// //                   className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition"
// //                 >
// //                   <FaDownload className="mr-2" /> Download
// //                 </button>
// //                 <a
// //                   href={`/pdfs/${selectedPdf.filename}`}
// //                   target="_blank"
// //                   rel="noopener noreferrer"
// //                   className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition"
// //                 >
// //                   <FaExternalLinkAlt className="mr-2" /> Open in New Tab
// //                 </a>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Floating WhatsApp Button */}
// //       <Link 
// //         href={whatsappLink} 
// //         target="_blank"
// //         className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-40"
// //       >
// //         <FaWhatsapp className="text-2xl" />
// //       </Link>

// //       {/* Footer */}
// //       <footer className="bg-gray-800 text-white py-8 mt-12">
// //         <div className="max-w-6xl mx-auto px-6 text-center">
// //           <p>© {new Date().getFullYear()} Pro Edge Training Solutions. All rights reserved.</p>
// //           <p className="mt-2 text-gray-400">WhatsApp: {whatsappNumber}</p>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }


// "use client";

// import { useState } from 'react';
// import Link from 'next/link';
// import { FaDownload, FaEye, FaTimes, FaWhatsapp, FaArrowLeft, FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';

// // WhatsApp Configuration
// const whatsappNumber = "03095691157";
// const whatsappLink = "https://wa.me/qr/7T4BO5WPQ5Q3L1";

// // PDF data - these should be in your public/pdfs/ directory
// const pdfs = [
//   {
//     title: "Dispatch Introduction",
//     filename: "Dispatch Introduction.pdf",
//     description: "Learn the fundamentals of dispatch operations",
//   },
//   {
//     title: "Dispatch Notes",
//     filename: "Dispatch Notes.pdf",
//     description: "Important notes for dispatchers",
//   },
//   {
//     title: "Sales Notes",
//     filename: "Sales Notes.pdf",
//     description: "Sales strategies and techniques",
//   },
//   {
//     title: "Trucks Type",
//     filename: "Trucks Type.pdf",
//     description: "Guide to different truck types and their uses",
//   },
// ];

// export default function DocumentPage() {
//   const [selectedPdf, setSelectedPdf] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   const handleViewPdf = (pdf) => {
//     // Directly open PDF in the same tab
//     window.open(`/pdfs/${pdf.filename}`, '_blank');
//   };

//   const handleDownloadPdf = (pdf) => {
//     // Create a temporary anchor element to trigger download
//     const link = document.createElement('a');
//     link.href = `/pdfs/${pdf.filename}`;
//     link.download = pdf.filename;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const showPdfInfo = (pdf) => {
//     setSelectedPdf(pdf);
//     setShowModal(true);
//   };

//   const closeModal = () => {
//     setShowModal(false);
//     setSelectedPdf(null);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
//       {/* Header */}
//       <header className="bg-white shadow-sm">
//         <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
//           <Link href="/" className="flex items-center text-blue-600 hover:text-blue-800">
//             <FaArrowLeft className="mr-2" /> Back to Home
//           </Link>
//           <div className="flex items-center">
//             <div className="bg-green-600 text-white p-2 rounded-lg mr-3">
//               <FaWhatsapp className="text-xl" />
//             </div>
//             <h1 className="text-xl font-bold text-gray-800">Pro Edge Training</h1>
//           </div>
//           <Link href={whatsappLink} target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition">
//             <FaWhatsapp className="mr-2" /> Contact Us
//           </Link>
//         </div>
//       </header>

//       <div className="max-w-6xl mx-auto p-6">
//         <h1 className="text-3xl font-bold text-center mb-2 text-gray-800">Training Documents</h1>
//         <p className="text-center text-gray-600 mb-8">Access our training materials - view online or download</p>
        
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {pdfs.map((pdf, index) => (
//             <div
//               key={index}
//               className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition-all border border-gray-200"
//             >
//               <div className="flex flex-col items-center">
//                 <div 
//                   className="relative w-full h-48 bg-red-50 rounded-lg mb-4 overflow-hidden flex items-center justify-center cursor-pointer"
//                   onClick={() => showPdfInfo(pdf)}
//                 >
//                   <div className="text-center p-4">
//                     <FaFilePdf className="text-red-600 text-5xl mx-auto mb-2" />
//                     <div className="text-red-700 font-medium">PDF Document</div>
//                     <p className="text-gray-600 text-sm mt-2">{pdf.description}</p>
//                   </div>
//                 </div>
//                 <h2 className="text-lg font-semibold text-center mb-4 text-gray-800">{pdf.title}</h2>
                
//                 <div className="flex space-x-3 w-full">
//                   <button 
//                     onClick={() => handleViewPdf(pdf)}
//                     className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-blue-700 transition"
//                   >
//                     <FaEye className="mr-1" /> View
//                   </button>
//                   <button 
//                     onClick={() => handleDownloadPdf(pdf)}
//                     className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg flex items-center justify-center hover:bg-green-700 transition"
//                   >
//                     <FaDownload className="mr-1" /> Download
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Instructions Section */}
//         <div className="bg-blue-50 rounded-xl p-6 mt-12">
//           <h2 className="text-2xl font-bold text-center mb-4 text-blue-800">How to Access PDFs</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div className="bg-white p-4 rounded-lg shadow">
//               <h3 className="text-lg font-semibold mb-2 flex items-center">
//                 <FaEye className="text-blue-600 mr-2" /> View Online
//               </h3>
//               <p className="text-gray-700">Click the "View" button to open the PDF directly in your browser. This allows you to read the document without downloading it.</p>
//             </div>
//             <div className="bg-white p-4 rounded-lg shadow">
//               <h3 className="text-lg font-semibold mb-2 flex items-center">
//                 <FaDownload className="text-green-600 mr-2" /> Download
//               </h3>
//               <p className="text-gray-700">Click the "Download" button to save the PDF to your device. This allows you to access the document offline.</p>
//             </div>
//           </div>
//         </div>

//         {/* Direct Link Section */}
//         <div className="bg-yellow-50 rounded-xl p-6 mt-8">
//           <h2 className="text-xl font-bold text-center mb-4 text-yellow-800">Direct PDF Links</h2>
//           <p className="text-center text-gray-700 mb-4">
//             You can also access the PDFs directly using these links:
//           </p>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {pdfs.map((pdf, index) => (
//               <div key={index} className="bg-white p-3 rounded-lg border border-yellow-300">
//                 <h3 className="font-semibold text-gray-800 mb-2">{pdf.title}</h3>
//                 <div className="flex space-x-2">
//                   <a
//                     href={`/pdfs/${pdf.filename}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex-1 bg-blue-600 text-white py-1 px-2 rounded text-sm text-center hover:bg-blue-700 transition"
//                   >
//                     <FaEye className="inline mr-1" /> View
//                   </a>
//                   <button 
//                     onClick={() => handleDownloadPdf(pdf)}
//                     className="flex-1 bg-green-600 text-white py-1 px-2 rounded text-sm hover:bg-green-700 transition"
//                   >
//                     <FaDownload className="inline mr-1" /> Download
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Additional Info Section */}
//         <div className="bg-white rounded-xl shadow-lg p-8 mt-12">
//           <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Need Help?</h2>
//           <p className="text-center text-gray-600 mb-6">
//             If you have any questions about these documents or our training programs, 
//             feel free to contact us on WhatsApp. We're here to help!
//           </p>
//           <div className="text-center">
//             <Link
//               href={whatsappLink}
//               target="_blank"
//               className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition text-lg font-medium"
//             >
//               <FaWhatsapp className="inline-block mr-2" /> Contact on WhatsApp
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* PDF Info Modal */}
//       {showModal && selectedPdf && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
//           <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden">
//             <div className="flex justify-between items-center p-4 border-b">
//               <h3 className="text-xl font-semibold text-gray-800">{selectedPdf.title}</h3>
//               <button 
//                 onClick={closeModal}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 <FaTimes className="text-xl" />
//               </button>
//             </div>
//             <div className="p-6">
//               <div className="flex items-center justify-center mb-6">
//                 <div className="bg-red-100 p-6 rounded-full">
//                   <FaFilePdf className="text-red-600 text-4xl" />
//                 </div>
//               </div>
              
//               <p className="text-gray-700 mb-6 text-center">{selectedPdf.description}</p>
              
//               <div className="bg-gray-100 p-4 rounded-lg mb-6">
//                 <h4 className="font-semibold mb-2">File Information:</h4>
//                 <p className="text-sm text-gray-600">Filename: {selectedPdf.filename}</p>
//                 <p className="text-sm text-gray-600">Location: /pdfs/{selectedPdf.filename}</p>
//               </div>
              
//               <div className="flex justify-center space-x-4">
//                 <button 
//                   onClick={() => handleViewPdf(selectedPdf)}
//                   className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition"
//                 >
//                   <FaEye className="mr-2" /> View Now
//                 </button>
//                 <button 
//                   onClick={() => handleDownloadPdf(selectedPdf)}
//                   className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-700 transition"
//                 >
//                   <FaDownload className="mr-2" /> Download
//                 </button>
//               </div>

//               <div className="mt-6 text-center">
//                 <a
//                   href={`/pdfs/${selectedPdf.filename}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-600 hover:text-blue-800 inline-flex items-center"
//                 >
//                   Or open in new tab <FaExternalLinkAlt className="ml-1" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Floating WhatsApp Button */}
//       <Link 
//         href={whatsappLink} 
//         target="_blank"
//         className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all hover:scale-110 z-40"
//       >
//         <FaWhatsapp className="text-2xl" />
//       </Link>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white py-8 mt-12">
//         <div className="max-w-6xl mx-auto px-6 text-center">
//           <p>© {new Date().getFullYear()} Pro Edge Training Solutions. All rights reserved.</p>
//           <p className="mt-2 text-gray-400">WhatsApp: {whatsappNumber}</p>
//         </div>
//       </footer>
//     </div>
//   );
// }





// // src/app/documents/page.js
// "use client";

// import { useState } from 'react';
// import axios from 'axios';
// import jsFileDownload from 'js-file-download';

// export default function DocumentsPage() {
//   const [isLoading, setIsLoading] = useState(false);

//   // Sample PDF URL - replace with your actual PDF URL
//   const pdfUrl = '/sample.pdf';

//   const handleViewPdf = () => {
//     setIsLoading(true);
    
//     // Open PDF in a new tab
//     const newWindow = window.open(pdfUrl, '_blank');
    
//     // Check if the window opened successfully
//     if (newWindow) {
//       newWindow.focus();
//       setIsLoading(false);
//     } else {
//       alert('Please allow pop-ups for this website to view the PDF');
//       setIsLoading(false);
//     }
//   };

//   const handleDownloadPdf = async () => {
//     setIsLoading(true);
//     try {
//       const response = await axios.get(pdfUrl, {
//         responseType: 'blob',
//         onDownloadProgress: (progressEvent) => {
//           // You can add a progress bar here if needed
//           const percentCompleted = Math.round(
//             (progressEvent.loaded * 100) / progressEvent.total
//           );
//           console.log(`${percentCompleted}% downloaded`);
//         },
//       });

//       // Extract filename from URL or use a default name
//       const filename = pdfUrl.substring(pdfUrl.lastIndexOf('/') + 1) || 'document.pdf';
      
//       // Download the file
//       jsFileDownload(response.data, filename);
//     } catch (error) {
//       console.error('Download failed:', error);
//       alert('Download failed. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-3xl mx-auto">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">Document Center</h1>
//           <p className="text-lg text-gray-600">View or download your PDF document</p>
//         </div>

//         <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-10 transition-all duration-300 hover:shadow-2xl">
//           <div className="text-center mb-8">
//             <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center bg-blue-100 rounded-full">
//               <svg 
//                 className="w-12 h-12 text-blue-600" 
//                 fill="none" 
//                 stroke="currentColor" 
//                 viewBox="0 0 24 24" 
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path 
//                   strokeLinecap="round" 
//                   strokeLinejoin="round" 
//                   strokeWidth="2" 
//                   d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
//                 ></path>
//               </svg>
//             </div>
//             <h2 className="text-2xl font-semibold text-gray-800 mb-2">Sample Document</h2>
//             <p className="text-gray-600">PDF File • 2.4 MB</p>
//           </div>

//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <button
//               onClick={handleViewPdf}
//               disabled={isLoading}
//               className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               <svg 
//                 className="w-5 h-5 mr-2" 
//                 fill="none" 
//                 stroke="currentColor" 
//                 viewBox="0 0 24 24" 
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path 
//                   strokeLinecap="round" 
//                   strokeLinejoin="round" 
//                   strokeWidth="2" 
//                   d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                 ></path>
//                 <path 
//                   strokeLinecap="round" 
//                   strokeLinejoin="round" 
//                   strokeWidth="2" 
//                   d="M2 15.5v-11a2 2 0 012-2h16a2 2 0 012 2v11a2 2 0 01-2 2h-16a2 2 0 01-2-2z"
//                 ></path>
//               </svg>
//               {isLoading ? 'Opening...' : 'View PDF'}
//             </button>
            
//             <button
//               onClick={handleDownloadPdf}
//               disabled={isLoading}
//               className="px-6 py-3 border border-gray-300 hover:bg-gray-50 text-gray-800 font-medium rounded-lg transition-colors duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               <svg 
//                 className="w-5 h-5 mr-2" 
//                 fill="none" 
//                 stroke="currentColor" 
//                 viewBox="0 0 24 24" 
//                 xmlns="http://www.w3.org/2000/svg"
//               >
//                 <path 
//                   strokeLinecap="round" 
//                   strokeLinejoin="round" 
//                   strokeWidth="2" 
//                   d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
//                 ></path>
//               </svg>
//               {isLoading ? 'Downloading...' : 'Download PDF'}
//             </button>
//           </div>

//           <div className="mt-10 text-center">
//             <p className="text-sm text-gray-500">
//               Having trouble? Ensure your browser allows pop-ups for viewing and has PDF support.
//             </p>
//           </div>
//         </div>

//         <div className="mt-12 bg-white rounded-2xl shadow-xl p-6">
//           <h3 className="text-xl font-semibold text-gray-800 mb-4">Browser Compatibility</h3>
//           <p className="text-gray-600 mb-4">
//             This solution works on all modern browsers and devices:
//           </p>
//           <ul className="grid grid-cols-2 gap-3 text-sm text-gray-600">
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Chrome
//             </li>
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Firefox
//             </li>
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Safari
//             </li>
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Edge
//             </li>
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Mobile Devices
//             </li>
//             <li className="flex items-center">
//               <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
//               </svg>
//               Tablets
//             </li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }




// src/app/documents/page.js
"use client";

import { useState } from 'react';

export default function DocumentsPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [activePdf, setActivePdf] = useState(null);

  // PDF files data
  const pdfFiles = [
    {
      id: 1,
      title: "Dispatch Introduction",
      filename: "Dispatch-Introduction.pdf",
      description: "Learn the basics of our dispatch system",
      size: "2.4 MB"
    },
    {
      id: 2,
      title: "Dispatch Notes",
      filename: "Dispatch-notes.pdf",
      description: "Important notes for dispatch operations",
      size: "1.8 MB"
    },
    {
      id: 3,
      title: "Sales Notes",
      filename: "Sales-notes.pdf",
      description: "Sales processes and guidelines",
      size: "3.1 MB"
    },
    {
      id: 4,
      title: "Truck Types",
      filename: "Trucks-type.pdf",
      description: "Overview of available truck types",
      size: "4.2 MB"
    }
  ];

  const handleViewPdf = async (filename) => {
    setIsLoading(true);
    setActivePdf(filename);
    
    try {
      // Use our API route to get the PDF
      const response = await fetch(`/api/pdf/${filename}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Open PDF in a new tab
      const newWindow = window.open(url, '_blank');
      
      // Check if the window opened successfully
      if (!newWindow) {
        alert('Please allow pop-ups for this website to view the PDF');
      }
    } catch (error) {
      console.error('Error viewing PDF:', error);
      alert('Failed to open PDF. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPdf = async (filename) => {
    setIsLoading(true);
    setActivePdf(filename);
    
    try {
      // Use our API route to get the PDF
      const response = await fetch(`/api/pdf/${filename}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Create a temporary link for downloading
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    } finally {
      setIsLoading(false);
      setActivePdf(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Document Center</h1>
          <p className="text-lg text-gray-600">View or download our PDF documents</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pdfFiles.map((file) => (
            <div key={file.id} className="bg-white rounded-2xl shadow-xl p-6 transition-all duration-300 hover:shadow-2xl">
              <div className="flex items-start mb-4">
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-blue-100 rounded-lg mr-4">
                  <svg 
                    className="w-6 h-6 text-blue-600" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth="2" 
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">{file.title}</h2>
                  <p className="text-gray-600 text-sm">{file.description}</p>
                  <p className="text-gray-500 text-xs mt-1">{file.size}</p>
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => handleViewPdf(file.filename)}
                  disabled={isLoading && activePdf === file.filename}
                  className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading && activePdf === file.filename ? (
                    <span>Opening...</span>
                  ) : (
                    <>
                      <svg 
                        className="w-4 h-4 mr-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth="2" 
                          d="M15 12a3 3 0 11-极 0 3 3 0 016 0z"
                        ></path>
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth="2" 
                          d="M2 15.5v-11a2 2 0 012-2h16a2 2 0 012 2v11a2 2 0 01-2 2h-16a2 2 0 01-2-2z"
                        ></path>
                      </svg>
                      View
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => handleDownloadPdf(file.filename)}
                  disabled={isLoading && activePdf === file.filename}
                  className="flex-1 px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-800 text-sm font-medium rounded-lg transition-colors duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading && activePdf === file.filename ? (
                    <span>Downloading...</span>
                  ) : (
                    <>
                      <svg 
                        className="w-4 h-4 mr-2" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24" 
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth="2" 
                          d="M4 16v1a3 3 极 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        ></path>
                      </svg>
                      Download
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="mt-12 bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Browser Compatibility</h3>
          <p className="text-gray-600 mb-4">
            This solution works on all modern browsers and devices:
          </p>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-gray-600">
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Chrome
            </li>
            <li className="flex items-center">
              <svg className极="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13极4 4L19 7"></path>
              </svg>
              Firefox
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Safari
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Edge
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Mobile Devices
            </li>
            <li className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="current极" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
              Tablets
            </li>
          </ul>
        </div> */}
      </div>
    </div>
  );
}