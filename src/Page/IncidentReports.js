// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useIncident } from '../context/IncidentContext';

// const IncidentReports = () => {
//   const { selectIncident } = useIncident();
  
//   // البيانات الثابتة
//   const MOCK_DATA = [
//     { id: "2024-0715-001", type: "Fire", category: "Fire", priority: "High", aiClass: "Structural Fire - 92%", status: "Pending", location: "123 Maple St", time: "02/12/2026 14:30", reporter: "Citizen-****34", description: "Initial reports indicate..." },
//     { id: "2024-0715-002", type: "Medical", category: "Medical", priority: "Medium", aiClass: "Vehicle Collision - 88%", status: "In Progress", location: "Elm & Oak Ave", time: "02/12/2026 13:55", reporter: "Officer-****12", description: "Multiple vehicle collision..." },
//     { id: "2024-0715-003", type: "Crime", category: "Crime", priority: "High", aiClass: "Cardiac Arrest - 95%", status: "Resolved", location: "456 Pine Ln", time: "02/11/2026 22:10", reporter: "Paramedic-****89", description: "Robbery incident..." },
//     { id: "2024-0715-004", type: "Infrastructure", category: "Infrastructure", priority: "Low", aiClass: "Power Outage - 76%", status: "Closed", location: "789 Birch Rd", time: "02/08/2026 18:00", reporter: "Citizen-****56", description: "Bridge maintenance..." }
//   ];

//   // States
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openFilterMenu, setOpenFilterMenu] = useState(null);
//   const [filters, setFilters] = useState({
//     dateRange: 'All',
//     category: 'All',
//     status: 'All',
//     priority: 'All',
//     aiConfidence: 'All'
//   });
//   const [filteredReports, setFilteredReports] = useState(MOCK_DATA);

//   // تطبيق جميع الفلاتر
//   useEffect(() => {
//     let result = [...MOCK_DATA];

//     // 1. Category Filter
//     if (filters.category !== 'All') {
//       result = result.filter(r => r.category === filters.category);
//     }

//     // 2. Priority Filter
//     if (filters.priority !== 'All') {
//       result = result.filter(r => r.priority === filters.priority);
//     }

//     // 3. Status Filter
//     if (filters.status !== 'All') {
//       result = result.filter(r => r.status === filters.status);
//     }

//     // 4. AI Confidence Filter
//     if (filters.aiConfidence !== 'All') {
//       const confValue = parseInt(filters.aiConfidence);
//       result = result.filter(r => {
//         const match = r.aiClass.match(/(\d+)%/);
//         if (match) {
//           const aiValue = parseInt(match[1]);
//           return aiValue >= confValue;
//         }
//         return true;
//       });
//     }

//     // 5. Date Range Filter
//     if (filters.dateRange !== 'All') {
//       const today = new Date(2026, 1, 12); // Feb 12, 2026
//       result = result.filter(r => {
//         try {
//           const [month, day, year] = r.time.split(' ')[0].split('/');
//           const reportDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
          
//           const isToday = reportDate.toDateString() === today.toDateString();
//           const last7Days = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
//           const last30Days = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

//           if (filters.dateRange === 'Today') return isToday;
//           if (filters.dateRange === 'Last 7 Days') return reportDate >= last7Days;
//           if (filters.dateRange === 'Last 30 Days') return reportDate >= last30Days;
//           return true;
//         } catch (e) {
//           return true;
//         }
//       });
//     }

//     setFilteredReports(result);
//   }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

//   // Style Functions
//   const getPriorityStyle = (p) => {
//     const styles = {
//       'High': 'bg-red-600 text-white',
//       'Medium': 'bg-orange-500 text-white',
//       'Low': 'bg-green-500 text-white'
//     };
//     return styles[p] || 'bg-gray-500 text-white';
//   };

//   const getStatusStyle = (s) => {
//     const styles = {
//       'Pending': 'bg-yellow-400 text-gray-900',
//       'In Progress': 'bg-cyan-500 text-white',
//       'Resolved': 'bg-green-500 text-white',
//       'Closed': 'bg-gray-500 text-white'
//     };
//     return styles[s] || 'bg-gray-200 text-gray-800';
//   };

//   // Handlers
//   const handleFilterChange = (filterName, value) => {
//     setFilters(prev => ({ ...prev, [filterName]: value }));
//     setOpenFilterMenu(null);
//   };

//   const handleRefresh = () => {
//     setFilters({
//       dateRange: 'All',
//       category: 'All',
//       status: 'All',
//       priority: 'All',
//       aiConfidence: 'All'
//     });
//   };

//   const handleSelectAll = (checked) => {
//     if (checked) {
//       setSelectedIds(filteredReports.map(r => r.id));
//     } else {
//       setSelectedIds([]);
//     }
//   };

//   const toggleSelectId = (id) => {
//     setSelectedIds(prev => 
//       prev.includes(id) 
//         ? prev.filter(x => x !== id)
//         : [...prev, id]
//     );
//   };

//   return (
//     <div className="w-full h-screen overflow-hidden flex flex-col">
//       <div className="flex-1 overflow-y-auto p-8">
//         <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-6">
//           <p className="text-slate-900 dark:text-slate-50 text-3xl font-bold tracking-tight">Incident Reports</p>
//           <p className="text-slate-500 dark:text-slate-400 text-base font-normal mt-1">Manage and track all assigned incident reports.</p>
//         </div>

//         {/* Filters */}
//         <div className="flex flex-wrap gap-3 mb-4 relative">
//           {[
//             { label: 'Date Range', options: ['All', 'Today', 'Last 7 Days', 'Last 30 Days'], key: 'dateRange' },
//             { label: 'Category', options: ['All', 'Fire', 'Accident', 'Medical', 'Infrastructure'], key: 'category' },
//             { label: 'Status', options: ['All', 'Pending', 'In Progress', 'Resolved', 'Closed'], key: 'status' },
//             { label: 'Priority', options: ['All', 'High', 'Medium', 'Low'], key: 'priority' },
//             { label: 'AI Confidence', options: ['All', '80', '85', '90', '95'], key: 'aiConfidence' }
//           ].map(filter => (
//             <div key={filter.key} className="relative">
//               <button 
//                 onClick={() => setOpenFilterMenu(openFilterMenu === filter.key ? null : filter.key)}
//                 className="flex h-9 items-center gap-x-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:bg-slate-50 transition-colors"
//               >
//                 <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{filter.label}</p>
//                 <span className={`material-symbols-outlined text-slate-500 text-base transition-transform ${openFilterMenu === filter.key ? 'rotate-180' : ''}`}>expand_more</span>
//               </button>

//               {openFilterMenu === filter.key && (
//                 <div className="absolute top-10 left-0 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                   <div className="py-2">
//                     {filter.options.map(opt => (
//                       <button 
//                         key={opt}
//                         onClick={() => handleFilterChange(filter.key, opt)} 
//                         className={`w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 ${filters[filter.key] === opt ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
//                       >
//                         {filter.key === 'aiConfidence' && opt !== 'All' ? `${opt}% or higher` : opt}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Toolbar */}
//         <div className="flex justify-between items-center px-4 py-3 bg-white dark:bg-slate-900/50 rounded-t-lg border border-b-0 border-slate-200 dark:border-slate-800">
//           <div className="flex items-center gap-4">
//             <input 
//               type="checkbox" 
//               className="h-4 w-4 rounded border-slate-300"
//               checked={selectedIds.length === filteredReports.length && filteredReports.length > 0}
//               onChange={(e) => handleSelectAll(e.target.checked)}
//             />
//             <p className="text-sm text-slate-600 dark:text-slate-400">Select all ({selectedIds.length})</p>
//           </div>
//           <div className="flex gap-2 relative">
//             <button 
//               onClick={handleRefresh}
//               className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//               title="Refresh"
//             >
//               <span className="material-symbols-outlined">refresh</span>
//             </button>
//             <button 
//               className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//               title="Upload"
//             >
//               <span className="material-symbols-outlined">upload</span>
//             </button>
//             <button 
//               onClick={() => setIsMenuOpen(!isMenuOpen)} 
//               className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//               title="More options"
//             >
//               <span className="material-symbols-outlined">more_vert</span>
//             </button>

//             {/* Menu */}
//             {isMenuOpen && (
//               <div className="absolute right-0 top-10 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                 <div className="py-2">
//                   <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                     <span className="material-symbols-outlined text-base">download</span>
//                     <span>Export as CSV</span>
//                   </button>
//                   <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                     <span className="material-symbols-outlined text-base">print</span>
//                     <span>Print</span>
//                   </button>
//                   {selectedIds.length > 0 && (
//                     <>
//                       <hr className="my-2 border-slate-200 dark:border-slate-700" />
//                       <button className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2 text-sm">
//                         <span className="material-symbols-outlined text-base">delete</span>
//                         <span>Delete Selected ({selectedIds.length})</span>
//                       </button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto rounded-b-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
//           <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
//             <thead className="bg-slate-50 dark:bg-slate-800">
//               <tr>
//                 <th className="py-3.5 pl-4 pr-3 w-12 text-left"></th>
//                 {['Report ID', 'Category', 'Priority', 'AI Classification', 'Status', 'Location', 'Date & Time', 'Reporter Info', 'Actions'].map(h => (
//                   <th key={h} className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-50">{h}</th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
//               {filteredReports.length > 0 ? (
//                 filteredReports.map((r) => (
//                   <tr 
//                     key={r.id} 
//                     className={`hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer  transition-colors ${selectedIds.includes(r.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
//                     onClick={() => {
//                       selectIncident({
//                         id: r.id,
//                         type: r.type,
//                         location: r.location,
//                         time: r.time,
//                         status: r.status,
//                         description: r.description
//                       });
//                     }}
//                   >
//                     <td className="py-4 pl-4 pr-3" onClick={(e) => e.stopPropagation()}>
//                       <input 
//                         type="checkbox" 
//                         checked={selectedIds.includes(r.id)} 
//                         onChange={() => toggleSelectId(r.id)}
//                       />
//                     </td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 font-medium">{r.id}</td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.category}</td>
//                     <td className="px-3 py-4 text-sm">
//                       <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getPriorityStyle(r.priority)}`}>
//                         {r.priority}
//                       </span>
//                     </td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.aiClass}</td>
//                     <td className="px-3 py-4 text-sm">
//                       <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(r.status)}`}>
//                         {r.status}
//                       </span>
//                     </td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.location}</td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.time}</td>
//                     <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.reporter}</td>
//                     <td className="px-3 py-4 text-sm font-medium" onClick={(e) => e.stopPropagation()}>
//                       <Link to={`/reports/${r.id}`} className="text-blue-600 dark:text-blue-400 hover:underline">
//                         View Details
//                       </Link>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="10" className="px-3 py-8 text-center text-slate-500 dark:text-slate-400">
//                     No reports found matching your filters
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//       </div>
//     </div>
//   );
// };

// export default IncidentReports;






// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useIncident } from '../context/IncidentContext';

// const IncidentReports = () => {
//   const { selectIncident } = useIncident();
  
//   // البيانات الثابتة
//   const MOCK_DATA = [
//     { id: "2024-0715-001", type: "Fire", category: "Fire", priority: "High", aiClass: "Structural Fire - 92%", status: "Pending", location: "123 Maple St", time: "02/12/2026 14:30", reporter: "Citizen-****34", description: "Initial reports indicate..." },
//     { id: "2024-0715-002", type: "Medical", category: "Medical", priority: "Medium", aiClass: "Vehicle Collision - 88%", status: "In Progress", location: "Elm & Oak Ave", time: "02/12/2026 13:55", reporter: "Officer-****12", description: "Multiple vehicle collision..." },
//     { id: "2024-0715-003", type: "Crime", category: "Crime", priority: "High", aiClass: "Cardiac Arrest - 95%", status: "Resolved", location: "456 Pine Ln", time: "02/11/2026 22:10", reporter: "Paramedic-****89", description: "Robbery incident..." },
//     { id: "2024-0715-004", type: "Infrastructure", category: "Infrastructure", priority: "Low", aiClass: "Power Outage - 76%", status: "Closed", location: "789 Birch Rd", time: "02/08/2026 18:00", reporter: "Citizen-****56", description: "Bridge maintenance..." }
//   ];

//   // States
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openFilterMenu, setOpenFilterMenu] = useState(null);
//   const [filters, setFilters] = useState({
//     dateRange: 'All',
//     category: 'All',
//     status: 'All',
//     priority: 'All',
//     aiConfidence: 'All'
//   });
//   const [filteredReports, setFilteredReports] = useState(MOCK_DATA);

//   // تطبيق جميع الفلاتر
//   useEffect(() => {
//     let result = [...MOCK_DATA];

//     if (filters.category !== 'All') {
//       result = result.filter(r => r.category === filters.category);
//     }
//     if (filters.priority !== 'All') {
//       result = result.filter(r => r.priority === filters.priority);
//     }
//     if (filters.status !== 'All') {
//       result = result.filter(r => r.status === filters.status);
//     }
//     if (filters.aiConfidence !== 'All') {
//       const confValue = parseInt(filters.aiConfidence);
//       result = result.filter(r => {
//         const match = r.aiClass.match(/(\d+)%/);
//         if (match) {
//           const aiValue = parseInt(match[1]);
//           return aiValue >= confValue;
//         }
//         return true;
//       });
//     }
//     if (filters.dateRange !== 'All') {
//       const today = new Date(2026, 1, 12); // Feb 12, 2026
//       result = result.filter(r => {
//         try {
//           const [month, day, year] = r.time.split(' ')[0].split('/');
//           const reportDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
          
//           const isToday = reportDate.toDateString() === today.toDateString();
//           const last7Days = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
//           const last30Days = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

//           if (filters.dateRange === 'Today') return isToday;
//           if (filters.dateRange === 'Last 7 Days') return reportDate >= last7Days;
//           if (filters.dateRange === 'Last 30 Days') return reportDate >= last30Days;
//           return true;
//         } catch (e) {
//           return true;
//         }
//       });
//     }

//     setFilteredReports(result);
//   }, [filters]);

//   // Style Functions
//   const getPriorityStyle = (p) => {
//     const styles = {
//       'High': 'bg-red-600 text-white',
//       'Medium': 'bg-orange-500 text-white',
//       'Low': 'bg-green-500 text-white'
//     };
//     return styles[p] || 'bg-gray-500 text-white';
//   };

//   const getStatusStyle = (s) => {
//     const styles = {
//       'Pending': 'bg-yellow-400 text-gray-900',
//       'In Progress': 'bg-cyan-500 text-white',
//       'Resolved': 'bg-green-500 text-white',
//       'Closed': 'bg-gray-500 text-white'
//     };
//     return styles[s] || 'bg-gray-200 text-gray-800';
//   };

//   // Handlers
//   const handleFilterChange = (filterName, value) => {
//     setFilters(prev => ({ ...prev, [filterName]: value }));
//     setOpenFilterMenu(null);
//   };

//   const handleRefresh = () => {
//     setFilters({
//       dateRange: 'All',
//       category: 'All',
//       status: 'All',
//       priority: 'All',
//       aiConfidence: 'All'
//     });
//   };

//   const handleSelectAll = (checked) => {
//     if (checked) {
//       setSelectedIds(filteredReports.map(r => r.id));
//     } else {
//       setSelectedIds([]);
//     }
//   };

//   const toggleSelectId = (id) => {
//     setSelectedIds(prev => 
//       prev.includes(id) 
//         ? prev.filter(x => x !== id)
//         : [...prev, id]
//     );
//   };

//   // Delete handler
//   const handleDeleteSelected = () => {
//     // هنا تقدر تضيف API call: DELETE /api/reports مع selectedIds
//     console.log("Deleting reports:", selectedIds);
//     // Simulate delete
//     setFilteredReports(prev => prev.filter(r => !selectedIds.includes(r.id)));
//     setSelectedIds([]);
//     setIsMenuOpen(false);
//   };

//   return (
//     <div className="w-full h-screen overflow-hidden flex flex-col">
//       <div className="flex-1 overflow-y-auto p-8">
//         <div className="max-w-7xl mx-auto">
//           {/* Header */}
//           <div className="mb-6">
//             <p className="text-slate-900 dark:text-slate-50 text-3xl font-bold tracking-tight">Incident Reports</p>
//             <p className="text-slate-500 dark:text-slate-400 text-base font-normal mt-1">Manage and track all assigned incident reports.</p>
//           </div>

//           {/* Filters */}
//           <div className="flex flex-wrap gap-3 mb-4 relative">
//             {[
//               { label: 'Date Range', options: ['All', 'Today', 'Last 7 Days', 'Last 30 Days'], key: 'dateRange' },
//               { label: 'Category', options: ['All', 'Fire', 'Accident', 'Medical', 'Infrastructure'], key: 'category' },
//               { label: 'Status', options: ['All', 'Pending', 'In Progress', 'Resolved', 'Closed'], key: 'status' },
//               { label: 'Priority', options: ['All', 'High', 'Medium', 'Low'], key: 'priority' },
//               { label: 'AI Confidence', options: ['All', '80', '85', '90', '95'], key: 'aiConfidence' }
//             ].map(filter => (
//               <div key={filter.key} className="relative">
//                 <button 
//                   onClick={() => setOpenFilterMenu(openFilterMenu === filter.key ? null : filter.key)}
//                   className="flex h-9 items-center gap-x-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:bg-slate-50 transition-colors"
//                 >
//                   <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{filter.label}</p>
//                   <span className={`material-symbols-outlined text-slate-500 text-base transition-transform ${openFilterMenu === filter.key ? 'rotate-180' : ''}`}>expand_more</span>
//                 </button>

//                 {openFilterMenu === filter.key && (
//                   <div className="absolute top-10 left-0 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                     <div className="py-2">
//                       {filter.options.map(opt => (
//                         <button 
//                           key={opt}
//                           onClick={() => handleFilterChange(filter.key, opt)} 
//                           className={`w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 ${filters[filter.key] === opt ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
//                         >
//                           {filter.key === 'aiConfidence' && opt !== 'All' ? `${opt}% or higher` : opt}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>

//           {/* Toolbar */}
//           <div className="flex justify-between items-center px-4 py-3 bg-white dark:bg-slate-900/50 rounded-t-lg border border-b-0 border-slate-200 dark:border-slate-800">
//             <div className="flex items-center gap-4">
//               <input 
//                 type="checkbox" 
//                 className="h-4 w-4 rounded border-slate-300"
//                 checked={selectedIds.length === filteredReports.length && filteredReports.length > 0}
//                 onChange={(e) => handleSelectAll(e.target.checked)}
//               />
//               <p className="text-sm text-slate-600 dark:text-slate-400">Select all ({selectedIds.length})</p>
//             </div>
//             <div className="flex gap-2 relative">
//               <button 
//                 onClick={handleRefresh}
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="Refresh"
//               >
//                 <span className="material-symbols-outlined">refresh</span>
//               </button>
//               {/* <button 
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="Upload"
//               >
//                 <span className="material-symbols-outlined">upload</span>
//               </button> */}
//               <button 
//                 onClick={() => setIsMenuOpen(!isMenuOpen)} 
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="More options"
//               >
//                 <span className="material-symbols-outlined">more_vert</span>
//               </button>

//               {/* Menu */}
//               {isMenuOpen && (
//                 <div className="absolute right-0 top-10 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                   <div className="py-2">
//                     <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                       <span className="material-symbols-outlined text-base">download</span>
//                       <span>Export as CSV</span>
//                     </button>
//                     <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                       <span className="material-symbols-outlined text-base">print</span>
//                       <span>Print</span>
//                     </button>
//                     {selectedIds.length > 0 && (
//                       <>
//                         <hr className="my-2 border-slate-200 dark:border-slate-700" />
//                         <button 
//                           onClick={handleDeleteSelected}
//                           className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2 text-sm"
//                         >
//                           <span className="material-symbols-outlined text-base">delete</span>
//                           <span>Delete Selected ({selectedIds.length})</span>
//                         </button>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto rounded-b-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
//             <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
//               <thead className="bg-slate-50 dark:bg-slate-800">
//                 <tr>
//                   <th className="py-3.5 pl-4 pr-3 w-12 text-left"></th>
//                   {['Report ID', 'Category', 'Priority', 'AI Classification', 'Status', 'Location', 'Date & Time', 'Reporter Info', 'Actions'].map(h => (
//                     <th key={h} className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-50">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
//                 {filteredReports.length > 0 ? (
//                   filteredReports.map((r) => (
//                     <tr 
//                       key={r.id} 
//                       className={`hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer  transition-colors ${selectedIds.includes(r.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
//                       onClick={() => {
//                         selectIncident({
//                           id: r.id,
//                           type: r.type,
//                           location: r.location,
//                           time: r.time,
//                           status: r.status,
//                           description: r.description
//                         });
//                       }}
//                     >
//                       <td className="py-4 pl-4 pr-3" onClick={(e) => e.stopPropagation()}>
//                         <input 
//                           type="checkbox" 
//                           checked={selectedIds.includes(r.id)} 
//                           onChange={() => toggleSelectId(r.id)}
//                         />
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 font-medium">{r.id}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.category}</td>
//                       <td className="px-3 py-4 text-sm">
//                         <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getPriorityStyle(r.priority)}`}>
//                           {r.priority}
//                         </span>
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.aiClass}</td>
//                       <td className="px-3 py-4 text-sm">
//                         <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(r.status)}`}>
//                           {r.status}
//                         </span>
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.location}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.time}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.reporter}</td>
//                       <td className="px-3 py-4 text-sm font-medium" onClick={(e) => e.stopPropagation()}>
//                         <Link to={`/reports/${r.id}`} className="text-blue-600 dark:text-blue-400 hover:underline">
//                           View Details
//                         </Link>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="10" className="px-3 py-8 text-center text-slate-500 dark:text-slate-400">
//                       No reports found matching your filters
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default IncidentReports;
















// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { useIncident } from '../context/IncidentContext';
// import { useT } from '../context/AppContext';
// import { API_BASE_URL, getAuthHeaders } from '../config/api';

// const IncidentReports = () => {
//   const { selectIncident } = useIncident();
//   const t = useT();

//   const MOCK_DATA = [
//     { id: "2024-0715-001", type: "Fire", category: "Fire", priority: "High", aiClass: "Structural Fire - 92%", status: "Pending", location: "123 Maple St", time: "02/12/2026 14:30", reporter: "Citizen-****34", description: "Initial reports indicate..." },
//     { id: "2024-0715-002", type: "Medical", category: "Medical", priority: "Medium", aiClass: "Vehicle Collision - 88%", status: "In Progress", location: "Elm & Oak Ave", time: "02/12/2026 13:55", reporter: "Officer-****12", description: "Multiple vehicle collision..." },
//     { id: "2024-0715-003", type: "Crime", category: "Crime", priority: "High", aiClass: "Cardiac Arrest - 95%", status: "Resolved", location: "456 Pine Ln", time: "02/11/2026 22:10", reporter: "Paramedic-****89", description: "Robbery incident..." },
//     { id: "2024-0715-004", type: "Infrastructure", category: "Infrastructure", priority: "Low", aiClass: "Power Outage - 76%", status: "Closed", location: "789 Birch Rd", time: "02/08/2026 18:00", reporter: "Citizen-****56", description: "Bridge maintenance..." }
//   ];

//   const [selectedIds, setSelectedIds] = useState([]);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openFilterMenu, setOpenFilterMenu] = useState(null);

//   const [filters, setFilters] = useState({
//     dateRange: 'All',
//     category: 'All',
//     status: 'All',
//     priority: 'All',
//     aiConfidence: 'All',
//     searchText: '',
//     location: 'All'
//   });

//   const [debouncedSearchText, setDebouncedSearchText] = useState('');


// const [reportsData, setReportsData] = useState([]);
// const [filteredReports, setFilteredReports] = useState([]);
// const [loading, setLoading] = useState(false);


// const exportCSV = () => {
//   const headers = [
//     "Report ID",
//     "Category",
//     "Priority",
//     "AI Class",
//     "Status",
//     "Location",
//     "Time",
//     "Reporter"
//   ];

//   const rows = filteredReports.map(r => [
//     r.id,
//     t.translateApiValue(r.category),
//     t.translateApiValue(r.priority),
//     t.translateApiValue(r.aiClass),
//     t.translateApiValue(r.status),
//     r.location,
//     r.time,
//     r.reporter
//   ]);

//   const csvContent =
//     "data:text/csv;charset=utf-8," +
//     [headers, ...rows].map(e => e.join(",")).join("\n");

//   const link = document.createElement("a");
//   link.href = encodeURI(csvContent);
//   link.download = "reports.csv";
//   document.body.appendChild(link);
//   link.click();
//   document.body.removeChild(link);
// };

// const handlePrint = () => {
//   window.print();
// };

// // useEffect(() => {
// //   const fetchReports = async () => {
// //     try {
// //       const res = await fetch(
// //         "http://207.180.209.101:5005/api/Authority/GetReports"
// //       );
// //       const data = await res.json();

// //       const reportsArray = Array.isArray(data)
// //         ? data
// //         : data.data || data.reports || [];

// //       const mappedData = reportsArray.map((r, index) => ({
// //         id: r.id || r.reportId || `API-${index}`,
// //         type: r.type || r.category || "Unknown",
// //         category: r.category || r.type || "Unknown",
// //         priority: r.priority || "Low",
// //         aiClass: r.aiClassification || "N/A",
// //         status: r.status || "Pending",
// //         location: r.location || "Unknown",
// //         time: r.time || r.date || "N/A",
// //         reporter: r.reporter || "Unknown",
// //         description: r.description || ""
// //       }));

// //       setFilteredReports(mappedData);
// //       setReportsData(mappedData);
      
// //     } catch (error) {
// //       console.error("API Error:", error);
// //     }
// //   };

// //   fetchReports();
// // }, []);

// useEffect(() => {
//   const fetchReports = async () => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/ReportsAuthority/GetAllReports`, {
//         headers: getAuthHeaders(),
//       });

//       const data = await res.json();
//       console.log("API Response:", data);

//       const reportsArray = Array.isArray(data)
//         ? data
//         : data.data || data.reports || [];

//       console.log("Reports Array:", reportsArray);

//       const mapped = reportsArray.map((r, i) => ({
//         id: r.report_ID || r.id,
//         category: r.category,
//         priority: "Low",
//         aiClass: r.confidence ? `${r.confidence}%` : "0%",
//         status: r.status,
//         location: r.location,
//         time: r.dateTime || r.time || r.createdAt || new Date().toISOString(),
//         reporter: r.citizenName || r.reporter,
//         description: ""
//       }));

//       console.log("Mapped Data:", mapped);

//       setReportsData(mapped);
//       setFilteredReports(mapped);

//     } catch (err) {
//       console.error("Fetch Error:", err);
//     }
//   };

//   fetchReports();
// }, []);

// // Debounce search text (300ms delay)
// useEffect(() => {
//   const timer = setTimeout(() => {
//     setDebouncedSearchText(filters.searchText);
//   }, 300);

//   return () => clearTimeout(timer);
// }, [filters.searchText]);

// useEffect(() => {
//   let result = [...reportsData];

//   const now = new Date();

//   // ======================
//   // 🔍 SEARCH TEXT (NEW)
//   // ======================
//   if (debouncedSearchText.trim()) {
//     const searchLower = debouncedSearchText.toLowerCase().trim();
//     result = result.filter(r =>
//       String(r.id || "").toLowerCase().includes(searchLower) ||
//       String(r.category || "").toLowerCase().includes(searchLower) ||
//       String(r.status || "").toLowerCase().includes(searchLower) ||
//       String(r.location || "").toLowerCase().includes(searchLower) ||
//       String(r.reporter || "").toLowerCase().includes(searchLower) ||
//       String(r.description || "").toLowerCase().includes(searchLower)
//     );
//   }

//   // ======================
//   // CATEGORY
//   // ======================
//   if (filters.category !== "All") {
//     result = result.filter(r =>
//       (r.category || "").trim().toLowerCase() === filters.category.toLowerCase()
//     );
//   }

//   // ======================
//   // PRIORITY
//   // ======================
//   if (filters.priority !== "All") {
//     result = result.filter(r =>
//       (r.priority || "").trim().toLowerCase() === filters.priority.toLowerCase()
//     );
//   }

//   // ======================
//   // STATUS
//   // ======================
//   if (filters.status !== "All") {
//     result = result.filter(r =>
//       (r.status || "").trim().toLowerCase() === filters.status.toLowerCase()
//     );
//   }

//   // ======================
//   // 📍 LOCATION (NEW)
//   // ======================
//   if (filters.location !== "All") {
//     const locationLower = filters.location.toLowerCase();
//     result = result.filter(r =>
//       (r.location || "").toLowerCase().includes(locationLower)
//     );
//   }

//   // ======================
//   // 📅 DATE RANGE (IMPROVED)
//   // ======================
//   if (filters.dateRange !== "All") {
//     result = result.filter(r => {
//       if (!r.time) return false;
      
//       let reportDate;
//       const timeStr = String(r.time || "").trim();
      
//       // Try to parse different date formats
//       if (timeStr) {
//         // Try ISO format first (2026-02-12T14:30:00)
//         reportDate = new Date(timeStr);
        
//         // If that fails, try DD/MM/YYYY HH:mm format
//         if (isNaN(reportDate.getTime())) {
//           const match = timeStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
//           if (match) {
//             const [, month, day, year] = match;
//             reportDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
//           } else {
//             // Try YYYY-MM-DD format
//             const match2 = timeStr.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
//             if (match2) {
//               const [, year, month, day] = match2;
//               reportDate = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
//             } else {
//               return true; // Unknown format, include it
//             }
//           }
//         }
//       } else {
//         return true;
//       }

//       if (isNaN(reportDate.getTime())) return true;

//       // Get today's date at midnight
//       const todayStart = new Date();
//       todayStart.setHours(0, 0, 0, 0);
      
//       // Get report date at midnight
//       const reportDateOnly = new Date(reportDate);
//       reportDateOnly.setHours(0, 0, 0, 0);
      
//       // Calculate days difference
//       const diffDays = Math.floor((todayStart - reportDateOnly) / (1000 * 60 * 60 * 24));

//       if (filters.dateRange === "Today") return diffDays === 0;
//       if (filters.dateRange === "Last 7 Days") return diffDays >= 0 && diffDays < 7;
//       if (filters.dateRange === "Last 30 Days") return diffDays >= 0 && diffDays < 30;

//       return true;
//     });
//   }

//   // ======================
//   // 🤖 AI CONFIDENCE (SAFE + FIXED)
//   // ======================
//   if (filters.aiConfidence !== "All") {
//     const minValue = parseInt(filters.aiConfidence);

//     result = result.filter(r => {
//       const match = (r.aiClass || "").match(/(\d+)/);
//       if (!match) return false;

//       const value = parseInt(match[1]);
//       return value >= minValue;
//     });
//   }

//   setFilteredReports(result);
// }, [filters, reportsData, debouncedSearchText]);

//   // Get unique locations for filter options
//   const uniqueLocations = [...new Set(reportsData.map(r => r.location).filter(Boolean))].sort();
//   const locationOptions = ['All', ...uniqueLocations];

// // useEffect(() => {
// //   let result = [...reportsData];

// //   if (filters.category !== 'All') {
// //     result = result.filter(r => r.category === filters.category);
// //   }

// //   if (filters.priority !== 'All') {
// //     result = result.filter(r => r.priority === filters.priority);
// //   }

// //   if (filters.status !== 'All') {
// //     result = result.filter(r => r.status === filters.status);
// //   }

// //   if (filters.aiConfidence !== 'All') {
// //     const confValue = parseInt(filters.aiConfidence);
// //     result = result.filter(r => {
// //       const match = r.aiClass.match(/(\d+)%/);
// //       if (match) {
// //         const aiValue = parseInt(match[1]);
// //         return aiValue >= confValue;
// //       }
// //       return true;
// //     });
// //   }

// //   setFilteredReports(result);
// // }, [filters,  reportsData]);







//   // Style Functions
//   const getPriorityStyle = (p) => {
//     const styles = {
//       'High': 'bg-red-600 text-white',
//       'Medium': 'bg-orange-500 text-white',
//       'Low': 'bg-green-500 text-white'
//     };
//     return styles[p] || 'bg-gray-500 text-white';
//   };

//   const getStatusStyle = (s) => {
//     const styles = {
//       'Pending': 'bg-yellow-400 text-gray-900',
//       'In Progress': 'bg-cyan-500 text-white',
//       'Resolved': 'bg-green-500 text-white',
//       'Closed': 'bg-gray-500 text-white'
//     };
//     return styles[s] || 'bg-gray-200 text-gray-800';
//   };

//   // Handlers
//   const handleFilterChange = (filterName, value) => {
//     setFilters(prev => ({ ...prev, [filterName]: value }));
//     setOpenFilterMenu(null);
//   };

//   // const handleRefresh = () => {
//   //   setFilters({
//   //     dateRange: 'All',
//   //     category: 'All',
//   //     status: 'All',
//   //     priority: 'All',
//   //     aiConfidence: 'All'
//   //   });
//   // };
//   const handleRefresh = async () => {
//   setLoading(true);

//   try {
//     const res = await fetch(`${API_BASE_URL}/ReportsAuthority/GetAllReports`, {
//       headers: getAuthHeaders(),
//     });

//     const data = await res.json();

//     const reportsArray = Array.isArray(data) ? data : data.data || [];

//     const mapped = reportsArray.map((r, i) => ({
//       id: r.report_ID,
//       category: r.category,
//       priority: "Low",
//       aiClass: r.confidence ? `${r.confidence}%` : "0%",
//       time: r.dateTime || r.time || r.createdAt || new Date().toISOString(),
//       status: r.status,
//       location: r.location,
//       reporter: r.citizenName,
//       description: ""
//     }));

//     setReportsData(mapped);
//     setFilteredReports(mapped);

//     // reset filters كمان
//     setFilters({
//       dateRange: 'All',
//       category: 'All',
//       status: 'All',
//       priority: 'All',
//       aiConfidence: 'All',
//       searchText: '',
//       location: 'All'
//     });

//   } catch (err) {
//     console.log(err);
//   }

//   setLoading(false);
// };

//   const handleSelectAll = (checked) => {
//     if (checked) {
//       setSelectedIds(filteredReports.map(r => r.id));
//     } else {
//       setSelectedIds([]);
//     }
//   };

//   const toggleSelectId = (id) => {
//     setSelectedIds(prev => 
//       prev.includes(id) 
//         ? prev.filter(x => x !== id)
//         : [...prev, id]
//     );
//   };

//   // Delete handler
//   const handleDeleteSelected = () => {
//     // هنا تقدر تضيف API call: DELETE /api/reports مع selectedIds
//     console.log("Deleting reports:", selectedIds);
//     // Simulate delete
//     setFilteredReports(prev => prev.filter(r => !selectedIds.includes(r.id)));
//     setSelectedIds([]);
//     setIsMenuOpen(false);
//   };

//   return (
//     <div className="w-full h-screen overflow-hidden flex flex-col">
//       <div className="flex-1 overflow-y-auto p-8">
//         <div className="max-w-7xl mx-auto">
//           {/* Header + Search */}
//           <div className="flex items-center justify-between gap-4 mb-6">
//             <div>
//               <p className="text-slate-900 dark:text-slate-50 text-3xl font-bold tracking-tight">Incident Reports</p>
//               <p className="text-slate-500 dark:text-slate-400 text-base font-normal mt-1">Manage and track all assigned incident reports.</p>
//             </div>
//             {/* Search Input - Next to Header */}
//             <div className="relative w-96">
//               <input
//                 type="text"
//                 placeholder="Search reports..."
//                 value={filters.searchText}
//                 onChange={(e) => setFilters(prev => ({ ...prev, searchText: e.target.value }))}
//                 className="w-full h-11 px-4 pr-10 pl-12 rounded-lg bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
//               />
//               <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">search</span>
//               {filters.searchText && (
//                 <button
//                   onClick={() => setFilters(prev => ({ ...prev, searchText: '' }))}
//                   className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
//                   title="Clear search"
//                 >
//                   <span className="material-symbols-outlined text-base">close</span>
//                 </button>
//               )}
//               {filters.searchText && (
//                 <div className="absolute left-0 top-14 z-10 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-700 dark:text-blue-200 font-medium whitespace-nowrap">
//                   Found: <span className="font-bold text-blue-900 dark:text-blue-100">{filteredReports.length}</span> result{filteredReports.length !== 1 ? 's' : ''}
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Filters */}
//           <div className="flex flex-wrap gap-3 mb-4 relative">

//             {[
//               { label: 'Date Range', options: ['All', 'Today', 'Last 7 Days', 'Last 30 Days'], key: 'dateRange' },
//               { label: 'Category', options: ['All', 'Fire', 'Accident', 'Medical', 'Infrastructure'], key: 'category' },
//               { label: 'Status', options: ['All', 'Pending', 'In Progress', 'Resolved', 'Closed'], key: 'status' },
//               { label: 'Priority', options: ['All', 'High', 'Medium', 'Low'], key: 'priority' },
//               { label: 'Location', options: locationOptions, key: 'location' },
//               { label: 'AI Confidence', options: ['All', '80', '85', '90', '95'], key: 'aiConfidence' }
//             ].map(filter => (
//               <div key={filter.key} className="relative">
//                 <button 
//                   onClick={() => setOpenFilterMenu(openFilterMenu === filter.key ? null : filter.key)}
//                   className="flex h-9 items-center gap-x-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:bg-slate-50 transition-colors"
//                 >
//                   <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{filter.label}</p>
//                   <span className={`material-symbols-outlined text-slate-500 text-base transition-transform ${openFilterMenu === filter.key ? 'rotate-180' : ''}`}>expand_more</span>
//                 </button>

//                 {openFilterMenu === filter.key && (
//                   <div className="absolute top-10 left-0 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                     <div className="py-2">
//                       {filter.options.map(opt => (
//                         <button 
//                           key={opt}
//                           onClick={() => handleFilterChange(filter.key, opt)} 
//                           className={`w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 ${filters[filter.key] === opt ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
//                         >
//                           {filter.key === 'aiConfidence' && opt !== 'All' ? `${opt}% or higher` : t.translateApiValue(opt)}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))}

//             {/* Clear Filters Button */}
//             <button
//               onClick={() => setFilters({
//                 dateRange: 'All',
//                 category: 'All',
//                 status: 'All',
//                 priority: 'All',
//                 aiConfidence: 'All',
//                 searchText: '',
//                 location: 'All'
//               })}
//               className="flex h-9 items-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-3 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-slate-700 dark:text-slate-300 text-sm font-medium"
//             >
//               <span className="material-symbols-outlined text-base">clear_all</span>
//               Clear Filters
//             </button>
//           </div>

//           {/* Active Filters Display */}
//           {(Object.entries(filters).some(([key, value]) => value !== 'All' && value !== '') || filteredReports.length < reportsData.length) && (
//             <div className="flex flex-wrap gap-2 mb-4">
//               <span className="text-sm text-slate-600 dark:text-slate-400 font-medium">Active filters:</span>
//               {filters.searchText && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs rounded-full">
//                   🔍 Search: "{filters.searchText}"
//                   <button onClick={() => setFilters(prev => ({ ...prev, searchText: '' }))} className="hover:bg-blue-200 dark:hover:bg-blue-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.category !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-xs rounded-full">
//                   Category: {t.translateApiValue(filters.category)}
//                   <button onClick={() => setFilters(prev => ({ ...prev, category: 'All' }))} className="hover:bg-green-200 dark:hover:bg-green-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.status !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs rounded-full">
//                   Status: {t.translateApiValue(filters.status)}
//                   <button onClick={() => setFilters(prev => ({ ...prev, status: 'All' }))} className="hover:bg-yellow-200 dark:hover:bg-yellow-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.priority !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 text-xs rounded-full">
//                   Priority: {t.translateApiValue(filters.priority)}
//                   <button onClick={() => setFilters(prev => ({ ...prev, priority: 'All' }))} className="hover:bg-red-200 dark:hover:bg-red-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.aiConfidence !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 text-xs rounded-full">
//                   AI ≥ {filters.aiConfidence}%
//                   <button onClick={() => setFilters(prev => ({ ...prev, aiConfidence: 'All' }))} className="hover:bg-purple-200 dark:hover:bg-purple-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.dateRange !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 text-xs rounded-full">
//                   Date: {filters.dateRange}
//                   <button onClick={() => setFilters(prev => ({ ...prev, dateRange: 'All' }))} className="hover:bg-indigo-200 dark:hover:bg-indigo-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//               {filters.location !== 'All' && (
//                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 text-xs rounded-full">
//                   Location: {filters.location}
//                   <button onClick={() => setFilters(prev => ({ ...prev, location: 'All' }))} className="hover:bg-orange-200 dark:hover:bg-orange-800/50 rounded-full p-0.5">
//                     <span className="material-symbols-outlined text-xs">close</span>
//                   </button>
//                 </span>
//               )}
//             </div>
//           )}

//           {/* Toolbar */}
//           <div className="flex justify-between items-center px-4 py-3 bg-white dark:bg-slate-900/50 rounded-t-lg border border-b-0 border-slate-200 dark:border-slate-800">
//             <div className="flex items-center gap-4">
//               <input 
//                 type="checkbox" 
//                 className="h-4 w-4 rounded border-slate-300"
//                 checked={selectedIds.length === filteredReports.length && filteredReports.length > 0}
//                 onChange={(e) => handleSelectAll(e.target.checked)}
//               />
//               <p className="text-sm text-slate-600 dark:text-slate-400">Select all ({selectedIds.length})</p>
//             </div>
//             <div className="flex gap-2 relative">
//               <button 
//                 onClick={handleRefresh}
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="Refresh"
//               >
//                 {/* <span className="material-symbols-outlined">refresh</span> */}
//                 <span className={`material-symbols-outlined ${loading ? "animate-spin" : ""}`}>
//   refresh
// </span>
//               </button>
//               {/* <button 
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="Upload"
//               >
//                 <span className="material-symbols-outlined">upload</span>
//               </button> */}
//               <button 
//                 onClick={() => setIsMenuOpen(!isMenuOpen)} 
//                 className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
//                 title="More options"
//               >
//                 <span className="material-symbols-outlined">more_vert</span>
//               </button>

//               {/* Menu */}
//               {isMenuOpen && (
//                 <div className="absolute right-0 top-10 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-48">
//                   <div className="py-2">
//                     {/* <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                       <span className="material-symbols-outlined text-base">download</span>
//                       <span>Export as CSV</span>
//                     </button> */}
//                     <button 
//   onClick={exportCSV}
//   className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm"
// >
//   <span className="material-symbols-outlined text-base">download</span>
//   <span>Export as CSV</span>
// </button>
//                     {/* <button className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
//                       <span className="material-symbols-outlined text-base">print</span>
//                       <span>Print</span>
//                     </button> */}

//                     <button 
//   onClick={handlePrint}
//   className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm"
// >
//   <span className="material-symbols-outlined text-base">print</span>
//   <span>Print</span>
// </button>
//                     {selectedIds.length > 0 && (
//                       <>
//                         <hr className="my-2 border-slate-200 dark:border-slate-700" />
//                         <button 
//                           onClick={handleDeleteSelected}
//                           className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2 text-sm"
//                         >
//                           <span className="material-symbols-outlined text-base">delete</span>
//                           <span>Delete Selected ({selectedIds.length})</span>
//                         </button>
//                       </>
//                     )}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Table */}
//           <div className="overflow-x-auto rounded-b-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
//             <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
//               <thead className="bg-slate-50 dark:bg-slate-800">
//                 <tr>
//                   <th className="py-3.5 pl-4 pr-3 w-12 text-left"></th>
//                   {['Report ID', 'Category', 'Priority', 'AI Classification', 'Status', 'Location', 'Date & Time', 'Reporter Info', 'Actions'].map(h => (
//                     <th key={h} className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-50">{h}</th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
//                 {filteredReports.length > 0 ? (
//                   filteredReports.map((r) => (
//                     <tr 
//                       key={r.id} 
//                       className={`hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer  transition-colors ${selectedIds.includes(r.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
//                       onClick={() => {
//                         selectIncident({
//                           id: r.id,
//                           type: r.type,
//                           location: r.location,
//                           time: r.time,
//                           status: r.status,
//                           description: r.description
//                         });
//                       }}
//                     >
//                       <td className="py-4 pl-4 pr-3" onClick={(e) => e.stopPropagation()}>
//                         <input 
//                           type="checkbox" 
//                           checked={selectedIds.includes(r.id)} 
//                           onChange={() => toggleSelectId(r.id)}
//                         />
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 font-medium">{r.id}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{t.translateApiValue(r.category)}</td>
//                       <td className="px-3 py-4 text-sm">
//                         <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getPriorityStyle(r.priority)}`}>
//                           {t.translateApiValue(r.priority)}
//                         </span>
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{t.translateApiValue(r.aiClass)}</td>
//                       <td className="px-3 py-4 text-sm">
//                         <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(r.status)}`}>
//                           {t.translateApiValue(r.status)}
//                         </span>
//                       </td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.location}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.time}</td>
//                       <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.reporter}</td>
//                       <td className="px-3 py-4 text-sm font-medium" onClick={(e) => e.stopPropagation()}>
//                         <Link to={`/reports/${r.id}`} className="text-blue-600 dark:text-blue-400 hover:underline">
//                           View Details
//                         </Link>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="10" className="px-3 py-8 text-center text-slate-500 dark:text-slate-400">
//                       No reports found matching your filters
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default IncidentReports;
























import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useIncident } from '../context/IncidentContext';
import { useT } from '../context/AppContext';
import { API_BASE_URL, getAuthHeaders } from '../config/api';

const IncidentReports = () => {
  const { selectIncident } = useIncident();
  const t = useT();

  const [selectedIds, setSelectedIds] = useState([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openFilterMenu, setOpenFilterMenu] = useState(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const [filters, setFilters] = useState({
    dateRange: 'All',
    category: 'All',
    status: 'All',
    priority: 'All',
    aiConfidence: 'All',
    searchText: '',
    location: 'All',
  });

  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [reportsData, setReportsData] = useState([]);
  const [filteredReports, setFilteredReports] = useState([]);
  const [loading, setLoading] = useState(false);

  // ─── CSV Export ───────────────────────────────────────────────
  const exportCSV = () => {
    const headers = ['Report ID', 'Category', 'Priority', 'AI Class', 'Status', 'Location', 'Time', 'Reporter'];
    const rows = filteredReports.map((r) => [
      r.id, t.translateApiValue(r.category), t.translateApiValue(r.priority),
      t.translateApiValue(r.aiClass), t.translateApiValue(r.status),
      r.location, r.time, r.reporter,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...rows].map((e) => e.join(',')).join('\n');
    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = 'reports.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => window.print();

  // ─── Fetch ────────────────────────────────────────────────────
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/ReportsAuthority/GetAllReports`, {
          headers: getAuthHeaders(),
        });
        const data = await res.json();
        const reportsArray = Array.isArray(data) ? data : data.data || data.reports || [];
        const mapped = reportsArray.map((r) => ({
          id: r.report_ID || r.id,
          category: r.category,
          priority: 'Low',
          aiClass: r.confidence ? `${r.confidence}%` : '0%',
          status: r.status,
          location: r.location,
          time: r.dateTime || r.time || r.createdAt || new Date().toISOString(),
          reporter: r.citizenName || r.reporter,
          description: '',
        }));
        setReportsData(mapped);
        setFilteredReports(mapped);
      } catch (err) {
        console.error('Fetch Error:', err);
      }
    };
    fetchReports();
  }, []);

  // ─── Debounce Search ──────────────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearchText(filters.searchText), 300);
    return () => clearTimeout(timer);
  }, [filters.searchText]);

  // ─── Filter Logic ─────────────────────────────────────────────
  useEffect(() => {
    let result = [...reportsData];

    if (debouncedSearchText.trim()) {
      const s = debouncedSearchText.toLowerCase().trim();
      result = result.filter(
        (r) =>
          String(r.id || '').toLowerCase().includes(s) ||
          String(r.category || '').toLowerCase().includes(s) ||
          String(r.status || '').toLowerCase().includes(s) ||
          String(r.location || '').toLowerCase().includes(s) ||
          String(r.reporter || '').toLowerCase().includes(s)
      );
    }
    if (filters.category !== 'All')
      result = result.filter((r) => (r.category || '').toLowerCase() === filters.category.toLowerCase());
    if (filters.priority !== 'All')
      result = result.filter((r) => (r.priority || '').toLowerCase() === filters.priority.toLowerCase());
    if (filters.status !== 'All')
      result = result.filter((r) => (r.status || '').toLowerCase() === filters.status.toLowerCase());
    if (filters.location !== 'All')
      result = result.filter((r) => (r.location || '').toLowerCase().includes(filters.location.toLowerCase()));
    if (filters.dateRange !== 'All') {
      result = result.filter((r) => {
        if (!r.time) return false;
        let d = new Date(r.time);
        if (isNaN(d.getTime())) return true;
        const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
        const reportDay = new Date(d); reportDay.setHours(0, 0, 0, 0);
        const diff = Math.floor((todayStart - reportDay) / 86400000);
        if (filters.dateRange === 'Today') return diff === 0;
        if (filters.dateRange === 'Last 7 Days') return diff >= 0 && diff < 7;
        if (filters.dateRange === 'Last 30 Days') return diff >= 0 && diff < 30;
        return true;
      });
    }
    if (filters.aiConfidence !== 'All') {
      const min = parseInt(filters.aiConfidence);
      result = result.filter((r) => {
        const m = (r.aiClass || '').match(/(\d+)/);
        return m ? parseInt(m[1]) >= min : false;
      });
    }

    setFilteredReports(result);
  }, [filters, reportsData, debouncedSearchText]);

  // ─── Unique Locations ─────────────────────────────────────────
  const uniqueLocations = [...new Set(reportsData.map((r) => r.location).filter(Boolean))].sort();
  const locationOptions = ['All', ...uniqueLocations];

  // ─── Styles ───────────────────────────────────────────────────
  const getPriorityStyle = (p) =>
    ({ High: 'bg-red-600 text-white', Medium: 'bg-orange-500 text-white', Low: 'bg-green-500 text-white' }[p] ||
      'bg-gray-500 text-white');

  const getStatusStyle = (s) =>
    ({
      Pending: 'bg-yellow-400 text-gray-900',
      'In Progress': 'bg-cyan-500 text-white',
      Resolved: 'bg-green-500 text-white',
      Closed: 'bg-gray-500 text-white',
    }[s] || 'bg-gray-200 text-gray-800');

  // ─── Handlers ─────────────────────────────────────────────────
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setOpenFilterMenu(null);
  };

  const clearAllFilters = () =>
    setFilters({ dateRange: 'All', category: 'All', status: 'All', priority: 'All', aiConfidence: 'All', searchText: '', location: 'All' });

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/ReportsAuthority/GetAllReports`, { headers: getAuthHeaders() });
      const data = await res.json();
      const arr = Array.isArray(data) ? data : data.data || [];
      const mapped = arr.map((r) => ({
        id: r.report_ID, category: r.category, priority: 'Low',
        aiClass: r.confidence ? `${r.confidence}%` : '0%',
        time: r.dateTime || r.time || r.createdAt || new Date().toISOString(),
        status: r.status, location: r.location, reporter: r.citizenName, description: '',
      }));
      setReportsData(mapped);
      setFilteredReports(mapped);
      clearAllFilters();
    } catch (err) { console.log(err); }
    setLoading(false);
  };

  const handleSelectAll = (checked) =>
    setSelectedIds(checked ? filteredReports.map((r) => r.id) : []);

  const toggleSelectId = (id) =>
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleDeleteSelected = () => {
    setFilteredReports((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
    setSelectedIds([]);
    setIsMenuOpen(false);
  };

  // ─── Filter definitions ───────────────────────────────────────
  const filterDefs = [
    { label: 'Date Range', options: ['All', 'Today', 'Last 7 Days', 'Last 30 Days'], key: 'dateRange' },
    { label: 'Category', options: ['All', 'Fire', 'Accident', 'Medical', 'Infrastructure'], key: 'category' },
    { label: 'Status', options: ['All', 'Pending', 'In Progress', 'Resolved', 'Closed'], key: 'status' },
    { label: 'Priority', options: ['All', 'High', 'Medium', 'Low'], key: 'priority' },
    { label: 'Location', options: locationOptions, key: 'location' },
    { label: 'AI Confidence', options: ['All', '80', '85', '90', '95'], key: 'aiConfidence' },
  ];

  const hasActiveFilters = Object.entries(filters).some(([k, v]) => v !== 'All' && v !== '');

  // ─── Render ───────────────────────────────────────────────────
  return (
    <div className="w-full h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">

          {/* ── Header + Search ── */}
          <div className="flex flex-col gap-3 mb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-slate-900 dark:text-slate-50 text-2xl md:text-3xl font-bold tracking-tight">
                Incident Reports
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base font-normal mt-1">
                Manage and track all assigned incident reports.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-80 md:w-96 flex-shrink-0">
              <input
                type="text"
                placeholder="Search reports..."
                value={filters.searchText}
                onChange={(e) => setFilters((prev) => ({ ...prev, searchText: e.target.value }))}
                className="w-full h-10 md:h-11 px-4 pr-10 pl-10 rounded-lg bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400 text-lg">search</span>
              {filters.searchText && (
                <button
                  onClick={() => setFilters((prev) => ({ ...prev, searchText: '' }))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              )}
              {filters.searchText && (
                <div className="absolute left-0 top-12 z-10 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg text-xs text-blue-700 dark:text-blue-200 font-medium whitespace-nowrap">
                  Found: <span className="font-bold">{filteredReports.length}</span> result{filteredReports.length !== 1 ? 's' : ''}
                </div>
              )}
            </div>
          </div>

          {/* ── Filters Row ── */}
          {/* Mobile: toggle button */}
          <div className="flex items-center gap-2 mb-3 md:hidden">
            <button
              onClick={() => setShowMobileFilters((v) => !v)}
              className="flex items-center gap-2 h-9 px-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium"
            >
              <span className="material-symbols-outlined text-base">tune</span>
              Filters {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-blue-500 inline-block" />}
            </button>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 h-9 px-3 rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium"
              >
                <span className="material-symbols-outlined text-base">clear_all</span>
                Clear
              </button>
            )}
          </div>

          {/* Filters — hidden on mobile unless toggled */}
          <div className={`flex-wrap gap-3 mb-4 relative ${showMobileFilters ? 'flex' : 'hidden md:flex'}`}>
            {filterDefs.map((filter) => (
              <div key={filter.key} className="relative">
                <button
                  onClick={() => setOpenFilterMenu(openFilterMenu === filter.key ? null : filter.key)}
                  className="flex h-9 items-center gap-x-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  <p className="text-slate-700 dark:text-slate-300 text-sm font-medium">{filter.label}</p>
                  {filters[filter.key] !== 'All' && filters[filter.key] !== '' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  )}
                  <span className={`material-symbols-outlined text-slate-500 text-base transition-transform ${openFilterMenu === filter.key ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>

                {openFilterMenu === filter.key && (
                  <div className="absolute top-10 left-0 z-30 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-[11rem] max-h-60 overflow-y-auto">
                    <div className="py-2">
                      {filter.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleFilterChange(filter.key, opt)}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-700 ${filters[filter.key] === opt ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' : 'text-slate-700 dark:text-slate-300'}`}
                        >
                          {filter.key === 'aiConfidence' && opt !== 'All' ? `${opt}% or higher` : t.translateApiValue(opt)}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Clear Filters — desktop */}
            <button
              onClick={clearAllFilters}
              className="hidden md:flex h-9 items-center gap-x-2 rounded-lg bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-3 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-slate-700 dark:text-slate-300 text-sm font-medium"
            >
              <span className="material-symbols-outlined text-base">clear_all</span>
              Clear Filters
            </button>
          </div>

          {/* ── Active Filter Pills ── */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm text-slate-600 dark:text-slate-400 font-medium self-center">Active:</span>
              {filters.searchText && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200 text-xs rounded-full">
                  🔍 &ldquo;{filters.searchText}&rdquo;
                  <button onClick={() => setFilters((prev) => ({ ...prev, searchText: '' }))} className="hover:bg-blue-200 dark:hover:bg-blue-800/50 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.category !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 text-xs rounded-full">
                  Cat: {t.translateApiValue(filters.category)}
                  <button onClick={() => setFilters((prev) => ({ ...prev, category: 'All' }))} className="hover:bg-green-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.status !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 text-xs rounded-full">
                  Status: {t.translateApiValue(filters.status)}
                  <button onClick={() => setFilters((prev) => ({ ...prev, status: 'All' }))} className="hover:bg-yellow-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.priority !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 text-xs rounded-full">
                  Priority: {t.translateApiValue(filters.priority)}
                  <button onClick={() => setFilters((prev) => ({ ...prev, priority: 'All' }))} className="hover:bg-red-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.aiConfidence !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-200 text-xs rounded-full">
                  AI ≥ {filters.aiConfidence}%
                  <button onClick={() => setFilters((prev) => ({ ...prev, aiConfidence: 'All' }))} className="hover:bg-purple-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.location !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 text-xs rounded-full">
                  Location: {filters.location}
                  <button onClick={() => setFilters((prev) => ({ ...prev, location: 'All' }))} className="hover:bg-orange-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
              {filters.dateRange !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200 text-xs rounded-full">
                  Date: {filters.dateRange}
                  <button onClick={() => setFilters((prev) => ({ ...prev, dateRange: 'All' }))} className="hover:bg-indigo-200 rounded-full p-0.5">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </span>
              )}
            </div>
          )}

          {/* ── Toolbar ── */}
          <div className="flex justify-between items-center px-4 py-3 bg-white dark:bg-slate-900/50 rounded-t-lg border border-b-0 border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-slate-300"
                checked={selectedIds.length === filteredReports.length && filteredReports.length > 0}
                onChange={(e) => handleSelectAll(e.target.checked)}
              />
              <p className="text-sm text-slate-600 dark:text-slate-400">Select all ({selectedIds.length})</p>
            </div>
            <div className="flex gap-2 relative">
              <button
                onClick={handleRefresh}
                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
                title="Refresh"
              >
                <span className={`material-symbols-outlined ${loading ? 'animate-spin' : ''}`}>refresh</span>
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-all"
                title="More options"
              >
                <span className="material-symbols-outlined">more_vert</span>
              </button>

              {isMenuOpen && (
                <div className="absolute right-0 top-10 z-20 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-lg min-w-[11rem]">
                  <div className="py-2">
                    <button onClick={exportCSV} className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-base">download</span>
                      Export as CSV
                    </button>
                    <button onClick={handlePrint} className="w-full text-left px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm">
                      <span className="material-symbols-outlined text-base">print</span>
                      Print
                    </button>
                    {selectedIds.length > 0 && (
                      <>
                        <hr className="my-2 border-slate-200 dark:border-slate-700" />
                        <button onClick={handleDeleteSelected} className="w-full text-left px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-2 text-sm">
                          <span className="material-symbols-outlined text-base">delete</span>
                          Delete Selected ({selectedIds.length})
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ══════════════════════════════════════════════
              DESKTOP TABLE  (md and up)
          ══════════════════════════════════════════════ */}
          <div className="hidden md:block overflow-x-auto rounded-b-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
            <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
              <thead className="bg-slate-50 dark:bg-slate-800">
                <tr>
                  <th className="py-3.5 pl-4 pr-3 w-12 text-left" />
                  {['Report ID', 'Category', 'Priority', 'AI Classification', 'Status', 'Location', 'Date & Time', 'Reporter Info', 'Actions'].map((h) => (
                    <th key={h} className="px-3 py-3.5 text-left text-sm font-semibold text-slate-900 dark:text-slate-50 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredReports.length > 0 ? (
                  filteredReports.map((r) => (
                    <tr
                      key={r.id}
                      className={`hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors ${selectedIds.includes(r.id) ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
                      onClick={() => selectIncident({ id: r.id, type: r.type, location: r.location, time: r.time, status: r.status, description: r.description })}
                    >
                      <td className="py-4 pl-4 pr-3" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={selectedIds.includes(r.id)} onChange={() => toggleSelectId(r.id)} />
                      </td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">{r.id}</td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{t.translateApiValue(r.category)}</td>
                      <td className="px-3 py-4 text-sm">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getPriorityStyle(r.priority)}`}>
                          {t.translateApiValue(r.priority)}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{t.translateApiValue(r.aiClass)}</td>
                      <td className="px-3 py-4 text-sm">
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(r.status)}`}>
                          {t.translateApiValue(r.status)}
                        </span>
                      </td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 max-w-[200px] truncate">{r.location}</td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">{r.time}</td>
                      <td className="px-3 py-4 text-sm text-slate-500 dark:text-slate-400">{r.reporter}</td>
                      <td className="px-3 py-4 text-sm font-medium" onClick={(e) => e.stopPropagation()}>
                        <Link to={`/reports/${r.id}`} className="text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap">
                          View Details
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" className="px-3 py-12 text-center text-slate-500 dark:text-slate-400">
                      No reports found matching your filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* ══════════════════════════════════════════════
              MOBILE CARDS  (< md)
          ══════════════════════════════════════════════ */}
          <div className="md:hidden rounded-b-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 divide-y divide-slate-200 dark:divide-slate-800">
            {filteredReports.length > 0 ? (
              filteredReports.map((r) => (
                <div
                  key={r.id}
                  className={`p-4 flex flex-col gap-3 cursor-pointer transition-colors ${selectedIds.includes(r.id) ? 'bg-blue-50 dark:bg-blue-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                  onClick={() => selectIncident({ id: r.id, type: r.type, location: r.location, time: r.time, status: r.status, description: r.description })}
                >
                  {/* Top row: checkbox + ID + status + priority */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-slate-300 mt-0.5 flex-shrink-0"
                        checked={selectedIds.includes(r.id)}
                        onChange={() => toggleSelectId(r.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 break-all">#{r.id}</span>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${getPriorityStyle(r.priority)}`}>
                        {t.translateApiValue(r.priority)}
                      </span>
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold ${getStatusStyle(r.status)}`}>
                        {t.translateApiValue(r.status)}
                      </span>
                    </div>
                  </div>

                  {/* Info grid */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 uppercase tracking-wide font-medium">Category</span>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">{t.translateApiValue(r.category)}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 uppercase tracking-wide font-medium">AI Score</span>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">{t.translateApiValue(r.aiClass)}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 uppercase tracking-wide font-medium">Reporter</span>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">{r.reporter}</p>
                    </div>
                    <div>
                      <span className="text-slate-400 dark:text-slate-500 uppercase tracking-wide font-medium">Date & Time</span>
                      <p className="text-slate-700 dark:text-slate-300 mt-0.5">{r.time}</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="material-symbols-outlined text-sm flex-shrink-0 mt-0.5">location_on</span>
                    <span className="line-clamp-2">{r.location}</span>
                  </div>

                  {/* Action */}
                  <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
                    <Link
                      to={`/reports/${r.id}`}
                      className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-16 text-center text-slate-500 dark:text-slate-400 text-sm">
                No reports found matching your filters
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default IncidentReports;