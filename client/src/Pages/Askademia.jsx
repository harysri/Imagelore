// import React, { useState, useRef, useEffect } from "react";
// import { Send, Mic, Sparkles, Loader2 } from "lucide-react";

// const Askademia = () => {
//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([
//     //fetch full name from backend and show it in welcome message

//     {
//       type: "bot",
//       content: `Hello ! I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`,
//       time: new Date().toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true,
//       }),
//     },
//   ]);
//   const [isRecording, setIsRecording] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef(null);

//   // Auto-scroll to bottom when new messages arrive
//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   // Fetch profile to get full name and personalize the welcome message
//   useEffect(() => {
//     const fetchProfileName = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return; // not authenticated

//         const res = await fetch("http://localhost:5000/api/auth/profile", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) return;
//         const data = await res.json();
//         const person = data.Person || data.user || data;
//         const fullName = person?.fullName || person?.fullname || "";
//         if (!fullName) return;
//         const firstName = fullName.split(" ")[0];

//         setMessages((prev) => {
//           const copy = [...prev];
//           const timeStr = new Date().toLocaleTimeString([], {
//             hour: "2-digit",
//             minute: "2-digit",
//             hour12: true,
//           });

//           const personalized = `Hello  ${
//             firstName.charAt(0).toUpperCase() + firstName.slice(1)
//           },  I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`;

//           if (copy.length > 0 && copy[0].type === "bot") {
//             copy[0] = {
//               ...copy[0],
//               content: personalized,
//               time: copy[0].time || timeStr,
//             };
//           } else {
//             copy.unshift({ type: "bot", content: personalized, time: timeStr });
//           }

//           return copy;
//         });
//       } catch (err) {
//         console.error("Failed to fetch profile for Askademia welcome:", err);
//       }
//     };

//     fetchProfileName();
//   }, []);

//   const formatResponse = (text) => {
//     if (!text) return text;

//     // First, process tables before other formatting
//     let processedText = text;

//     // Enhanced table processing with better regex for various table formats
//     processedText = processedText.replace(
//       /(\|(?:[^|\r\n]+\|)+(?:\r?\n)?\|?[-: ]+[-|: ]*(?:\r?\n)?)((?:\|(?:[^|\r\n]+\|)+(?:\r?\n)?)+)/gs,
//       (match, headerSeparator, rows) => {
//         // Split into lines and clean
//         const lines = (headerSeparator + rows)
//           .split("\n")
//           .filter((line) => line.trim() && line.includes("|"))
//           .map((line) => line.trim());

//         if (lines.length < 2) return match; // Need at least header and separator

//         // Find header and separator lines
//         let headerLine = lines[0];
//         let separatorIndex = 1;

//         // Check if second line is a separator (contains --- or ===)
//         if (lines[1].match(/^[\s|:-]+$/)) {
//           separatorIndex = 1;
//         } else {
//           // No explicit separator line, use first line as header
//           headerLine = lines[0];
//         }

//         // Get data rows
//         const dataLines = lines.slice(separatorIndex + 1);

//         // Parse header cells (handle potential empty cells)
//         const headers = headerLine
//           .split("|")
//           .map((cell) => {
//             let content = cell.trim();
//             // Remove any asterisks used for formatting
//             content = content.replace(/\*\*/g, "").replace(/\*/g, "");
//             return content;
//           })
//           .filter((cell) => cell.length > 0);

//         // Parse data rows
//         const rowsData = dataLines.map((line) => {
//           return line
//             .split("|")
//             .map((cell) => {
//               let content = cell.trim();
//               // Format bold and italic text within cells
//               content = content
//                 .replace(
//                   /\*\*(.*?)\*\*/g,
//                   '<strong class="font-bold text-white">$1</strong>'
//                 )
//                 .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
//                 .replace(
//                   /`(.*?)`/g,
//                   '<code class="bg-black/50 px-1 py-0.5 rounded text-lg font-mono">$1</code>'
//                 );
//               return content;
//             })
//             .filter((cell, index) => index > 0 || cell.length > 0); // Keep first cell even if empty for alignment
//         });

//         // Build HTML table
//         let tableHtml =
//           '<div class="overflow-x-auto my-6 rounded-xl border border-white/20 shadow-2xl bg-black/20 backdrop-blur-sm"><table class="min-w-full divide-y divide-white/10"><thead><tr class="bg-gradient-to-r from-indigo-900/50 to-purple-900/50">';

//         // Add headers
//         headers.forEach((header, index) => {
//           const formattedHeader = header
//             .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
//             .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

//           tableHtml += `<th class="px-6 py-4 text-left text-sm font-bold text-indigo-200 uppercase tracking-wider border-r border-white/10 ${
//             index === headers.length - 1 ? "" : "border-r border-white/10"
//           }">${formattedHeader}</th>`;
//         });

//         tableHtml += '</tr></thead><tbody class="divide-y divide-white/5">';

//         // Add data rows
//         rowsData.forEach((row, rowIndex) => {
//           const rowClass =
//             rowIndex % 2 === 0 ? "bg-white/[0.02]" : "bg-black/[0.05]";
//           tableHtml += `<tr class="${rowClass} hover:bg-indigo-900/20 transition-all duration-200">`;

//           // Ensure row has same number of cells as headers
//           const paddedRow = [...row];
//           while (paddedRow.length < headers.length) {
//             paddedRow.push("");
//           }

//           paddedRow.forEach((cell, cellIndex) => {
//             const isFirstColumn = cellIndex === 0;
//             const cellClass = isFirstColumn
//               ? "px-6 py-4 text-sm font-semibold text-slate-100 border-r border-white/10 bg-white/5"
//               : "px-6 py-4 text-sm text-slate-300";

//             const cellContent = cell || '<span class="text-slate-500">—</span>';
//             tableHtml += `<td class="${cellClass}">${cellContent}</td>`;
//           });

//           tableHtml += "</tr>";
//         });

//         tableHtml += "</tbody></table></div>";
//         return tableHtml;
//       }
//     );

//     // Process simple table format (without separator line)
//     processedText = processedText.replace(/^(\|.+\|)\s*$/gm, (match) => {
//       // Skip if already processed as part of a larger table
//       if (match.includes("<table")) return match;

//       const lines = match
//         .split("\n")
//         .filter((line) => line.trim().startsWith("|"));
//       if (lines.length < 2) return match;

//       // Parse as simple table
//       const headers = lines[0]
//         .split("|")
//         .slice(1, -1)
//         .map((h) => h.trim());
//       const dataRows = lines.slice(1);

//       let tableHtml =
//         '<div class="overflow-x-auto my-4 rounded-lg border border-white/10"><table class="min-w-full"><thead><tr class="bg-indigo-900/30">';

//       headers.forEach((header) => {
//         tableHtml += `<th class="px-4 py-2 text-left text-sm font-medium text-indigo-200">${header}</th>`;
//       });

//       tableHtml += "</tr></thead><tbody>";

//       dataRows.forEach((row, rowIndex) => {
//         const cells = row
//           .split("|")
//           .slice(1, -1)
//           .map((c) => c.trim());
//         const rowClass = rowIndex % 2 === 0 ? "bg-white/5" : "bg-black/10";

//         tableHtml += `<tr class="${rowClass}">`;
//         cells.forEach((cell, cellIndex) => {
//           const cellContent = cell || "—";
//           tableHtml += `<td class="px-4 py-2 text-sm text-slate-300 ${
//             cellIndex === 0 ? "font-medium" : ""
//           }">${cellContent}</td>`;
//         });

//         // Fill missing cells
//         for (let i = cells.length; i < headers.length; i++) {
//           tableHtml += '<td class="px-4 py-2 text-sm text-slate-400">—</td>';
//         }

//         tableHtml += "</tr>";
//       });

//       tableHtml += "</tbody></table></div>";
//       return tableHtml;
//     });

//     // Now apply other formatting to the rest of the text
//     return (
//       processedText
//         // Bold text: **bold** to <strong>bold</strong>
//         .replace(
//           /\*\*(.*?)\*\*/g,
//           '<strong class="font-bold text-white">$1</strong>'
//         )
//         // Italic text: *italic* to <em>italic</em>
//         .replace(/\*(.*?)\*/g, '<em class="italic text-slate-200">$1</em>')
//         // Headers: # Header to <h2>Header</h2>
//         .replace(
//           /^#\s+(.*)$/gm,
//           '<h2 class="text-2xl font-bold mt-8 mb-4 pb-2 border-b border-white/10 text-indigo-300">$1</h2>'
//         )
//         // Headers: ## Header to <h3>Header</h3>
//         .replace(
//           /^##\s+(.*)$/gm,
//           '<h3 class="text-xl font-semibold mt-6 mb-3 text-purple-300">$1</h3>'
//         )
//         // Headers: ### Header to <h4>Header</h4>
//         .replace(
//           /^###\s+(.*)$/gm,
//           '<h4 class="text-lg font-medium mt-4 mb-2 text-slate-300">$1</h4>'
//         )
//         // Lists: - item or * item to <li>item</li>
//         .replace(/^[-*]\s+(.*)$/gm, (match, content) => {
//           const formatted = content
//             .replace(
//               /\*\*(.*?)\*\*/g,
//               '<strong class="font-bold text-white">$1</strong>'
//             )
//             .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
//           return `<li class="ml-6 mb-2 text-slate-200">${formatted}</li>`;
//         })
//         // Numbered lists: 1. item to <li>item</li>
//         .replace(/^(\d+)\.\s+(.*)$/gm, (match, num, content) => {
//           const formatted = content
//             .replace(
//               /\*\*(.*?)\*\*/g,
//               '<strong class="font-bold text-white">$1</strong>'
//             )
//             .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
//           return `<li class="ml-6 mb-2 text-slate-200"><span class="text-indigo-400 font-bold">${num}.</span> ${formatted}</li>`;
//         })
//         // Multiple newlines to proper spacing
//         .replace(
//           /\n\s*\n/g,
//           '</p><p class="mt-4 leading-relaxed text-slate-300">'
//         )
//         // Single newlines to line breaks
//         .replace(/\n/g, "<br />")
//         // Wrap lines in paragraphs if not already in other elements
//         .replace(
//           /^((?!<[a-z][^>]*>).*)$/gm,
//           '<p class="leading-relaxed text-slate-300 mb-3">$1</p>'
//         )
//         // Clean up any empty paragraphs
//         .replace(/<p[^>]*><\/p>/g, "")
//         // Add proper list wrapping
//         .replace(
//           /(<li[^>]*>.*<\/li>)/gs,
//           '<ul class="my-4 space-y-1 pl-2">$1</ul>'
//         )
//         // Fix nested list wrapping
//         .replace(/<\/ul>\s*<ul[^>]*>/g, "")
//         // Inline code: `code` to <code>code</code>
//         .replace(
//           /`([^`]+)`/g,
//           '<code class="bg-black/60 px-2 py-1 rounded text-sm font-mono text-indigo-200 border border-white/10">$1</code>'
//         )
//         // Multi-line code blocks
//         .replace(
//           /```(\w*)\n([\s\S]*?)\n```/g,
//           '<div class="my-6 rounded-lg bg-black/40 border border-white/10 overflow-hidden"><div class="px-4 py-2 bg-black/60 border-b border-white/10 text-xs font-mono text-slate-400">$1</div><pre class="p-4 overflow-x-auto"><code class="text-sm font-mono text-slate-200 leading-relaxed">$2</code></pre></div>'
//         )
//         // Blockquotes
//         .replace(
//           /^>\s+(.*)$/gm,
//           '<blockquote class="border-l-4 border-indigo-500 pl-4 py-3 my-4 bg-indigo-900/10 text-slate-300 italic rounded-r">$1</blockquote>'
//         )
//         // Links
//         .replace(
//           /\[([^\]]+)\]\(([^)]+)\)/g,
//           '<a href="$2" class="text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors duration-200" target="_blank" rel="noopener noreferrer">$1</a>'
//         )
//         // Horizontal rules
//         .replace(
//           /^\s*[-*_]{3,}\s*$/gm,
//           '<hr class="my-8 border-t border-white/10" />'
//         )
//     );
//   };

//   // API Integration Function - Send to Backend (kimi chat model)
//   // const sendMessageToAPI = async (userMessage) => {
//   //   setIsLoading(true);

//   //   try {
//   //     const response = await fetch("http://localhost:5000/api/askbot/chat", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({
//   //         message: userMessage,
//   //         model: "moonshotai/Kimi-K2-Thinking:together",
//   //         conversationHistory: messages
//   //           .filter((msg) => msg.type !== "bot" || messages.indexOf(msg) === 0)
//   //           .slice(-5),
//   //         max_tokens: 700,
//   //         temperature: 0.7,
//   //       }),
//   //     });

//   //     if (!response.ok) {
//   //       throw new Error("Failed to get response from server");
//   //     }

//   //     const data = await response.json();

//   //     // Format the response with enhanced formatting
//   //     const formattedContent = formatResponse(data.response);

//   //     const botResponse = {
//   //       type: "bot",
//   //       content:
//   //         formattedContent ||
//   //         "I apologize, but I couldn't generate a proper response. Please try again.",
//   //       rawContent: data.response,
//   //       time: new Date().toLocaleTimeString("en-US", {
//   //         hour: "2-digit",
//   //         minute: "2-digit",
//   //         hour12: true,
//   //       }),
//   //       usage: data.usage,
//   //     };

//   //     setMessages((prev) => [...prev, botResponse]);
//   //   } catch (error) {
//   //     console.error("Error sending message:", error);

//   //     const errorResponse = {
//   //       type: "bot",
//   //       content:
//   //         "Sorry, I'm having trouble connecting. Please check your connection and try again.",
//   //       time: new Date().toLocaleTimeString("en-US", {
//   //         hour: "2-digit",
//   //         minute: "2-digit",
//   //         hour12: true,
//   //       }),
//   //     };

//   //     setMessages((prev) => [...prev, errorResponse]);
//   //   } finally {
//   //     setIsLoading(false);
//   //   }
//   // };

//   // API Integration Function - Send to Backend (Gemini 2.5 Flash)
//   const sendMessageToAPI = async (userMessage) => {
//     setIsLoading(true);

//     try {
//       const response = await fetch("http://localhost:5000/api/askbot/chat", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: userMessage,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to get response from server");
//       }

//       const data = await response.json();

//       // Format Gemini response (markdown → HTML)
//       const formattedContent = formatResponse(data.response);

//       const botResponse = {
//         type: "bot",
//         content:
//           formattedContent ||
//           "I apologize, but I couldn't generate a proper response. Please try again.",
//         rawContent: data.response,
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//         usage: data.usage || null,
//       };

//       setMessages((prev) => [...prev, botResponse]);
//     } catch (error) {
//       console.error("Error sending message:", error);

//       const errorResponse = {
//         type: "bot",
//         content:
//           "Sorry, I'm having trouble connecting. Please try again in a moment.",
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//       };

//       setMessages((prev) => [...prev, errorResponse]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSend = async () => {
//     if (message.trim() && !isLoading) {
//       const userMessage = message.trim();
//       const newMessage = {
//         type: "user",
//         content: userMessage,
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//       };

//       setMessages((prev) => [...prev, newMessage]);
//       setMessage("");

//       await sendMessageToAPI(userMessage);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   const toggleRecording = () => {
//     setIsRecording(!isRecording);
//   };

//   // Message component with HTML content
//   const MessageContent = ({ content, type }) => {
//     if (type === "user") {
//       return (
//         <p className="text-lg leading-relaxed whitespace-pre-wrap">{content}</p>
//       );
//     }

//     return (
//       <div
//         className="text-lg leading-relaxed prose prose-invert prose-sm max-w-none"
//         dangerouslySetInnerHTML={{ __html: content }}
//       />
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 relative overflow-hidden">
//       {/* Animated Background Effects */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[120px] animate-pulse" />
//         <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] animate-pulse delay-700" />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[150px]" />
//       </div>

//       {/* Main Container */}
//       <div className="relative z-10 h-screen flex flex-col p-6">
//         {/* Header with Logo */}
//         <div className="mb-6">
//           <div className="flex items-center justify-center">
//             <div className="relative group">
//               <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-8 py-4 shadow-2xl hover:shadow-indigo-500/20 transition-all duration-300">
//                 <div className="flex items-center space-x-4">
//                   <div className="relative">
//                     <svg
//                       width="60"
//                       height="60"
//                       viewBox="0 0 60 60"
//                       className="drop-shadow-lg"
//                     >
//                       <ellipse
//                         cx="30"
//                         cy="35"
//                         rx="20"
//                         ry="22"
//                         fill="#818cf8"
//                         opacity="0.9"
//                       />
//                       <circle cx="22" cy="28" r="6" fill="white" />
//                       <circle cx="38" cy="28" r="6" fill="white" />
//                       <circle cx="22" cy="28" r="3" fill="#1e1b4b" />
//                       <circle cx="38" cy="28" r="3" fill="#1e1b4b" />
//                       <polygon points="30,32 27,36 33,36" fill="#f59e0b" />
//                       <rect
//                         x="15"
//                         y="15"
//                         width="30"
//                         height="8"
//                         fill="#4f46e5"
//                         rx="2"
//                       />
//                       <polygon
//                         points="30,10 45,15 30,18 15,15"
//                         fill="#6366f1"
//                       />
//                       <line
//                         x1="45"
//                         y1="15"
//                         x2="50"
//                         y2="20"
//                         stroke="#fbbf24"
//                         strokeWidth="2"
//                       />
//                       <circle cx="50" cy="22" r="2" fill="#fbbf24" />
//                       <circle
//                         cx="48"
//                         cy="42"
//                         r="8"
//                         fill="#a78bfa"
//                         opacity="0.8"
//                       />
//                       <polygon
//                         points="44,46 40,50 42,46"
//                         fill="#a78bfa"
//                         opacity="0.8"
//                       />
//                       <text
//                         x="45"
//                         y="45"
//                         fontSize="8"
//                         fill="white"
//                         fontWeight="bold"
//                       >
//                         ?
//                       </text>
//                     </svg>
//                   </div>
//                   <div>
//                     <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
//                       Askademia
//                     </h1>
//                     <p className="text-indigo-200/70 text-sm font-medium flex items-center">
//                       <Sparkles className="w-3 h-3 mr-1" />
//                       Your AI Academic Companion
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Chat Messages Container */}
//         <div className="flex-1 overflow-hidden mb-6">
//           <div className="h-full bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-6 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-500/50 scrollbar-track-transparent">
//             <div className="space-y-4">
//               {messages.map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`flex ${
//                     msg.type === "user" ? "justify-end" : "justify-start"
//                   } animate-fadeIn`}
//                 >
//                   <div
//                     className={`max-w-[80%] rounded-2xl px-5 py-3 ${
//                       msg.type === "user"
//                         ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30"
//                         : "bg-white/10 backdrop-blur-xl border border-white/20 text-slate-100"
//                     }`}
//                   >
//                     <MessageContent content={msg.content} type={msg.type} />
//                     <p
//                       className={`text-xs mt-2 ${
//                         msg.type === "user"
//                           ? "text-indigo-200"
//                           : "text-slate-400"
//                       }`}
//                     >
//                       {msg.time}
//                     </p>
//                   </div>
//                 </div>
//               ))}

//               {isLoading && (
//                 <div className="flex justify-start animate-fadeIn">
//                   <div className="bg-white/10 backdrop-blur-xl border border-white/20 text-slate-100 rounded-2xl px-5 py-3">
//                     <div className="flex items-center space-x-3">
//                       <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
//                       {/* Single-line status message that changes sequentially */}
//                       <div className="relative h-7 w-48 overflow-hidden">
//                         <div className="absolute top-0 left-0 w-full">
//                           <span className="text-lg font-medium status-line line-1">
//                             Thinking...
//                           </span>
//                           <span className="text-lg font-medium status-line line-2">
//                             Generating...
//                           </span>
//                           <span className="text-lg font-medium status-line line-3">
//                             Ready..
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Scoped styles to animate the three lines in sequence in a single line */}
//                   <style jsx>{`
//                     .status-line {
//                       position: absolute;
//                       left: 0;
//                       width: 100%;
//                       opacity: 0;
//                       transform: translateY(-20px);
//                       transition: all 0.5s ease-in-out;
//                     }

//                     .line-1 {
//                       animation: showLine1 4.5s ease-in-out forwards;
//                     }

//                     .line-2 {
//                       animation: showLine2 4.5s ease-in-out forwards;
//                     }

//                     .line-3 {
//                       animation: showLine3 4.5s ease-in-out forwards;
//                     }

//                     @keyframes showLine1 {
//                       0% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                       33% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                       34% {
//                         opacity: 0;
//                         transform: translateY(20px);
//                       }
//                       100% {
//                         opacity: 0;
//                         transform: translateY(20px);
//                       }
//                     }

//                     @keyframes showLine2 {
//                       0% {
//                         opacity: 0;
//                         transform: translateY(-20px);
//                       }
//                       33% {
//                         opacity: 0;
//                         transform: translateY(-20px);
//                       }
//                       34% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                       66% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                       67% {
//                         opacity: 0;
//                         transform: translateY(20px);
//                       }
//                       100% {
//                         opacity: 0;
//                         transform: translateY(20px);
//                       }
//                     }

//                     @keyframes showLine3 {
//                       0% {
//                         opacity: 0;
//                         transform: translateY(-20px);
//                       }
//                       66% {
//                         opacity: 0;
//                         transform: translateY(-20px);
//                       }
//                       67% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                       100% {
//                         opacity: 1;
//                         transform: translateY(0);
//                       }
//                     }
//                   `}</style>
//                 </div>
//               )}

//               <div ref={messagesEndRef} />
//             </div>
//           </div>
//         </div>

//         {/* Input Container */}
//         <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-4">
//           <div className="flex items-end space-x-3">
//             <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4 focus-within:border-indigo-400/50 transition-all duration-300">
//               <textarea
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}
//                 onKeyPress={handleKeyPress}
//                 placeholder="Ask me about Math, Science, or History..."
//                 className="w-full bg-transparent text-white placeholder-slate-400 outline-none resize-none max-h-32 scrollbar-thin scrollbar-thumb-indigo-500/50 scrollbar-track-transparent text-xl"
//                 rows="1"
//                 style={{
//                   minHeight: "24px",
//                   maxHeight: "120px",
//                 }}
//               />
//             </div>

//             <button
//               onClick={toggleRecording}
//               className={`group relative p-4 rounded-2xl transition-all duration-300 shadow-lg ${
//                 isRecording
//                   ? "bg-gradient-to-r from-red-500 to-pink-500 shadow-red-500/30 animate-pulse"
//                   : "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 shadow-purple-500/30"
//               }`}
//             >
//               <Mic
//                 className={`w-6 h-6 text-white ${
//                   isRecording ? "animate-bounce" : ""
//                 }`}
//               />
//               <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 {isRecording ? "Recording..." : "Voice input"}
//               </span>
//             </button>

//             <button
//               onClick={handleSend}
//               disabled={!message.trim() || isLoading}
//               className={`group relative p-4 rounded-2xl transition-all duration-300 shadow-lg ${
//                 message.trim() && !isLoading
//                   ? "bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 shadow-indigo-500/30 hover:scale-105"
//                   : "bg-slate-700/50 cursor-not-allowed opacity-50"
//               }`}
//             >
//               {isLoading ? (
//                 <Loader2 className="w-6 h-6 text-white animate-spin" />
//               ) : (
//                 <Send className="w-6 h-6 text-white" />
//               )}
//               <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                 {isLoading ? "Processing..." : "Send message"}
//               </span>
//             </button>
//           </div>

//           {/* Quick Actions */}
//           <div className="flex flex-wrap gap-2 mt-4">
//             <button
//               onClick={() => setMessage("Explain photosynthesis")}
//               className="px-4 py-2 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-full text-sm text-slate-300 hover:text-white transition-all duration-200 hover:scale-105"
//             >
//               🌱 Photosynthesis
//             </button>
//             <button
//               onClick={() => setMessage("Solve: x² + 5x + 6 = 0")}
//               className="px-4 py-2 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-full text-sm text-slate-300 hover:text-white transition-all duration-200 hover:scale-105"
//             >
//               📐 Quadratic Equation
//             </button>
//             <button
//               onClick={() => setMessage("Summarize World War II")}
//               className="px-4 py-2 bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/10 rounded-full text-sm text-slate-300 hover:text-white transition-all duration-200 hover:scale-105"
//             >
//               🏛️ World War II
//             </button>
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out;
//         }

//         .delay-700 {
//           animation-delay: 700ms;
//         }

//         .scrollbar-thin::-webkit-scrollbar {
//           width: 6px;
//         }

//         .scrollbar-thumb-indigo-500\/50::-webkit-scrollbar-thumb {
//           background-color: rgba(99, 102, 241, 0.5);
//           border-radius: 3px;
//         }

//         .scrollbar-track-transparent::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         /* Custom prose styles for formatted content */
//         .prose-invert strong {
//           color: white;
//           font-weight: 600;
//         }

//         .prose-invert em {
//           color: #e2e8f0;
//           font-style: italic;
//         }

//         .prose-invert h3 {
//           margin-top: 1rem;
//           margin-bottom: 0.5rem;
//         }

//         .prose-invert ul {
//           margin: 0.5rem 0;
//         }

//         .prose-invert li {
//           margin-bottom: 0.25rem;
//         }

//         .prose-invert code {
//           background: rgba(0, 0, 0, 0.7);
//           padding: 0.125rem 0.25rem;
//           border-radius: 0.25rem;
//           font-size: 0.875rem;
//           font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
//             monospace;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Askademia;

//new ui dark

// import React, { useState, useRef, useEffect } from "react";
// import {
//   Send,
//   Mic,
//   Sparkles,
//   Loader2,
//   Bot,
//   User,
//   ArrowRight,
//   Clock,
// } from "lucide-react";

// const Askademia = () => {
//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([
//     {
//       type: "bot",
//       content: `Hello! I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`,
//       time: new Date().toLocaleTimeString([], {
//         hour: "2-digit",
//         minute: "2-digit",
//         hour12: true,
//       }),
//     },
//   ]);
//   const [isRecording, setIsRecording] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const messagesEndRef = useRef(null);
//   const inputRef = useRef(null);

//   // Auto-scroll to bottom when new messages arrive
//   const scrollToBottom = () => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [messages]);

//   // Fetch profile to get full name and personalize the welcome message
//   useEffect(() => {
//     const fetchProfileName = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await fetch("http://localhost:5000/api/auth/profile", {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (!res.ok) return;
//         const data = await res.json();
//         const person = data.Person || data.user || data;
//         const fullName = person?.fullName || person?.fullname || "";
//         if (!fullName) return;
//         const firstName = fullName.split(" ")[0];

//         setMessages((prev) => {
//           const copy = [...prev];
//           const timeStr = new Date().toLocaleTimeString([], {
//             hour: "2-digit",
//             minute: "2-digit",
//             hour12: true,
//           });

//           const personalized = `Hello ${firstName.charAt(0).toUpperCase() + firstName.slice(1)}, I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`;

//           if (copy.length > 0 && copy[0].type === "bot") {
//             copy[0] = {
//               ...copy[0],
//               content: personalized,
//               time: copy[0].time || timeStr,
//             };
//           } else {
//             copy.unshift({ type: "bot", content: personalized, time: timeStr });
//           }

//           return copy;
//         });
//       } catch (err) {
//         console.error("Failed to fetch profile for Askademia welcome:", err);
//       }
//     };

//     fetchProfileName();
//   }, []);

//   const formatResponse = (text) => {
//     if (!text) return text;

//     let processedText = text;

//     // Enhanced table processing
//     processedText = processedText.replace(
//       /(\|(?:[^|\r\n]+\|)+(?:\r?\n)?\|?[-: ]+[-|: ]*(?:\r?\n)?)((?:\|(?:[^|\r\n]+\|)+(?:\r?\n)?)+)/gs,
//       (match, headerSeparator, rows) => {
//         const lines = (headerSeparator + rows)
//           .split("\n")
//           .filter((line) => line.trim() && line.includes("|"))
//           .map((line) => line.trim());

//         if (lines.length < 2) return match;

//         let headerLine = lines[0];
//         let separatorIndex = 1;

//         if (lines[1].match(/^[\s|:-]+$/)) {
//           separatorIndex = 1;
//         }

//         const dataLines = lines.slice(separatorIndex + 1);

//         const headers = headerLine
//           .split("|")
//           .map((cell) => {
//             let content = cell.trim();
//             content = content.replace(/\*\*/g, "").replace(/\*/g, "");
//             return content;
//           })
//           .filter((cell) => cell.length > 0);

//         const rowsData = dataLines.map((line) => {
//           return line
//             .split("|")
//             .map((cell) => {
//               let content = cell.trim();
//               content = content
//                 .replace(
//                   /\*\*(.*?)\*\*/g,
//                   '<strong class="font-bold text-zinc-100">$1</strong>',
//                 )
//                 .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
//                 .replace(
//                   /`(.*?)`/g,
//                   '<code class="bg-zinc-800/80 px-1.5 py-0.5 rounded text-sm font-mono text-emerald-400 border border-zinc-700/50">$1</code>',
//                 );
//               return content;
//             })
//             .filter((cell, index) => index > 0 || cell.length > 0);
//         });

//         let tableHtml =
//           '<div class="overflow-x-auto my-6 rounded-xl border border-zinc-700/50 shadow-2xl bg-zinc-900/40 backdrop-blur-sm"><table class="min-w-full divide-y divide-zinc-800/50"><thead><tr class="bg-gradient-to-r from-zinc-800/80 to-zinc-900/80">';

//         headers.forEach((header, index) => {
//           const formattedHeader = header
//             .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
//             .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

//           tableHtml += `<th class="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider ${index === headers.length - 1 ? "" : "border-r border-zinc-800/50"}">${formattedHeader}</th>`;
//         });

//         tableHtml += '</tr></thead><tbody class="divide-y divide-zinc-800/30">';

//         rowsData.forEach((row, rowIndex) => {
//           const rowClass =
//             rowIndex % 2 === 0 ? "bg-zinc-800/20" : "bg-zinc-900/20";
//           tableHtml += `<tr class="${rowClass} hover:bg-zinc-800/40 transition-colors duration-200">`;

//           const paddedRow = [...row];
//           while (paddedRow.length < headers.length) {
//             paddedRow.push("");
//           }

//           paddedRow.forEach((cell, cellIndex) => {
//             const isFirstColumn = cellIndex === 0;
//             const cellClass = isFirstColumn
//               ? "px-6 py-4 text-sm font-medium text-zinc-200 border-r border-zinc-800/50 bg-zinc-800/10"
//               : "px-6 py-4 text-sm text-zinc-400";

//             const cellContent = cell || '<span class="text-zinc-600">—</span>';
//             tableHtml += `<td class="${cellClass}">${cellContent}</td>`;
//           });

//           tableHtml += "</tr>";
//         });

//         tableHtml += "</tbody></table></div>";
//         return tableHtml;
//       },
//     );

//     processedText = processedText.replace(/^(\|.+\|)\s*$/gm, (match) => {
//       if (match.includes("<table")) return match;

//       const lines = match
//         .split("\n")
//         .filter((line) => line.trim().startsWith("|"));
//       if (lines.length < 2) return match;

//       const headers = lines[0]
//         .split("|")
//         .slice(1, -1)
//         .map((h) => h.trim());
//       const dataRows = lines.slice(1);

//       let tableHtml =
//         '<div class="overflow-x-auto my-4 rounded-lg border border-zinc-800"><table class="min-w-full"><thead><tr class="bg-zinc-800/50">';

//       headers.forEach((header) => {
//         tableHtml += `<th class="px-4 py-2 text-left text-xs font-medium text-zinc-400">${header}</th>`;
//       });

//       tableHtml += "</tr></thead><tbody>";

//       dataRows.forEach((row, rowIndex) => {
//         const cells = row
//           .split("|")
//           .slice(1, -1)
//           .map((c) => c.trim());
//         const rowClass =
//           rowIndex % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-800/20";

//         tableHtml += `<tr class="${rowClass}">`;
//         cells.forEach((cell, cellIndex) => {
//           const cellContent = cell || "—";
//           tableHtml += `<td class="px-4 py-2 text-sm text-zinc-400 ${cellIndex === 0 ? "font-medium text-zinc-300" : ""}">${cellContent}</td>`;
//         });

//         for (let i = cells.length; i < headers.length; i++) {
//           tableHtml += '<td class="px-4 py-2 text-sm text-zinc-600">—</td>';
//         }

//         tableHtml += "</tr>";
//       });

//       tableHtml += "</tbody></table></div>";
//       return tableHtml;
//     });

//     return processedText
//       .replace(
//         /\*\*(.*?)\*\*/g,
//         '<strong class="font-bold text-zinc-100">$1</strong>',
//       )
//       .replace(/\*(.*?)\*/g, '<em class="italic text-zinc-300">$1</em>')
//       .replace(
//         /^#\s+(.*)$/gm,
//         '<h2 class="text-2xl font-bold mt-8 mb-4 pb-2 border-b border-zinc-800 text-zinc-100">$1</h2>',
//       )
//       .replace(
//         /^##\s+(.*)$/gm,
//         '<h3 class="text-xl font-semibold mt-6 mb-3 text-zinc-200">$1</h3>',
//       )
//       .replace(
//         /^###\s+(.*)$/gm,
//         '<h4 class="text-lg font-medium mt-4 mb-2 text-zinc-300">$1</h4>',
//       )
//       .replace(/^[-*]\s+(.*)$/gm, (match, content) => {
//         const formatted = content
//           .replace(
//             /\*\*(.*?)\*\*/g,
//             '<strong class="font-bold text-zinc-100">$1</strong>',
//           )
//           .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
//         return `<li class="ml-6 mb-2 text-zinc-300">${formatted}</li>`;
//       })
//       .replace(/^(\d+)\.\s+(.*)$/gm, (match, num, content) => {
//         const formatted = content
//           .replace(
//             /\*\*(.*?)\*\*/g,
//             '<strong class="font-bold text-zinc-100">$1</strong>',
//           )
//           .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
//         return `<li class="ml-6 mb-2 text-zinc-300"><span class="text-emerald-400 font-bold">${num}.</span> ${formatted}</li>`;
//       })
//       .replace(/\n\s*\n/g, '</p><p class="mt-4 leading-relaxed text-zinc-400">')
//       .replace(/\n/g, "<br />")
//       .replace(
//         /^((?!<[a-z][^>]*>).*)$/gm,
//         '<p class="leading-relaxed text-zinc-400 mb-3">$1</p>',
//       )
//       .replace(/<p[^>]*><\/p>/g, "")
//       .replace(
//         /(<li[^>]*>.*<\/li>)/gs,
//         '<ul class="my-4 space-y-1 pl-2">$1</ul>',
//       )
//       .replace(/<\/ul>\s*<ul[^>]*>/g, "")
//       .replace(
//         /`([^`]+)`/g,
//         '<code class="bg-zinc-800/80 px-2 py-1 rounded text-sm font-mono text-emerald-400 border border-zinc-700/50">$1</code>',
//       )
//       .replace(
//         /```(\w*)\n([\s\S]*?)\n```/g,
//         '<div class="my-6 rounded-xl bg-zinc-900/80 border border-zinc-800 overflow-hidden"><div class="px-4 py-2 bg-zinc-950/80 border-b border-zinc-800 text-xs font-mono text-zinc-500 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-zinc-700"></span>$1</div><pre class="p-4 overflow-x-auto"><code class="text-sm font-mono text-zinc-300 leading-relaxed">$2</code></pre></div>',
//       )
//       .replace(
//         /^>\s+(.*)$/gm,
//         '<blockquote class="border-l-2 border-emerald-500/50 pl-4 py-3 my-4 bg-zinc-900/30 text-zinc-400 italic rounded-r-lg">$1</blockquote>',
//       )
//       .replace(
//         /\[([^\]]+)\]\(([^)]+)\)/g,
//         '<a href="$2" class="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 decoration-emerald-500/30 hover:decoration-emerald-500 transition-all duration-200" target="_blank" rel="noopener noreferrer">$1</a>',
//       )
//       .replace(
//         /^\s*[-*_]{3,}\s*$/gm,
//         '<hr class="my-8 border-t border-zinc-800" />',
//       );
//   };

//   const sendMessageToAPI = async (userMessage) => {
//     setIsLoading(true);

//     try {
//       const response = await fetch("http://localhost:5000/api/askbot/chat", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           message: userMessage,
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to get response from server");
//       }

//       const data = await response.json();

//       const formattedContent = formatResponse(data.response);

//       const botResponse = {
//         type: "bot",
//         content:
//           formattedContent ||
//           "I apologize, but I couldn't generate a proper response. Please try again.",
//         rawContent: data.response,
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//         usage: data.usage || null,
//       };

//       setMessages((prev) => [...prev, botResponse]);
//     } catch (error) {
//       console.error("Error sending message:", error);

//       const errorResponse = {
//         type: "bot",
//         content:
//           "Sorry, I'm having trouble connecting. Please try again in a moment.",
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//       };

//       setMessages((prev) => [...prev, errorResponse]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSend = async () => {
//     if (message.trim() && !isLoading) {
//       const userMessage = message.trim();
//       const newMessage = {
//         type: "user",
//         content: userMessage,
//         time: new Date().toLocaleTimeString("en-US", {
//           hour: "2-digit",
//           minute: "2-digit",
//           hour12: true,
//         }),
//       };

//       setMessages((prev) => [...prev, newMessage]);
//       setMessage("");

//       await sendMessageToAPI(userMessage);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   const toggleRecording = () => {
//     setIsRecording(!isRecording);
//   };

//   const MessageContent = ({ content, type }) => {
//     if (type === "user") {
//       return (
//         <p className="text-base leading-relaxed whitespace-pre-wrap text-white">
//           {content}
//         </p>
//       );
//     }

//     return (
//       <div
//         className="text-base leading-relaxed prose prose-invert prose-zinc max-w-none prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-strong:text-zinc-100 prose-code:text-emerald-400"
//         dangerouslySetInnerHTML={{ __html: content }}
//       />
//     );
//   };

//   // Suggested prompts
//   const suggestions = [
//     { icon: "🌱", text: "Explain photosynthesis", label: "Biology" },
//     { icon: "📐", text: "Solve: x² + 5x + 6 = 0", label: "Math" },
//     { icon: "🏛️", text: "Summarize World War II", label: "History" },
//     { icon: "⚛️", text: "What is quantum entanglement?", label: "Physics" },
//   ];

//   return (
//     <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden flex flex-col">
//       {/* Ambient Background */}
//       <div className="fixed inset-0 pointer-events-none">
//         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
//         <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px] animate-pulse delay-1000" />
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-800/20 rounded-full blur-[150px]" />

//         {/* Grid Pattern */}
//         <div
//           className="absolute inset-0 opacity-[0.02]"
//           style={{
//             backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
//             backgroundSize: "40px 40px",
//           }}
//         />
//       </div>

//       {/* Header */}
//       <header className="relative z-20 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
//         <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-3">
//             <div className="relative">
//               <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-zinc-800 flex items-center justify-center">
//                 <Bot className="w-5 h-5 text-emerald-400" />
//               </div>
//               <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-950 animate-pulse" />
//             </div>
//             <div>
//               <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">
//                 Askademia
//               </h1>
//               <p className="text-xs text-zinc-500 flex items-center gap-1">
//                 <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
//                 AI Academic Companion
//               </p>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 text-xs text-zinc-600 bg-zinc-900/50 px-3 py-1.5 rounded-full border border-zinc-800">
//             <Clock className="w-3 h-3" />
//             <span>
//               {new Date().toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "numeric",
//               })}
//             </span>
//           </div>
//         </div>
//       </header>

//       {/* Main Chat Area */}
//       <main className="flex-1 relative z-10 overflow-hidden flex flex-col max-w-5xl mx-auto w-full px-6">
//         {/* Messages Container */}
//         <div className="flex-1 overflow-y-auto py-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
//           {messages.map((msg, index) => (
//             <div
//               key={index}
//               className={`flex gap-4 ${msg.type === "user" ? "flex-row-reverse" : ""} animate-in slide-in-from-bottom-2 duration-300`}
//               style={{ animationDelay: `${index * 50}ms` }}
//             >
//               {/* Avatar */}
//               <div
//                 className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
//                   msg.type === "user"
//                     ? "bg-zinc-800 border border-zinc-700"
//                     : "bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-emerald-500/20"
//                 }`}
//               >
//                 {msg.type === "user" ? (
//                   <User className="w-4 h-4 text-zinc-400" />
//                 ) : (
//                   <Sparkles className="w-4 h-4 text-emerald-400" />
//                 )}
//               </div>

//               {/* Message Bubble */}
//               <div
//                 className={`flex-1 max-w-[85%] space-y-1 ${
//                   msg.type === "user" ? "items-end" : "items-start"
//                 }`}
//               >
//                 <div
//                   className={`relative group rounded-2xl px-5 py-3.5 ${
//                     msg.type === "user"
//                       ? "bg-zinc-800 border border-zinc-700/50 text-white shadow-sm"
//                       : "bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm"
//                   }`}
//                 >
//                   <MessageContent content={msg.content} type={msg.type} />

//                   {/* Hover Actions */}
//                   <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <button className="p-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-500 hover:text-zinc-300">
//                       <Clock className="w-3 h-3" />
//                     </button>
//                   </div>
//                 </div>

//                 <span className="text-[10px] text-zinc-600 px-1">
//                   {msg.time}
//                 </span>
//               </div>
//             </div>
//           ))}

//           {/* Loading State */}
//           {isLoading && (
//             <div className="flex gap-4 animate-in slide-in-from-bottom-2">
//               <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-emerald-500/20 flex items-center justify-center">
//                 <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
//               </div>
//               <div className="flex-1 max-w-[85%]">
//                 <div className="bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm rounded-2xl px-5 py-4">
//                   <div className="flex items-center gap-3">
//                     <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
//                     <div className="flex gap-1">
//                       <span
//                         className="w-2 h-2 rounded-full bg-zinc-700 animate-bounce"
//                         style={{ animationDelay: "0ms" }}
//                       />
//                       <span
//                         className="w-2 h-2 rounded-full bg-zinc-700 animate-bounce"
//                         style={{ animationDelay: "150ms" }}
//                       />
//                       <span
//                         className="w-2 h-2 rounded-full bg-zinc-700 animate-bounce"
//                         style={{ animationDelay: "300ms" }}
//                       />
//                     </div>
//                     <span className="text-sm text-zinc-500">Thinking...</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           )}

//           <div ref={messagesEndRef} />
//         </div>

//         {/* Input Area */}
//         <div className="py-6 space-y-4">
//           {/* Suggestion Chips */}
//           {messages.length < 3 && (
//             <div className="flex flex-wrap gap-2 justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
//               {suggestions.map((suggestion, idx) => (
//                 <button
//                   key={idx}
//                   onClick={() => setMessage(suggestion.text)}
//                   className="group flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800/50 border border-zinc-800 hover:border-zinc-700 rounded-full text-sm text-zinc-400 hover:text-zinc-200 transition-all duration-200 hover:scale-105"
//                 >
//                   <span className="group-hover:scale-110 transition-transform">
//                     {suggestion.icon}
//                   </span>
//                   <span>{suggestion.label}</span>
//                   <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
//                 </button>
//               ))}
//             </div>
//           )}

//           {/* Input Container */}
//           <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl shadow-black/50 focus-within:border-zinc-700 focus-within:shadow-emerald-500/5 transition-all duration-300">
//             <div className="flex items-end gap-2 p-3">
//               <button
//                 onClick={toggleRecording}
//                 className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 ${
//                   isRecording
//                     ? "bg-red-500/10 text-red-400 border border-red-500/30 animate-pulse"
//                     : "bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 border border-transparent hover:border-zinc-700"
//                 }`}
//               >
//                 <Mic
//                   className={`w-5 h-5 ${isRecording ? "animate-bounce" : ""}`}
//                 />
//               </button>

//               <div className="flex-1 min-h-[44px] max-h-[200px] overflow-y-auto">
//                 <textarea
//                   ref={inputRef}
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   onKeyPress={handleKeyPress}
//                   placeholder="Ask anything about Math, Science, or History..."
//                   className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 outline-none resize-none py-3 px-2 text-base leading-relaxed scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent"
//                   rows="1"
//                   style={{ minHeight: "44px" }}
//                 />
//               </div>

//               <button
//                 onClick={handleSend}
//                 disabled={!message.trim() || isLoading}
//                 className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 ${
//                   message.trim() && !isLoading
//                     ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:scale-105 shadow-lg shadow-emerald-500/10"
//                     : "bg-zinc-800/30 text-zinc-600 cursor-not-allowed"
//                 }`}
//               >
//                 {isLoading ? (
//                   <Loader2 className="w-5 h-5 animate-spin" />
//                 ) : (
//                   <Send className="w-5 h-5" />
//                 )}
//               </button>
//             </div>

//             {/* Character Count / Helper */}
//             <div className="absolute bottom-1 right-4 text-[10px] text-zinc-700 pointer-events-none">
//               {message.length > 0 && `${message.length} chars`}
//             </div>
//           </div>

//           {/* Footer Note */}
//           <p className="text-center text-xs text-zinc-600">
//             Askademia may produce inaccurate information. Verify important
//             facts.
//           </p>
//         </div>
//       </main>

//       <style jsx>{`
//         @keyframes slide-in-from-bottom-2 {
//           from {
//             opacity: 0;
//             transform: translateY(8px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes slide-in-from-bottom-4 {
//           from {
//             opacity: 0;
//             transform: translateY(16px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @keyframes fade-in {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         .animate-in {
//           animation-fill-mode: both;
//         }

//         .duration-300 {
//           animation-duration: 300ms;
//         }

//         .duration-500 {
//           animation-duration: 500ms;
//         }

//         .scrollbar-thin::-webkit-scrollbar {
//           width: 6px;
//           height: 6px;
//         }

//         .scrollbar-thumb-zinc-800::-webkit-scrollbar-thumb {
//           background-color: rgb(39 39 42);
//           border-radius: 3px;
//         }

//         .scrollbar-thumb-zinc-700::-webkit-scrollbar-thumb {
//           background-color: rgb(63 63 70);
//           border-radius: 3px;
//         }

//         .scrollbar-track-transparent::-webkit-scrollbar-track {
//           background: transparent;
//         }

//         /* Prose Customization */
//         .prose-zinc {
//           --tw-prose-body: rgb(161 161 170);
//           --tw-prose-headings: rgb(244 244 245);
//           --tw-prose-lead: rgb(212 212 216);
//           --tw-prose-links: rgb(52 211 153);
//           --tw-prose-bold: rgb(244 244 245);
//           --tw-prose-counters: rgb(52 211 153);
//           --tw-prose-bullets: rgb(63 63 70);
//           --tw-prose-hr: rgb(39 39 42);
//           --tw-prose-quotes: rgb(161 161 170);
//           --tw-prose-quote-borders: rgb(39 39 42);
//           --tw-prose-captions: rgb(113 113 122);
//           --tw-prose-code: rgb(52 211 153);
//           --tw-prose-pre-code: rgb(212 212 216);
//           --tw-prose-pre-bg: rgb(24 24 27);
//           --tw-prose-th-borders: rgb(39 39 42);
//           --tw-prose-td-borders: rgb(39 39 42);
//         }
//       `}</style>
//     </div>
//   );
// };

// export default Askademia;

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Send,
  Mic,
  Sparkles,
  Loader2,
  Bot,
  User,
  ArrowRight,
  Clock,
} from "lucide-react";

// Streaming Text Component - Handles the typewriter effect
const StreamingText = ({ content, onComplete, speed = 15, messagesEndRef }) => {
  const [displayedContent, setDisplayedContent] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const contentRef = useRef(content);
  const indexRef = useRef(0);
  const timeoutRef = useRef(null);

  useEffect(() => {
    contentRef.current = content;
    indexRef.current = 0;
    setDisplayedContent("");
    setIsComplete(false);

    const streamNextChar = () => {
      if (indexRef.current < contentRef.current.length) {
        // Skip HTML tags to avoid breaking markup during streaming
        const currentChar = contentRef.current[indexRef.current];

        if (currentChar === "<") {
          // Find the end of the tag
          const endTagIndex = contentRef.current.indexOf(">", indexRef.current);
          if (endTagIndex !== -1) {
            const tagContent = contentRef.current.substring(
              indexRef.current,
              endTagIndex + 1,
            );
            setDisplayedContent((prev) => prev + tagContent);
            indexRef.current = endTagIndex + 1;
            timeoutRef.current = setTimeout(streamNextChar, speed);
            return;
          }
        }

        setDisplayedContent((prev) => prev + currentChar);
        indexRef.current++;

        // Variable speed for more natural feel (faster for punctuation pauses)
        const nextSpeed = [".", "!", "?", "\n"].includes(currentChar)
          ? speed * 3
          : speed;
        timeoutRef.current = setTimeout(streamNextChar, nextSpeed);
      } else {
        setIsComplete(true);
        onComplete?.();
      }
    };

    timeoutRef.current = setTimeout(streamNextChar, speed);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [content, speed, onComplete]);

  // Auto-scroll as text appears while streaming
  useEffect(() => {
    if (!isComplete) {
      messagesEndRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [displayedContent, isComplete, messagesEndRef]);

  // Render with dangerouslySetInnerHTML once we have content
  return (
    <div
      className="text-base leading-relaxed prose prose-invert prose-zinc max-w-none prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-strong:text-zinc-100 prose-code:text-emerald-400"
      dangerouslySetInnerHTML={{
        __html:
          displayedContent +
          (isComplete
            ? ""
            : '<span class="inline-block w-2 h-4 bg-emerald-400/50 ml-1 animate-pulse align-middle rounded-sm"></span>'),
      }}
    />
  );
};

const Askademia = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "bot",
      content: `Hello! I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
      isStreaming: false,
    },
  ]);
  const [isRecording, setIsRecording] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive or during streaming
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingMessageId]);

  // Fetch profile to get full name and personalize the welcome message
  useEffect(() => {
    const fetchProfileName = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await fetch("http://localhost:5000/api/auth/profile", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) return;
        const data = await res.json();
        const person = data.Person || data.user || data;
        const fullName = person?.fullName || person?.fullname || "";
        if (!fullName) return;
        const firstName = fullName.split(" ")[0];

        setMessages((prev) => {
          const copy = [...prev];
          const timeStr = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });

          const personalized = `Hello ${firstName.charAt(0).toUpperCase() + firstName.slice(1)}, I'm Askademia, your AI-powered academic companion. Ask me anything about Math, Science, or History!`;

          if (copy.length > 0 && copy[0].type === "bot") {
            copy[0] = {
              ...copy[0],
              content: personalized,
              time: copy[0].time || timeStr,
            };
          } else {
            copy.unshift({
              type: "bot",
              content: personalized,
              time: timeStr,
              isStreaming: false,
            });
          }

          return copy;
        });
      } catch (err) {
        console.error("Failed to fetch profile for Askademia welcome:", err);
      }
    };

    fetchProfileName();
  }, []);

  const formatResponse = (text) => {
    if (!text) return text;

    let processedText = text;

    // Enhanced table processing
    processedText = processedText.replace(
      /(\|(?:[^|\r\n]+\|)+(?:\r?\n)?\|?[-: ]+[-|: ]*(?:\r?\n)?)((?:\|(?:[^|\r\n]+\|)+(?:\r?\n)?)+)/gs,
      (match, headerSeparator, rows) => {
        const lines = (headerSeparator + rows)
          .split("\n")
          .filter((line) => line.trim() && line.includes("|"))
          .map((line) => line.trim());

        if (lines.length < 2) return match;

        let headerLine = lines[0];
        let separatorIndex = 1;

        if (lines[1].match(/^[\s|:-]+$/)) {
          separatorIndex = 1;
        }

        const dataLines = lines.slice(separatorIndex + 1);

        const headers = headerLine
          .split("|")
          .map((cell) => {
            let content = cell.trim();
            content = content.replace(/\*\*/g, "").replace(/\*/g, "");
            return content;
          })
          .filter((cell) => cell.length > 0);

        const rowsData = dataLines.map((line) => {
          return line
            .split("|")
            .map((cell) => {
              let content = cell.trim();
              content = content
                .replace(
                  /\*\*(.*?)\*\*/g,
                  '<strong class="font-bold text-zinc-100">$1</strong>',
                )
                .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
                .replace(
                  /`(.*?)`/g,
                  '<code class="bg-zinc-800/80 px-1.5 py-0.5 rounded text-sm font-mono text-emerald-400 border border-zinc-700/50">$1</code>',
                );
              return content;
            })
            .filter((cell, index) => index > 0 || cell.length > 0);
        });

        let tableHtml =
          '<div class="overflow-x-auto my-6 rounded-xl border border-zinc-700/50 shadow-2xl bg-zinc-900/40 backdrop-blur-sm"><table class="min-w-full divide-y divide-zinc-800/50"><thead><tr class="bg-gradient-to-r from-zinc-800/80 to-zinc-900/80">';

        headers.forEach((header, index) => {
          const formattedHeader = header
            .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');

          tableHtml += `<th class="px-6 py-4 text-left text-xs font-semibold text-zinc-400 uppercase tracking-wider ${index === headers.length - 1 ? "" : "border-r border-zinc-800/50"}">${formattedHeader}</th>`;
        });

        tableHtml += '</tr></thead><tbody class="divide-y divide-zinc-800/30">';

        rowsData.forEach((row, rowIndex) => {
          const rowClass =
            rowIndex % 2 === 0 ? "bg-zinc-800/20" : "bg-zinc-900/20";
          tableHtml += `<tr class="${rowClass} hover:bg-zinc-800/40 transition-colors duration-200">`;

          const paddedRow = [...row];
          while (paddedRow.length < headers.length) {
            paddedRow.push("");
          }

          paddedRow.forEach((cell, cellIndex) => {
            const isFirstColumn = cellIndex === 0;
            const cellClass = isFirstColumn
              ? "px-6 py-4 text-sm font-medium text-zinc-200 border-r border-zinc-800/50 bg-zinc-800/10"
              : "px-6 py-4 text-sm text-zinc-400";

            const cellContent = cell || '<span class="text-zinc-600">—</span>';
            tableHtml += `<td class="${cellClass}">${cellContent}</td>`;
          });

          tableHtml += "</tr>";
        });

        tableHtml += "</tbody></table></div>";
        return tableHtml;
      },
    );

    processedText = processedText.replace(/^(\|.+\|)\s*$/gm, (match) => {
      if (match.includes("<table")) return match;

      const lines = match
        .split("\n")
        .filter((line) => line.trim().startsWith("|"));
      if (lines.length < 2) return match;

      const headers = lines[0]
        .split("|")
        .slice(1, -1)
        .map((h) => h.trim());
      const dataRows = lines.slice(1);

      let tableHtml =
        '<div class="overflow-x-auto my-4 rounded-lg border border-zinc-800"><table class="min-w-full"><thead><tr class="bg-zinc-800/50">';

      headers.forEach((header) => {
        tableHtml += `<th class="px-4 py-2 text-left text-xs font-medium text-zinc-400">${header}</th>`;
      });

      tableHtml += "</tr></thead><tbody>";

      dataRows.forEach((row, rowIndex) => {
        const cells = row
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim());
        const rowClass =
          rowIndex % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-800/20";

        tableHtml += `<tr class="${rowClass}">`;
        cells.forEach((cell, cellIndex) => {
          const cellContent = cell || "—";
          tableHtml += `<td class="px-4 py-2 text-sm text-zinc-400 ${cellIndex === 0 ? "font-medium text-zinc-300" : ""}">${cellContent}</td>`;
        });

        for (let i = cells.length; i < headers.length; i++) {
          tableHtml += '<td class="px-4 py-2 text-sm text-zinc-600">—</td>';
        }

        tableHtml += "</tr>";
      });

      tableHtml += "</tbody></table></div>";
      return tableHtml;
    });

    return processedText
      .replace(
        /\*\*(.*?)\*\*/g,
        '<strong class="font-bold text-zinc-100">$1</strong>',
      )
      .replace(/\*(.*?)\*/g, '<em class="italic text-zinc-300">$1</em>')
      .replace(
        /^#\s+(.*)$/gm,
        '<h2 class="text-2xl font-bold mt-8 mb-4 pb-2 border-b border-zinc-800 text-zinc-100">$1</h2>',
      )
      .replace(
        /^##\s+(.*)$/gm,
        '<h3 class="text-xl font-semibold mt-6 mb-3 text-zinc-200">$1</h3>',
      )
      .replace(
        /^###\s+(.*)$/gm,
        '<h4 class="text-lg font-medium mt-4 mb-2 text-zinc-300">$1</h4>',
      )
      .replace(/^[-*]\s+(.*)$/gm, (match, content) => {
        const formatted = content
          .replace(
            /\*\*(.*?)\*\*/g,
            '<strong class="font-bold text-zinc-100">$1</strong>',
          )
          .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
        return `<li class="ml-6 mb-2 text-zinc-300">${formatted}</li>`;
      })
      .replace(/^(\d+)\.\s+(.*)$/gm, (match, num, content) => {
        const formatted = content
          .replace(
            /\*\*(.*?)\*\*/g,
            '<strong class="font-bold text-zinc-100">$1</strong>',
          )
          .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
        return `<li class="ml-6 mb-2 text-zinc-300"><span class="text-emerald-400 font-bold">${num}.</span> ${formatted}</li>`;
      })
      .replace(/\n\s*\n/g, '</p><p class="mt-4 leading-relaxed text-zinc-400">')
      .replace(/\n/g, "<br />")
      .replace(
        /^((?!<[a-z][^>]*>).*)$/gm,
        '<p class="leading-relaxed text-zinc-400 mb-3">$1</p>',
      )
      .replace(/<p[^>]*><\/p>/g, "")
      .replace(
        /(<li[^>]*>.*<\/li>)/gs,
        '<ul class="my-4 space-y-1 pl-2">$1</ul>',
      )
      .replace(/<\/ul>\s*<ul[^>]*>/g, "")
      .replace(
        /`([^`]+)`/g,
        '<code class="bg-zinc-800/80 px-2 py-1 rounded text-sm font-mono text-emerald-400 border border-zinc-700/50">$1</code>',
      )
      .replace(
        /```(\w*)\n([\s\S]*?)\n```/g,
        '<div class="my-6 rounded-xl bg-zinc-900/80 border border-zinc-800 overflow-hidden"><div class="px-4 py-2 bg-zinc-950/80 border-b border-zinc-800 text-xs font-mono text-zinc-500 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-zinc-700"></span>$1</div><pre class="p-4 overflow-x-auto"><code class="text-sm font-mono text-zinc-300 leading-relaxed">$2</code></pre></div>',
      )
      .replace(
        /^>\s+(.*)$/gm,
        '<blockquote class="border-l-2 border-emerald-500/50 pl-4 py-3 my-4 bg-zinc-900/30 text-zinc-400 italic rounded-r-lg">$1</blockquote>',
      )
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-emerald-400 hover:text-emerald-300 underline underline-offset-4 decoration-emerald-500/30 hover:decoration-emerald-500 transition-all duration-200" target="_blank" rel="noopener noreferrer">$1</a>',
      )
      .replace(
        /^\s*[-*_]{3,}\s*$/gm,
        '<hr class="my-8 border-t border-zinc-800" />',
      );
  };

  const sendMessageToAPI = async (userMessage) => {
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/askbot/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response from server");
      }

      const data = await response.json();

      const formattedContent = formatResponse(data.response);
      const messageId = Date.now();

      // Add message with streaming flag
      const botResponse = {
        id: messageId,
        type: "bot",
        content: formattedContent,
        rawContent: data.response,
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        usage: data.usage || null,
        isStreaming: true,
      };

      setMessages((prev) => [...prev, botResponse]);
      setStreamingMessageId(messageId);
      setIsLoading(false);
    } catch (error) {
      console.error("Error sending message:", error);
      setIsLoading(false);

      const errorResponse = {
        id: Date.now(),
        type: "bot",
        content:
          "Sorry, I'm having trouble connecting. Please try again in a moment.",
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        isStreaming: false,
      };

      setMessages((prev) => [...prev, errorResponse]);
    }
  };

  const handleStreamingComplete = useCallback((messageId) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, isStreaming: false } : msg,
      ),
    );
    setStreamingMessageId(null);
  }, []);

  const handleSend = async () => {
    if (message.trim() && !isLoading && !streamingMessageId) {
      const userMessage = message.trim();
      const newMessage = {
        id: Date.now(),
        type: "user",
        content: userMessage,
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        isStreaming: false,
      };

      setMessages((prev) => [...prev, newMessage]);
      setMessage("");

      await sendMessageToAPI(userMessage);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const MessageContent = ({ msg }) => {
    if (msg.type === "user") {
      return (
        <p className="text-base leading-relaxed whitespace-pre-wrap text-white">
          {msg.content}
        </p>
      );
    }

    // If streaming, show the streaming component
    if (msg.isStreaming && msg.id === streamingMessageId) {
      return (
        <StreamingText
          content={msg.content}
          speed={12}
          onComplete={() => handleStreamingComplete(msg.id)}
          messagesEndRef={messagesEndRef}
        />
      );
    }

    // Static content for completed messages
    return (
      <div
        className="text-base leading-relaxed prose prose-invert prose-zinc max-w-none prose-headings:text-zinc-100 prose-p:text-zinc-400 prose-strong:text-zinc-100 prose-code:text-emerald-400"
        dangerouslySetInnerHTML={{ __html: msg.content }}
      />
    );
  };

  // Suggested prompts
  const suggestions = [
    { icon: "🌱", text: "Explain photosynthesis", label: "Biology" },
    { icon: "📐", text: "Solve: x² + 5x + 6 = 0", label: "Math" },
    { icon: "🏛️", text: "Summarize World War II", label: "History" },
    { icon: "⚛️", text: "What is quantum entanglement?", label: "Physics" },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden flex flex-col">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-800/20 rounded-full blur-[150px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-zinc-800 flex items-center justify-center">
                <Bot className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-950 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-zinc-100 tracking-tight">
                Askademia
              </h1>
              <p className="text-xs text-zinc-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                AI Academic Companion
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-zinc-600 bg-zinc-900/50 px-3 py-1.5 rounded-full border border-zinc-800">
            <Clock className="w-3 h-3" />
            <span>
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 relative z-10 overflow-hidden flex flex-col max-w-5xl mx-auto w-full px-6">
        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto py-6 space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          {messages.map((msg, index) => (
            <div
              key={msg.id || index}
              className={`flex gap-4 ${msg.type === "user" ? "flex-row-reverse" : ""} animate-in slide-in-from-bottom-2 duration-300`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  msg.type === "user"
                    ? "bg-zinc-800 border border-zinc-700"
                    : "bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-emerald-500/20"
                }`}
              >
                {msg.type === "user" ? (
                  <User className="w-4 h-4 text-zinc-400" />
                ) : (
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`flex-1 max-w-[85%] space-y-1 ${
                  msg.type === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`relative group rounded-2xl px-5 py-3.5 ${
                    msg.type === "user"
                      ? "bg-zinc-800 border border-zinc-700/50 text-white shadow-sm"
                      : "bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm"
                  }`}
                >
                  <MessageContent msg={msg} />

                  {/* Copy button for completed messages */}
                  {!msg.isStreaming && msg.type === "bot" && (
                    <button
                      onClick={() =>
                        navigator.clipboard.writeText(
                          msg.rawContent || msg.content.replace(/<[^>]*>/g, ""),
                        )
                      }
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg bg-zinc-950/80 border border-zinc-800 text-zinc-500 hover:text-zinc-300"
                      title="Copy to clipboard"
                    >
                      <svg
                        className="w-3 h-3"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </button>
                  )}
                </div>

                <span className="text-[10px] text-zinc-600 px-1 flex items-center gap-1">
                  {msg.time}
                  {msg.isStreaming && (
                    <span className="text-emerald-400 animate-pulse">
                      ● streaming
                    </span>
                  )}
                </span>
              </div>
            </div>
          ))}

          {/* Loading State (only show if not streaming) */}
          {isLoading && !streamingMessageId && (
            <div className="flex gap-4 animate-in slide-in-from-bottom-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-violet-500/20 border border-emerald-500/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              </div>
              <div className="flex-1 max-w-[85%]">
                <div className="bg-zinc-900/50 border border-zinc-800/50 backdrop-blur-sm rounded-2xl px-5 py-4">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                    <span className="text-sm text-zinc-500">Thinking.....</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="py-6 space-y-4">
          {/* Suggestion Chips */}
          {messages.length < 3 && (
            <div className="flex flex-wrap gap-2 justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setMessage(suggestion.text)}
                  disabled={streamingMessageId !== null}
                  className="group flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800/50 border border-zinc-800 hover:border-zinc-700 rounded-full text-sm text-zinc-400 hover:text-zinc-200 transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="group-hover:scale-110 transition-transform">
                    {suggestion.icon}
                  </span>
                  <span>{suggestion.label}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </button>
              ))}
            </div>
          )}

          {/* Input Container */}
          <div className="relative bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl shadow-black/50 focus-within:border-zinc-700 focus-within:shadow-emerald-500/5 transition-all duration-300">
            <div className="flex items-end gap-2 p-3">
              <button
                onClick={toggleRecording}
                disabled={streamingMessageId !== null}
                className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 disabled:opacity-50 ${
                  isRecording
                    ? "bg-red-500/10 text-red-400 border border-red-500/30 animate-pulse"
                    : "bg-zinc-800/50 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 border border-transparent hover:border-zinc-700"
                }`}
              >
                <Mic
                  className={`w-5 h-5 ${isRecording ? "animate-bounce" : ""}`}
                />
              </button>

              <div className="flex-1 min-h-[44px] max-h-[200px] overflow-y-auto">
                <textarea
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    streamingMessageId
                      ? "Wait for response to complete..."
                      : "Ask anything about Math, Science, or History..."
                  }
                  disabled={streamingMessageId !== null}
                  className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 outline-none resize-none py-3 px-2 text-base leading-relaxed scrollbar-thin scrollbar-thumb-zinc-700 scrollbar-track-transparent disabled:cursor-not-allowed"
                  rows="1"
                  style={{ minHeight: "44px" }}
                />
              </div>

              <button
                onClick={handleSend}
                disabled={
                  !message.trim() || isLoading || streamingMessageId !== null
                }
                className={`flex-shrink-0 p-3 rounded-xl transition-all duration-200 ${
                  message.trim() && !isLoading && !streamingMessageId
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:scale-105 shadow-lg shadow-emerald-500/10"
                    : "bg-zinc-800/30 text-zinc-600 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Character Count / Helper */}
            <div className="absolute bottom-1 right-4 text-[10px] text-zinc-700 pointer-events-none">
              {message.length > 0 && `${message.length} chars`}
            </div>
          </div>

          {/* Footer Note */}
          <p className="text-center text-xs text-zinc-600">
            Askademia may produce inaccurate information. Verify important
            facts.
          </p>
        </div>
      </main>

      <style jsx>{`
        @keyframes slide-in-from-bottom-2 {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-from-bottom-4 {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-in {
          animation-fill-mode: both;
        }

        .duration-300 {
          animation-duration: 300ms;
        }

        .duration-500 {
          animation-duration: 500ms;
        }

        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }

        .scrollbar-thumb-zinc-800::-webkit-scrollbar-thumb {
          background-color: rgb(39 39 42);
          border-radius: 3px;
        }

        .scrollbar-thumb-zinc-700::-webkit-scrollbar-thumb {
          background-color: rgb(63 63 70);
          border-radius: 3px;
        }

        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background: transparent;
        }

        /* Prose Customization */
        .prose-zinc {
          --tw-prose-body: rgb(161 161 170);
          --tw-prose-headings: rgb(244 244 245);
          --tw-prose-lead: rgb(212 212 216);
          --tw-prose-links: rgb(52 211 153);
          --tw-prose-bold: rgb(244 244 245);
          --se-counters: rgb(52 211 153);
          --tw-prose-bullets: rgb(63 63 70);
          --tw-prose-hr: rgb(39 39 42);
          --tw-prose-quotes: rgb(161 161 170);
          --tw-prose-quote-borders: rgb(39 39 42);
          --tw-prose-captions: rgb(113 113 122);
          --tw-prose-code: rgb(52 211 153);
          --tw-prose-pre-code: rgb(212 212 216);
          --tw-prose-pre-bg: rgb(24 24 27);
          --tw-prose-th-borders: rgb(39 39 42);
          --tw-prose-td-borders: rgb(39 39 42);
        }
      `}</style>
    </div>
  );
};

export default Askademia;
