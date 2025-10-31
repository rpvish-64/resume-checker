

// "use client";
// import React, { useRef, useEffect, useState } from "react";
// import { MdOutlineNavigateNext } from "react-icons/md";
// import { GrFormPrevious } from "react-icons/gr";

// const PAGE_HEIGHT = 1122; // A4 height in pixels
// const PAGE_MARGIN = 50;

// export default function PageBreakHandler({ children, template = 'professional' }) {
//   const contentRef = useRef(null);
//   const [pages, setPages] = useState([]);
//   const [currentPage, setCurrentPage] = useState(0);
//   const [isCalculated, setIsCalculated] = useState(false);

//   useEffect(() => {
//     if (!contentRef.current) return;

//     const calculatePages = () => {
//       const content = contentRef.current;
      
//       console.log(`📄 Calculating pages for template: ${template}`);
      
//       let pageContainers;
      
//       if (template === 'executive') {
//         // For executive template, break at natural layout points
//         pageContainers = content.querySelectorAll('.executive-page-container');
//       } else if (template === 'modern') {
//         // For modern template, use page sections
//         pageContainers = content.querySelectorAll(".page-section");
//       } else {
//         // Default for other templates
//         pageContainers = content.querySelectorAll(".page-section");
//       }

//       console.log("🔍 Found containers for measurement:", pageContainers.length);

//       if (pageContainers.length === 0) {
//         console.log("No containers found, using fallback");
//         // Create a single page with all content
//         setPages([Array.from({ length: React.Children.count(children) }, (_, i) => i)]);
//         setIsCalculated(true);
//         return;
//       }

//       const newPages = [];
//       let currentPageContainers = [];
//       let currentHeight = 0;

//       // Reset all containers for measurement
//       pageContainers.forEach(container => {
//         container.style.display = 'block';
//         container.style.visibility = 'visible';
//         container.style.position = 'relative';
//         container.style.opacity = '1';
//       });

//       // Force reflow
//       content.offsetHeight;

//       // Special handling for executive template (two-column layout)
//       if (template === 'executive') {
//         calculateExecutivePages(pageContainers, newPages);
//       } else {
//         // Standard calculation for other templates
//         calculateStandardPages(pageContainers, newPages);
//       }

//       console.log("✅ Final pages structure:", newPages);
//       setPages(newPages);
//       setIsCalculated(true);
      
//       // Show first page initially
//       showCurrentPage(newPages, 0);
//     };

//     const calculateStandardPages = (containers, pagesArray) => {
//       let currentPageContainers = [];
//       let currentHeight = 0;

//       Array.from(containers).forEach((container, index) => {
//         const containerHeight = container.offsetHeight;
//         console.log(`Container ${index} height: ${containerHeight}px`);
        
//         // If this is the first container or adding would exceed page height
//         if (currentHeight + containerHeight > PAGE_HEIGHT - PAGE_MARGIN && currentHeight > 0) {
//           console.log(`📄 Creating new page at container ${index}, current height: ${currentHeight}`);
//           pagesArray.push([...currentPageContainers]);
//           currentPageContainers = [index];
//           currentHeight = containerHeight;
//         } else {
//           currentPageContainers.push(index);
//           currentHeight += containerHeight;
//         }
//       });

//       // Add the last page
//       if (currentPageContainers.length > 0) {
//         pagesArray.push(currentPageContainers);
//       }
//     };

//     const calculateExecutivePages = (containers, pagesArray) => {
//       // For executive template, we need to handle the two-column layout
//       // We'll break pages when the content exceeds the page height
//       const mainContent = contentRef.current.querySelector('.executive-main-content');
//       const sidebar = contentRef.current.querySelector('.executive-sidebar');
      
//       if (!mainContent) {
//         calculateStandardPages(containers, pagesArray);
//         return;
//       }

//       const mainSections = mainContent.querySelectorAll('.page-section');
//       const sidebarSections = sidebar ? sidebar.querySelectorAll('.page-section') : [];

//       console.log(`Executive Layout - Main: ${mainSections.length}, Sidebar: ${sidebarSections.length}`);

//       let currentPageSections = [];
//       let currentHeight = 0;
//       let pageNumber = 0;

//       // Process main content sections
//       Array.from(mainSections).forEach((section, index) => {
//         const sectionHeight = section.offsetHeight;
//         console.log(`Main section ${index} height: ${sectionHeight}px`);

//         if (currentHeight + sectionHeight > PAGE_HEIGHT - PAGE_MARGIN && currentHeight > 0) {
//           // Create new page
//           pagesArray.push([...currentPageSections]);
//           currentPageSections = [`main-${index}`];
//           currentHeight = sectionHeight;
//           pageNumber++;
//         } else {
//           currentPageSections.push(`main-${index}`);
//           currentHeight += sectionHeight;
//         }
//       });

//       // Add sidebar sections to appropriate pages
//       if (sidebarSections.length > 0) {
//         let sidebarHeight = 0;
//         Array.from(sidebarSections).forEach((section, index) => {
//           const sectionHeight = section.offsetHeight;
//           sidebarHeight += sectionHeight;
//         });

//         // If sidebar fits on first page, add it there
//         if (pagesArray.length === 0 && currentHeight + sidebarHeight <= PAGE_HEIGHT - PAGE_MARGIN) {
//           sidebarSections.forEach((_, index) => {
//             currentPageSections.push(`sidebar-${index}`);
//           });
//         } else if (pagesArray.length > 0) {
//           // Add sidebar to first page if it fits, otherwise create new pages
//           const firstPageHeight = calculatePageHeight(pagesArray[0], mainSections, sidebarSections);
//           if (firstPageHeight + sidebarHeight <= PAGE_HEIGHT - PAGE_MARGIN) {
//             sidebarSections.forEach((_, index) => {
//               pagesArray[0].push(`sidebar-${index}`);
//             });
//           } else {
//             // Create new page for sidebar
//             const sidebarPage = sidebarSections.map((_, index) => `sidebar-${index}`);
//             pagesArray.push(sidebarPage);
//           }
//         }
//       }

//       // Add the last page of main content
//       if (currentPageSections.length > 0) {
//         pagesArray.push(currentPageSections);
//       }

//       // If no pages were created (very short content), create one page
//       if (pagesArray.length === 0 && (mainSections.length > 0 || sidebarSections.length > 0)) {
//         const allSections = [
//           ...Array.from(mainSections).map((_, i) => `main-${i}`),
//           ...Array.from(sidebarSections).map((_, i) => `sidebar-${i}`)
//         ];
//         pagesArray.push(allSections);
//       }
//     };

//     const calculatePageHeight = (pageSections, mainSections, sidebarSections) => {
//       let height = 0;
//       pageSections.forEach(sectionId => {
//         if (sectionId.startsWith('main-')) {
//           const index = parseInt(sectionId.replace('main-', ''));
//           if (mainSections[index]) {
//             height += mainSections[index].offsetHeight;
//           }
//         } else if (sectionId.startsWith('sidebar-')) {
//           const index = parseInt(sectionId.replace('sidebar-', ''));
//           if (sidebarSections[index]) {
//             height += sidebarSections[index].offsetHeight;
//           }
//         }
//       });
//       return height;
//     };

//     // Delay to ensure DOM is fully rendered
//     const timer = setTimeout(calculatePages, 1000);
//     return () => clearTimeout(timer);
//   }, [children, template]);

//   const showCurrentPage = (pagesArray, pageIndex) => {
//     if (!contentRef.current || !pagesArray[pageIndex]) return;
    
//     const content = contentRef.current;
    
//     // Hide all page sections first
//     const allSections = content.querySelectorAll('.page-section');
//     allSections.forEach(section => {
//       section.style.display = 'none';
//     });

//     // Hide executive layout containers if they exist
//     const mainContent = content.querySelector('.executive-main-content');
//     const sidebar = content.querySelector('.executive-sidebar');
//     if (mainContent) mainContent.style.display = 'none';
//     if (sidebar) sidebar.style.display = 'none';

//     // Show sections for current page
//     if (template === 'executive') {
//       showExecutivePage(pagesArray[pageIndex], content);
//     } else {
//       showStandardPage(pagesArray[pageIndex], content);
//     }
//   };

//   const showStandardPage = (pageSections, content) => {
//     const sections = content.querySelectorAll('.page-section');
//     pageSections.forEach(sectionIndex => {
//       if (sections[sectionIndex]) {
//         sections[sectionIndex].style.display = 'block';
//       }
//     });
//   };

//   const showExecutivePage = (pageSections, content) => {
//     const mainContent = content.querySelector('.executive-main-content');
//     const sidebar = content.querySelector('.executive-sidebar');
//     const mainSections = mainContent ? mainContent.querySelectorAll('.page-section') : [];
//     const sidebarSections = sidebar ? sidebar.querySelectorAll('.page-section') : [];

//     // Show main content and sidebar containers
//     if (mainContent) mainContent.style.display = 'block';
//     if (sidebar) sidebar.style.display = 'block';

//     // Hide all sections first
//     mainSections.forEach(section => section.style.display = 'none');
//     sidebarSections.forEach(section => section.style.display = 'none');

//     // Show only the sections for this page
//     pageSections.forEach(sectionId => {
//       if (sectionId.startsWith('main-')) {
//         const index = parseInt(sectionId.replace('main-', ''));
//         if (mainSections[index]) {
//           mainSections[index].style.display = 'block';
//         }
//       } else if (sectionId.startsWith('sidebar-')) {
//         const index = parseInt(sectionId.replace('sidebar-', ''));
//         if (sidebarSections[index]) {
//           sidebarSections[index].style.display = 'block';
//         }
//       }
//     });

//     // If no sidebar sections on this page, hide sidebar container
//     const hasSidebarOnPage = pageSections.some(sectionId => sectionId.startsWith('sidebar-'));
//     if (sidebar && !hasSidebarOnPage) {
//       sidebar.style.display = 'none';
//     }

//     // If no main sections on this page, hide main container
//     const hasMainOnPage = pageSections.some(sectionId => sectionId.startsWith('main-'));
//     if (mainContent && !hasMainOnPage) {
//       mainContent.style.display = 'none';
//     }
//   };

//   useEffect(() => {
//     if (pages.length > 0 && isCalculated) {
//       showCurrentPage(pages, currentPage);
//     }
//   }, [currentPage, pages, isCalculated]);

//   const handleNextPage = () => {
//     if (currentPage < pages.length - 1) {
//       setCurrentPage(prev => prev + 1);
//     }
//   };

//   const handlePrevPage = () => {
//     if (currentPage > 0) {
//       setCurrentPage(prev => prev - 1);
//     }
//   };

//   const childrenArray = React.Children.toArray(children);

//   return (
//     <div className="pagination-container bg-white">
//       {/* Pagination Controls */}
//       {pages.length > 1 && (
//         <div className="flex justify-center mb-4">
//           <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-lg border border-gray-200">
//             <button
//               onClick={handlePrevPage}
//               disabled={currentPage === 0}
//               className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               <GrFormPrevious className="text-xl" />
//             </button>
            
//             <span className="font-semibold text-gray-700 text-lg min-w-[100px] text-center">
//               {currentPage + 1} / {pages.length}
//             </span>
            
//             <button
//               onClick={handleNextPage}
//               disabled={currentPage === pages.length - 1}
//               className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               <MdOutlineNavigateNext className="text-xl" />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Screen View */}
//       <div className="screen-view">
//         <div
//           ref={contentRef}
//           className="resume-container bg-white"
//           style={{
//             width: "100%",
//             minHeight: "100%",
//             margin: "0",
//             padding: "0",
//           }}
//         >
//           {children}
//         </div>
//       </div>

//       {/* Print View */}
//       <div className="print-view hidden">
//         {pages.map((pageSections, pageIndex) => (
//           <div 
//             key={`print-page-${pageIndex}`}
//             className="print-page"
//             style={{
//               width: "100%",
//               height: "100%",
//               pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto',
//               pageBreakInside: 'avoid',
//             }}
//           >
//             {template === 'executive' ? (
//               <div className="flex flex-col lg:flex-row w-full min-h-screen">
//                 {/* Executive template layout for print */}
//                 <div className="lg:w-1/3 bg-gray-800 text-white p-4">
//                   {/* Sidebar content for this page */}
//                   {pageSections
//                     .filter(sectionId => sectionId.startsWith('sidebar-'))
//                     .map(sectionId => {
//                       const index = parseInt(sectionId.replace('sidebar-', ''));
//                       const sidebar = contentRef.current?.querySelector('.executive-sidebar');
//                       const sidebarSections = sidebar ? sidebar.querySelectorAll('.page-section') : [];
//                       return sidebarSections[index] ? (
//                         <div key={sectionId} dangerouslySetInnerHTML={{ __html: sidebarSections[index].innerHTML }} />
//                       ) : null;
//                     })
//                   }
//                 </div>
//                 <div className="lg:w-2/3 p-8 bg-white">
//                   {/* Main content for this page */}
//                   {pageSections
//                     .filter(sectionId => sectionId.startsWith('main-'))
//                     .map(sectionId => {
//                       const index = parseInt(sectionId.replace('main-', ''));
//                       const mainContent = contentRef.current?.querySelector('.executive-main-content');
//                       const mainSections = mainContent ? mainContent.querySelectorAll('.page-section') : [];
//                       return mainSections[index] ? (
//                         <div key={sectionId} dangerouslySetInnerHTML={{ __html: mainSections[index].innerHTML }} />
//                       ) : null;
//                     })
//                   }
//                 </div>
//               </div>
//             ) : (
//               // Standard template layout for print
//               pageSections.map(sectionIndex => (
//                 <div key={`print-section-${sectionIndex}`} className="page-break-avoid">
//                   {childrenArray[sectionIndex]}
//                 </div>
//               ))
//             )}
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         @media print {
//           .pagination-container,
//           .screen-view {
//             display: none !important;
//           }
//           .print-view {
//             display: block !important;
//           }
//           .print-page {
//             box-shadow: none !important;
//             margin: 0 !important;
//             padding: 0 !important;
//             break-inside: avoid;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }










// "use client";
// import React, { useRef, useEffect, useState } from "react";
// import { MdOutlineNavigateNext } from "react-icons/md";
// import { GrFormPrevious } from "react-icons/gr";

// const PAGE_HEIGHT = 1122; // A4 height in pixels
// const PAGE_MARGIN = 40;

// export default function PageBreakHandler({ children, template = 'professional' }) {
//   const contentRef = useRef(null);
//   const [pages, setPages] = useState([]);
//   const [currentPage, setCurrentPage] = useState(0);
//   const [isCalculated, setIsCalculated] = useState(false);

//   useEffect(() => {
//     if (!contentRef.current) return;

//     const calculatePages = () => {
//       const content = contentRef.current;
//       const sections = content.querySelectorAll(".page-section");
      
//       console.log("🔍 Found sections for measurement:", sections.length);

//       if (sections.length === 0) {
//         setPages([[0]]);
//         setIsCalculated(true);
//         return;
//       }

//       // Reset all sections for measurement
//       sections.forEach(section => {
//         section.style.display = 'block';
//         section.style.visibility = 'visible';
//         section.style.position = 'relative';
//         section.style.opacity = '1';
//       });

//       // Force reflow
//       content.offsetHeight;

//       const newPages = calculateUniversalPages(content, sections);
      
//       console.log(`📑 Total pages calculated: ${newPages.length}`);
//       setPages(newPages);
//       setIsCalculated(true);
//       showCurrentPage(newPages, 0);
//     };

//     const calculateUniversalPages = (content, allSections) => {
//       const pages = [];
//       let currentPage = [];
//       let currentPageHeight = 0;

//       // Get all sections in their natural DOM order
//       const allSectionElements = Array.from(allSections);
      
//       // Check layout type
//       const hasTwoColumns = content.querySelector('.two-column-layout');
//       const leftColumn = content.querySelector('.left-column');
//       const rightColumn = content.querySelector('.right-column');

//       if (hasTwoColumns && leftColumn && rightColumn) {
//         console.log("📐 Two-column layout with header outside detected");
//         return calculateMixedLayoutPages(content, allSectionElements);
//       } else if (hasTwoColumns) {
//         console.log("📐 Pure two-column layout detected");
//         return calculateTwoColumnPages(content, allSectionElements);
//       } else {
//         console.log("📐 Single-column layout detected");
//         return calculateSingleColumnPages(allSectionElements);
//       }
//     };

//     const calculateMixedLayoutPages = (content, allSections) => {
//       const pages = [];
//       let currentPage = [];
//       let currentPageHeight = 0;

//       // Separate sections by their position
//       const headerSections = [];
//       const leftColumnSections = [];
//       const rightColumnSections = [];

//       const leftColumn = content.querySelector('.left-column');
//       const rightColumn = content.querySelector('.right-column');

//       allSections.forEach(section => {
//         if (leftColumn && leftColumn.contains(section)) {
//           leftColumnSections.push(section);
//         } else if (rightColumn && rightColumn.contains(section)) {
//           rightColumnSections.push(section);
//         } else {
//           headerSections.push(section);
//         }
//       });

//       console.log(`📊 Layout breakdown - Headers: ${headerSections.length}, Left: ${leftColumnSections.length}, Right: ${rightColumnSections.length}`);

//       // Process all sections in logical order
//       const allProcessedSections = [
//         ...headerSections,
//         ...processMixedColumns(leftColumnSections, rightColumnSections)
//       ];

//       // Now create pages from the processed sections
//       allProcessedSections.forEach(section => {
//         const sectionHeight = section.offsetHeight;
//         const originalIndex = allSections.indexOf(section);

//         if (currentPageHeight + sectionHeight > PAGE_HEIGHT && currentPage.length > 0) {
//           pages.push([...currentPage]);
//           currentPage = [originalIndex];
//           currentPageHeight = sectionHeight;
//         } else {
//           currentPage.push(originalIndex);
//           currentPageHeight += sectionHeight;
//         }
//       });

//       if (currentPage.length > 0) {
//         pages.push(currentPage);
//       }

//       return pages;
//     };

//     const processMixedColumns = (leftSections, rightSections) => {
//       const processed = [];
//       let leftIndex = 0;
//       let rightIndex = 0;

//       // Alternate between left and right sections for balanced layout
//       while (leftIndex < leftSections.length || rightIndex < rightSections.length) {
//         // Prefer left sections first
//         if (leftIndex < leftSections.length) {
//           processed.push(leftSections[leftIndex]);
//           leftIndex++;
//         }
        
//         // Then add right section if available
//         if (rightIndex < rightSections.length) {
//           processed.push(rightSections[rightIndex]);
//           rightIndex++;
//         }
//       }

//       return processed;
//     };

//     const calculateTwoColumnPages = (content, allSections) => {
//       const pages = [];
//       const leftColumn = content.querySelector('.left-column');
//       const rightColumn = content.querySelector('.right-column');

//       const leftSections = leftColumn ? Array.from(leftColumn.querySelectorAll('.page-section')) : [];
//       const rightSections = rightColumn ? Array.from(rightColumn.querySelectorAll('.page-section')) : [];

//       let currentPage = [];
//       let currentPageHeight = 0;
//       let leftIndex = 0;
//       let rightIndex = 0;

//       while (leftIndex < leftSections.length || rightIndex < rightSections.length) {
//         let sectionAdded = false;

//         // Try left section first
//         if (leftIndex < leftSections.length) {
//           const section = leftSections[leftIndex];
//           const height = section.offsetHeight;
//           const originalIndex = allSections.indexOf(section);

//           if (currentPageHeight + height <= PAGE_HEIGHT || currentPage.length === 0) {
//             currentPage.push(originalIndex);
//             currentPageHeight += height;
//             leftIndex++;
//             sectionAdded = true;
//           }
//         }

//         // Try right section if left couldn't be added
//         if (!sectionAdded && rightIndex < rightSections.length) {
//           const section = rightSections[rightIndex];
//           const height = section.offsetHeight;
//           const originalIndex = allSections.indexOf(section);

//           if (currentPageHeight + height <= PAGE_HEIGHT || currentPage.length === 0) {
//             currentPage.push(originalIndex);
//             currentPageHeight += height;
//             rightIndex++;
//             sectionAdded = true;
//           }
//         }

//         // Create new page if needed
//         if (!sectionAdded || currentPageHeight >= PAGE_HEIGHT) {
//           if (currentPage.length > 0) {
//             pages.push([...currentPage]);
//             currentPage = [];
//             currentPageHeight = 0;
//           }
//         }
//       }

//       if (currentPage.length > 0) {
//         pages.push(currentPage);
//       }

//       return pages;
//     };

//     const calculateSingleColumnPages = (allSections) => {
//       const pages = [];
//       let currentPage = [];
//       let currentPageHeight = 0;

//       allSections.forEach((section, index) => {
//         const sectionHeight = section.offsetHeight;
        
//         if (currentPageHeight + sectionHeight > PAGE_HEIGHT && currentPage.length > 0) {
//           pages.push([...currentPage]);
//           currentPage = [index];
//           currentPageHeight = sectionHeight;
//         } else {
//           currentPage.push(index);
//           currentPageHeight += sectionHeight;
//         }
//       });

//       if (currentPage.length > 0) {
//         pages.push(currentPage);
//       }

//       return pages;
//     };

//     const timer = setTimeout(() => {
//       requestAnimationFrame(calculatePages);
//     }, 100);
    
//     return () => clearTimeout(timer);
//   }, [children, template]);

//   const showCurrentPage = (pagesArray, pageIndex) => {
//     if (!contentRef.current || !pagesArray[pageIndex]) return;
    
//     const content = contentRef.current;
//     const sections = content.querySelectorAll(".page-section");
    
//     // Hide all sections
//     sections.forEach(section => {
//       section.style.display = 'none';
//       section.style.visibility = 'hidden';
//     });
    
//     // Show only current page sections
//     pagesArray[pageIndex].forEach(sectionIndex => {
//       if (sections[sectionIndex]) {
//         sections[sectionIndex].style.display = 'block';
//         sections[sectionIndex].style.visibility = 'visible';
//       }
//     });
//   };

//   useEffect(() => {
//     if (pages.length > 0 && isCalculated) {
//       showCurrentPage(pages, currentPage);
//     }
//   }, [currentPage, pages, isCalculated]);

//   const handleNextPage = () => {
//     if (currentPage < pages.length - 1) {
//       setCurrentPage(prev => prev + 1);
//     }
//   };

//   const handlePrevPage = () => {
//     if (currentPage > 0) {
//       setCurrentPage(prev => prev - 1);
//     }
//   };

//   const childrenArray = React.Children.toArray(children);

//   return (
//     <div className="pagination-container">
//       {/* Pagination Controls */}
//       {pages.length > 1 && (
//         <div className="flex justify-center mb-4 relative">
//           <div className="flex absolute bottom-20 items-center gap-4 p-4 rounded-lg border border-gray-200">
//             <button
//               onClick={handlePrevPage}
//               disabled={currentPage === 0}
//               className="p-2 border border-gray-300 text-gray-600 rounded-lg transition-colors hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               <GrFormPrevious className="text-lg" />
//             </button>
            
//             <span className="font-semibold text-gray-700 text-sm min-w-[100px] text-center">
//               Page {currentPage + 1} of {pages.length}
//             </span>
            
//             <button
//               onClick={handleNextPage}
//               disabled={currentPage === pages.length - 1}
//               className="p-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//             >
//               <MdOutlineNavigateNext className="text-lg" />
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Screen View */}
//       <div className="screen-view">
//         <div
//           ref={contentRef}
//           className="resume-container bg-white mx-auto"
//           style={{
//             width: "100%",
//             minHeight: "297mm",
//             margin: "0 auto",
//             // padding: "15mm",
//             boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//             position: "relative"
//           }}
//         >
//           {children}
//         </div>
//       </div>

//       {/* Print View */}
//       <div className="print-view hidden">
//         {pages.map((pageSections, pageIndex) => (
//           <div 
//             key={`print-page-${pageIndex}`}
//             className="resume-page bg-white"
//             style={{
//               width: "100%",
//               minHeight: "297mm",
//               height: "297mm",
//               margin: "0 auto",
//               // padding: "15mm",
//               pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto',
//               pageBreakInside: 'avoid'
//             }}
//           >
//             {pageSections.map(sectionIndex => (
//               <div 
//                 key={`print-section-${sectionIndex}`}
//                 className="print-section"
//                 style={{ pageBreakInside: 'avoid' }}
//               >
//                 {childrenArray[sectionIndex]}
//               </div>
//             ))}
            
//             {/* Page number */}
//             <div className="page-number absolute bottom-5 right-5 text-xs text-gray-500 print:block hidden">
//               Page {pageIndex + 1} of {pages.length}
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         @media print {
//           .pagination-container,
//           .screen-view {
//             display: none !important;
//           }
//           .print-view {
//             display: block !important;
//           }
//           .resume-page {
//             box-shadow: none !important;
//             margin: 0 !important;
//             padding: 15mm !important;
//             border: none !important;
//           }
//         }
        
//         @media screen and (max-width: 768px) {
//           .resume-container {
//             width: 100% !important;
//             min-height: auto !important;
//             padding: 20px !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }






"use client";
import React, { useRef, useEffect, useState } from "react";
import { MdOutlineNavigateNext } from "react-icons/md";
import { GrFormPrevious } from "react-icons/gr";

const PAGE_HEIGHT = 1122; // A4 height in pixels (297mm)
const PAGE_MARGIN = 40;

export default function PageBreakHandler({ children, template = 'professional' }) {
  const contentRef = useRef(null);
  const [pages, setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;

    const calculatePages = () => {
      const content = contentRef.current;
      const sections = content.querySelectorAll(".page-section");
      
      console.log("🔍 Found sections for measurement:", sections.length);

      if (sections.length === 0) {
        setPages([[0]]);
        setIsCalculated(true);
        return;
      }

      // Reset all sections for measurement
      sections.forEach(section => {
        section.style.display = 'block';
        section.style.visibility = 'visible';
        section.style.position = 'relative';
        section.style.opacity = '1';
        section.style.height = 'auto';
      });

      // Force reflow
      content.offsetHeight;

      const newPages = calculateUniversalPages(content, sections);
      
      console.log(`📑 Total pages calculated: ${newPages.length}`, newPages);
      setPages(newPages);
      setIsCalculated(true);
      
      // Show first page
      if (newPages.length > 0) {
        showCurrentPage(newPages, 0);
      }
    };

    const calculateUniversalPages = (content, allSections) => {
      const hasTwoColumns = content.querySelector('.two-column-layout');
      const leftColumn = content.querySelector('.left-column');
      const rightColumn = content.querySelector('.right-column');

      if (hasTwoColumns && leftColumn && rightColumn) {
        console.log("📐 Two-column layout detected - Independent column flow");
        return calculateTwoColumnIndependentPages(content, Array.from(allSections));
      } else {
        console.log("📐 Single-column layout detected");
        return calculateSingleColumnPages(Array.from(allSections));
      }
    };

    const calculateTwoColumnIndependentPages = (content, allSections) => {
      const leftColumn = content.querySelector('.left-column');
      const rightColumn = content.querySelector('.right-column');
      
      const leftSections = leftColumn ? Array.from(leftColumn.querySelectorAll('.page-section')) : [];
      const rightSections = rightColumn ? Array.from(rightColumn.querySelectorAll('.page-section')) : [];
      
      // Get sections outside columns
      const outsideSections = Array.from(allSections).filter(section => 
        !leftColumn?.contains(section) && !rightColumn?.contains(section)
      );

      console.log(`📊 Section Distribution - Outside: ${outsideSections.length}, Left: ${leftSections.length}, Right: ${rightSections.length}`);

      // Calculate independent pages for each column
      const leftPages = calculateColumnIndependentPages(leftSections, allSections, 'LEFT');
      const rightPages = calculateColumnIndependentPages(rightSections, allSections, 'RIGHT');
      const outsidePages = calculateSingleColumnPages(outsideSections);

      console.log('📄 Page counts:', {
        outside: outsidePages.length,
        left: leftPages.length,
        right: rightPages.length
      });

      // Combine pages intelligently
      return combineColumnPages(outsidePages, leftPages, rightPages);
    };

    const calculateColumnIndependentPages = (columnSections, allSections, columnName) => {
      if (columnSections.length === 0) return [];

      const pages = [];
      let currentPageSections = [];
      let currentHeight = 0;

      columnSections.forEach((section, index) => {
        const sectionHeight = section.offsetHeight;
        const originalIndex = allSections.indexOf(section);

        console.log(`${columnName} Section ${index}: ${sectionHeight}px`);

        // If section doesn't fit in current page, start new page
        if (currentHeight + sectionHeight > PAGE_HEIGHT && currentPageSections.length > 0) {
          pages.push([...currentPageSections]);
          currentPageSections = [originalIndex];
          currentHeight = sectionHeight;
        } else {
          currentPageSections.push(originalIndex);
          currentHeight += sectionHeight;
        }
      });

      // Add the last page
      if (currentPageSections.length > 0) {
        pages.push(currentPageSections);
      }

      console.log(`${columnName} Pages:`, pages);
      return pages;
    };

    const combineColumnPages = (outsidePages, leftPages, rightPages) => {
      const allPages = [];
      const maxPages = Math.max(outsidePages.length, leftPages.length, rightPages.length);

      for (let i = 0; i < maxPages; i++) {
        const pageSections = [];

        // Add outside sections for this page (like headers)
        if (outsidePages[i]) {
          pageSections.push(...outsidePages[i]);
        }

        // Add left column sections for this page
        if (leftPages[i]) {
          pageSections.push(...leftPages[i]);
        }

        // Add right column sections for this page
        if (rightPages[i]) {
          pageSections.push(...rightPages[i]);
        }

        if (pageSections.length > 0) {
          allPages.push(pageSections);
        }
      }

      console.log('🎯 Final Combined Pages:', allPages);
      return allPages;
    };

    const calculateSingleColumnPages = (sections) => {
      if (sections.length === 0) return [];

      const pages = [];
      let currentPageSections = [];
      let currentHeight = 0;

      sections.forEach((section, index) => {
        const sectionHeight = section.offsetHeight;

        if (currentHeight + sectionHeight > PAGE_HEIGHT && currentPageSections.length > 0) {
          pages.push([...currentPageSections]);
          currentPageSections = [index];
          currentHeight = sectionHeight;
        } else {
          currentPageSections.push(index);
          currentHeight += sectionHeight;
        }
      });

      if (currentPageSections.length > 0) {
        pages.push(currentPageSections);
      }

      return pages;
    };

    // Use setTimeout to ensure DOM is ready
    const timer = setTimeout(() => {
      calculatePages();
    }, 300);
    
    return () => clearTimeout(timer);
  }, [children, template]);

  const showCurrentPage = (pagesArray, pageIndex) => {
    if (!contentRef.current || !pagesArray[pageIndex]) {
      console.log('❌ Cannot show page:', pageIndex);
      return;
    }
    
    const content = contentRef.current;
    const sections = content.querySelectorAll(".page-section");
    
    console.log(`🔄 Showing page ${pageIndex + 1} with ${pagesArray[pageIndex].length} sections`);
    
    // Hide all sections first
    sections.forEach((section, index) => {
      section.style.display = 'none';
      section.style.visibility = 'hidden';
    });
    
    // Show only current page sections
    pagesArray[pageIndex].forEach(sectionIndex => {
      if (sections[sectionIndex]) {
        sections[sectionIndex].style.display = 'block';
        sections[sectionIndex].style.visibility = 'visible';
        console.log(`✅ Showing section ${sectionIndex}`);
      }
    });
  };

  useEffect(() => {
    if (pages.length > 0 && isCalculated) {
      console.log(`🎯 Setting current page to: ${currentPage}`);
      showCurrentPage(pages, currentPage);
    }
  }, [currentPage, pages, isCalculated]);

  const handleNextPage = () => {
    if (currentPage < pages.length - 1) {
      console.log('➡️ Next page');
      setCurrentPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      console.log('⬅️ Previous page');
      setCurrentPage(prev => prev - 1);
    }
  };

  const childrenArray = React.Children.toArray(children);

  // Debug information
  console.log('📊 Current State:', {
    pagesCount: pages.length,
    currentPage,
    isCalculated,
    showPagination: pages.length > 1
  });

//   return (
// <div className="pagination-container ">
//   {/* Pagination Controls - Always show if multiple pages */}
  

//       {/* Screen View */}
//       <div className="screen-view">
//         <div
//           ref={contentRef}
//           className="resume-container bg-white mx-auto"
//           style={{
//             width: "100%",
//             minHeight: "297mm",
//             margin: "0 auto",
//             padding: "10",
//             boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//             position: "relative"
//           }}
//         >
//           {children}
//         </div>
//       </div>
// {pages.length > 1 && (
//     <div className=" ">
//       <div className=" absolute left-1/2 transform -translate-x-1/2 flex items-center gap-4 p-4 rounded-lg bg-red-900  shadow-lg border border-gray-200">
//         <button
//           onClick={handlePrevPage}
//           disabled={currentPage === 0}
//           className="p-2 border border-gray-300 text-gray-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           <GrFormPrevious className="text-lg" />
//         </button>
        
//         <span className="font-semibold text-gray-700 text-sm min-w-[120px] text-center">
//           Page {currentPage + 1} of {pages.length}
//         </span>
        
//         <button
//           onClick={handleNextPage}
//           disabled={currentPage === pages.length - 1}
//           className="p-2 border border-gray-300 text-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
//         >
//           <MdOutlineNavigateNext className="text-lg" />
//         </button>
//       </div>
//     </div>
//   )}
//       {/* Print View */}
//       <div className="print-view hidden">
//         {pages.map((pageSections, pageIndex) => (
//           <div 
//             key={`print-page-${pageIndex}`}
//             className="resume-page bg-white"
//             style={{
//               width: "100%",
//               minHeight: "297mm",
//               margin: "0 auto",
//               padding: "10",
//               pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto',
//               pageBreakInside: 'avoid'
//             }}
//           >
//             {pageSections.map(sectionIndex => (
//               <div 
//                 key={`print-section-${sectionIndex}`}
//                 className="print-section"
//                 style={{ pageBreakInside: 'avoid' }}
//               >
//                 {childrenArray[sectionIndex]}
//               </div>
//             ))}
            
//             {/* Page number */}
//             <div className="page-number absolute bottom-5 right-5 text-xs text-gray-500">
//               Page {pageIndex + 1} of {pages.length}
//             </div>
//           </div>
//         ))}
//       </div>

//       <style jsx>{`
//         @media print {
//           .pagination-container,
//           .screen-view {
//             display: none !important;
//           }
//           .print-view {
//             display: block !important;
//           }
//           .resume-page {
//             box-shadow: none !important;
//             margin: 0 !important;
//             padding: 10 !important;
//             border: none !important;
//           }
//         }
        
//         @media screen and (max-width: 768px) {
//           .resume-container {
//             width: 100% !important;
//             min-height: auto !important;
//             padding: 20px !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }
return (
  <div className="pagination-container relative">
    {/* Screen View */}
    <div className="screen-view">
      <div
        ref={contentRef}
        className="resume-container bg-white  mx-auto"
        style={{
          width: "100%",
          minHeight: "297mm",
          margin: "0 auto",
          padding: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          position: "relative"
        }}
      >
        {children}
      </div>
    </div>

    {/* Pagination Controls - Show below resume with proper styling */}
    {pages.length > 1 && (
      <div className="flex justify-center mt-6 mb-4">
        <div className="flex items-center gap-4 p-4 rounded-lg bg-transparent shadow-lg border border-gray-300">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 0}
            className="p-2 border border-gray-300 text-gray-300 rounded-lg transition-colors hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <GrFormPrevious className="text-lg" />
          </button>
          
          <span className="font-semibold text-gray-300 text-sm min-w-[120px] text-center">
            Page {currentPage + 1} of {pages.length}
          </span>
          
          <button
            onClick={handleNextPage}
            disabled={currentPage === pages.length - 1}
            className="p-2 border border-gray-300 text-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <MdOutlineNavigateNext className="text-lg" />
          </button>
        </div>
      </div>
    )}

    {/* Print View */}
    <div className="print-view hidden">
      {pages.map((pageSections, pageIndex) => (
        <div 
          key={`print-page-${pageIndex}`}
          className="resume-page bg-white"
          style={{
            width: "100%",
            minHeight: "297mm",
            margin: "0 auto",
            padding: "10px",
            pageBreakAfter: pageIndex < pages.length - 1 ? 'always' : 'auto',
            pageBreakInside: 'avoid'
          }}
        >
          {pageSections.map(sectionIndex => (
            <div 
              key={`print-section-${sectionIndex}`}
              className="print-section"
              style={{ pageBreakInside: 'avoid' }}
            >
              {childrenArray[sectionIndex]}
            </div>
          ))}
          
          {/* Page number */}
          <div className="page-number absolute bottom-5 right-5 text-xs text-gray-500">
            Page {pageIndex + 1} of {pages.length}
          </div>
        </div>
      ))}
    </div>

    <style jsx>{`
      @media print {
        .pagination-container,
        .screen-view {
          display: none !important;
        }
        .print-view {
          display: block !important;
        }
        .resume-page {
          box-shadow: none !important;
          margin: 0 !important;
          padding: 10px !important;
          border: none !important;
        }
      }
      
      @media screen and (max-width: 768px) {
        .resume-container {
          width: 100% !important;
          min-height: auto !important;
          padding: 20px !important;
        }
        
        .pagination-container .flex.justify-center {
          padding: 0 16px;
        }
        
        .pagination-container .flex.items-center {
          width: 100%;
          max-width: 300px;
        }
      }
    `}</style>
  </div>
);
}