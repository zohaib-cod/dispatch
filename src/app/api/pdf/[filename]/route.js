// // // // src/app/api/pdf/[filename]/route.js
// // // import { NextResponse } from 'next/server';
// // // import fs from 'fs';
// // // import path from 'path';

// // // export async function GET(request, { params }) {
// // //   try {
// // //     const { filename } = params;
    
// // //     // Security check: prevent directory traversal attacks
// // //     if (filename.includes('..') || filename.includes('/')) {
// // //       return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
// // //     }
    
// // //     // Define the path to your PDF files
// // //     const filePath = path.join(process.cwd(), 'public', 'documents', filename);
    
// // //     // Check if file exists
// // //     if (!fs.existsSync(filePath)) {
// // //       return NextResponse.json({ error: 'File not found' }, { status: 404 });
// // //     }
    
// // //     // Read the file
// // //     const fileBuffer = fs.readFileSync(filePath);
    
// // //     // Create response with PDF headers
// // //     const response = new NextResponse(fileBuffer);
// // //     response.headers.set('Content-Type', 'application/pdf');
// // //     response.headers.set('Content-Disposition', `inline; filename="${filename}"`);
    
// // //     return response;
// // //   } catch (error) {
// // //     console.error('Error serving PDF:', error);
// // //     return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
// // //   }
// // // }


// // // src/app/api/pdf/[filename]/route.js
// // import fs from "fs";
// // import path from "path";
// // import { NextResponse } from "next/server";

// // export async function GET(request, context) {
// //   try {
// //     // ✅ Get params asynchronously (Next.js 15+)
// //     const { filename } = await context.params;

// //     // ✅ Security check
// //     if (filename.includes("..") || filename.includes("/")) {
// //       return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
// //     }

// //     // ✅ File ka path (public folder ke andar)
// //     const filePath = path.join(process.cwd(), "public", "documents", filename);

// //     if (!fs.existsSync(filePath)) {
// //       return NextResponse.json({ error: "File not found" }, { status: 404 });
// //     }

// //     const fileBuffer = fs.readFileSync(filePath);

// //     return new NextResponse(fileBuffer, {
// //       headers: {
// //         "Content-Type": "application/pdf",
// //         "Content-Disposition": `inline; filename="${filename}"`,
// //       },
// //     });
// //   } catch (error) {
// //     console.error("Error serving PDF:", error);
// //     return NextResponse.json(
// //       { error: "Internal Server Error" },
// //       { status: 500 }
// //     );
// //   }
// // }





// // src/app/api/pdf/[filename]/route.js
// import { NextResponse } from 'next/server';
// import fs from 'fs';
// import path from 'path';

// export async function GET(request, { params }) {
//   try {
//     const { filename } = params;

//     // Security check
//     if (filename.includes('..') || filename.includes('/')) {
//       return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
//     }

//     // File ka exact path
//     const filePath = path.join(process.cwd(), 'public', 'documents', filename);

//     if (!fs.existsSync(filePath)) {
//       return NextResponse.json({ error: 'File not found' }, { status: 404 });
//     }

//     const fileBuffer = fs.readFileSync(filePath);

//     // Correct headers for viewing in browser
//     return new NextResponse(fileBuffer, {
//       headers: {
//         'Content-Type': 'application/pdf',
//         'Content-Disposition': `inline; filename="${filename}"`,
//         'Cache-Control': 'no-cache',
//       },
//     });
//   } catch (error) {
//     console.error('Error serving PDF:', error);
//     return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
//   }
// }






// src/app/api/pdf/[filename]/route.js
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { filename } = params;

    // Security check
    if (!filename || filename.includes("..") || filename.includes("/")) {
      return NextResponse.json({ error: "Invalid filename" }, { status: 400 });
    }

    // Path to the PDF
    const filePath = path.join(process.cwd(), "public", "documents", filename);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);

    return new NextResponse(fileBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "inline", // Force view in browser
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        "Pragma": "no-cache",
        "Expires": "0",
      },
    });
  } catch (error) {
    console.error("Error serving PDF:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
