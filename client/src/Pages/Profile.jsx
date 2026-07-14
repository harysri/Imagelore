// import React, { useState, useEffect } from "react";
// import {
//   User,
//   Mail,
//   Edit2,
//   Save,
//   X,
//   Sparkles,
//   Image,
//   Trash2,
//   Download,
//   ZoomIn,
//   Calendar,
//   FileText,
// } from "lucide-react";
// import toast from "react-hot-toast";

// const ImageIcon = Image;

// function Profile() {
//   const [userData, setUserData] = useState({
//     fullName: "",
//     email: "",
//   });
//   const [isEditing, setIsEditing] = useState(false);
//   const [editedData, setEditedData] = useState({
//     fullName: "",
//     email: "",
//   });
//   const [isLoading, setIsLoading] = useState(true);
//   const [savedImages, setSavedImages] = useState([]);
//   const [isLoadingImages, setIsLoadingImages] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);

//   // Fetch user data and saved images
//   useEffect(() => {
//     fetchUserData();
//     fetchSavedImages();
//   }, []);

//   const fetchUserData = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch("http://localhost:5000/api/auth/profile", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: token ? `Bearer ${token}` : undefined,
//         },
//       });

//       if (!response.ok) {
//         throw new Error("Failed to fetch user data");
//       }

//       const data = await response.json();
//       const person = data.Person || data.user || data;
//       setUserData({
//         fullName:
//           person.fullName || person.fullname || person.name || "John Doe",
//         email: person.email || "john.doe@example.com",
//       });
//       setIsLoading(false);
//     } catch (error) {
//       console.error("Error fetching user data:", error);
//       setUserData({
//         fullName: "John Doe",
//         email: "john.doe@example.com",
//       });
//       setIsLoading(false);
//     }
//   };

//   const fetchSavedImages = async () => {
//     try {
//       setIsLoadingImages(true);
//       const token = localStorage.getItem("token");
//       const response = await fetch(
//         "http://localhost:5000/api/gallery/saved-images",
//         {
//           method: "GET",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: token ? `Bearer ${token}` : undefined,
//           },
//         }
//       );

//       if (response.ok) {
//         const data = await response.json();
//         setSavedImages(data.images || []);
//       }
//     } catch (error) {
//       console.error("Error fetching saved images:", error);
//     } finally {
//       setIsLoadingImages(false);
//     }
//   };

//   const deleteImage = async (imageId) => {
//     if (
//       !window.confirm(
//         "Are you sure you want to delete this image from your gallery?"
//       )
//     ) {
//       return;
//     }

//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch(
//         `http://localhost:5000/api/gallery/saved-images/${imageId}`,
//         {
//           method: "DELETE",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: token ? `Bearer ${token}` : undefined,
//           },
//         }
//       );

//       if (response.ok) {
//         setSavedImages((prev) => prev.filter((img) => img._id !== imageId));
//         if (selectedImage?._id === imageId) {
//           setSelectedImage(null);
//         }
//         toast.success("Image deleted");
//       }
//     } catch (error) {
//       console.error("Error deleting image:", error);
//       toast.error("Failed to delete image");
//     }
//   };

//   const downloadImage = async (imageUrl, filename) => {
//     try {
//       const response = await fetch(`http://localhost:5000${imageUrl}`);
//       const blob = await response.blob();
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = filename || "imageLore-saved-image.png";
//       link.click();
//       URL.revokeObjectURL(url);
//       toast.success("Image downloaded");
//     } catch (error) {
//       console.error("Error downloading image:", error);
//       toast.error("Failed to download image");
//     }
//   };

//   // Generate avatar initials
//   const getInitials = (name) => {
//     if (!name) return "U";
//     const names = name.trim().split(" ");
//     if (names.length === 1) return names[0].charAt(0).toUpperCase();
//     return (
//       names[0].charAt(0) + names[names.length - 1].charAt(0)
//     ).toUpperCase();
//   };

//   // Generate consistent color from name
//   const getAvatarColor = (name) => {
//     if (!name) return "from-purple-600 to-pink-600";

//     const colors = [
//       "from-purple-600 to-pink-600",
//       "from-blue-600 to-cyan-600",
//       "from-green-600 to-emerald-600",
//       "from-orange-600 to-red-600",
//       "from-indigo-600 to-purple-600",
//       "from-pink-600 to-rose-600",
//       "from-teal-600 to-green-600",
//       "from-violet-600 to-fuchsia-600",
//     ];

//     let hash = 0;
//     for (let i = 0; i < name.length; i++) {
//       hash = name.charCodeAt(i) + ((hash << 5) - hash);
//     }
//     return colors[Math.abs(hash) % colors.length];
//   };

//   const handleEdit = () => {
//     setEditedData(userData);
//     setIsEditing(true);
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//     setEditedData(userData);
//   };

//   const handleSave = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await fetch("http://localhost:5000/api/auth/profile", {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: token ? `Bearer ${token}` : undefined,
//         },
//         body: JSON.stringify(editedData),
//       });

//       if (!response.ok) {
//         throw new Error("Failed to update profile");
//       }

//       const data = await response.json();
//       const person = data.Person || data.user || data;
//       setUserData({
//         fullName: person.fullName || editedData.fullName,
//         email: person.email || editedData.email,
//       });
//       setIsEditing(false);
//     } catch (error) {
//       console.error("Error updating profile:", error);
//       alert("Failed to update profile. Please try again.");
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-slate-950 flex items-center justify-center">
//         <div className="text-white text-xl flex items-center space-x-3">
//           <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
//           <span>Loading profile...</span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-950 relative overflow-hidden font-sans selection:bg-purple-500/30">
//       {/* Background Ambience */}
//       <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />
//       <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none" />

//       <div className="container mx-auto px-6 py-16 relative z-10">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <div className="inline-flex items-center justify-center mb-4 bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-1.5 backdrop-blur-sm shadow-sm">
//             <Sparkles className="w-4 h-4 text-purple-400 mr-2" />
//             <span className="text-slate-300 text-sm font-medium">
//               Your Profile
//             </span>
//           </div>
//           <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-slate-400 mb-3">
//             Profile Settings
//           </h1>
//           <p className="text-slate-400 text-lg">
//             Manage your account information and saved images
//           </p>
//         </div>

//         <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Left Column - Profile Info */}
//           <div className="lg:col-span-2 space-y-8">
//             {/* Profile Card */}
//             <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
//               {/* Header Section with Avatar */}
//               <div className="relative h-48 bg-gradient-to-br from-purple-900/40 to-pink-900/40">
//                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

//                 {/* Avatar */}
//                 <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
//                   <div className="relative group">
//                     <div
//                       className={`w-32 h-32 rounded-full bg-gradient-to-br ${getAvatarColor(
//                         userData.fullName
//                       )} flex items-center justify-center text-white text-4xl font-bold shadow-2xl border-4 border-slate-900 group-hover:scale-105 transition-transform duration-300`}
//                     >
//                       {getInitials(userData.fullName)}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Profile Content */}
//               <div className="pt-20 pb-8 px-8">
//                 {/* Name Display */}
//                 <div className="text-center mb-8">
//                   <h2 className="text-3xl font-bold text-white mb-2">
//                     {userData.fullName}
//                   </h2>
//                   <p className="text-slate-400 flex items-center justify-center">
//                     <Mail className="w-4 h-4 mr-2" />
//                     {userData.email}
//                   </p>
//                 </div>

//                 {/* Edit Button */}
//                 {!isEditing && (
//                   <div className="text-center mb-8">
//                     <button
//                       onClick={handleEdit}
//                       className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105"
//                     >
//                       <Edit2 className="w-4 h-4 mr-2" />
//                       Edit Profile
//                     </button>
//                   </div>
//                 )}

//                 {/* Profile Information */}
//                 <div className="space-y-6">
//                   {/* Full Name */}
//                   <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5">
//                     <label className="flex items-center text-sm font-semibold text-purple-300 mb-3">
//                       <User className="w-4 h-4 mr-2" />
//                       Full Name
//                     </label>
//                     {isEditing ? (
//                       <input
//                         type="text"
//                         value={editedData.fullName}
//                         onChange={(e) =>
//                           setEditedData({
//                             ...editedData,
//                             fullName: e.target.value,
//                           })
//                         }
//                         className="w-full bg-slate-900/50 border border-purple-500/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
//                         placeholder="Enter your full name"
//                       />
//                     ) : (
//                       <p className="text-white text-lg font-medium">
//                         {userData.fullName}
//                       </p>
//                     )}
//                   </div>

//                   {/* Email */}
//                   <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/5">
//                     <label className="flex items-center text-sm font-semibold text-cyan-300 mb-3">
//                       <Mail className="w-4 h-4 mr-2" />
//                       Email Address
//                     </label>
//                     {isEditing ? (
//                       <input
//                         type="email"
//                         value={editedData.email}
//                         onChange={(e) =>
//                           setEditedData({
//                             ...editedData,
//                             email: e.target.value,
//                           })
//                         }
//                         className="w-full bg-slate-900/50 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
//                         placeholder="Enter your email"
//                       />
//                     ) : (
//                       <p className="text-white text-lg font-medium">
//                         {userData.email}
//                       </p>
//                     )}
//                   </div>

//                   {/* Action Buttons (when editing) */}
//                   {isEditing && (
//                     <div className="flex justify-center space-x-4 pt-4">
//                       <button
//                         onClick={handleSave}
//                         className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/25 hover:scale-105"
//                       >
//                         <Save className="w-4 h-4 mr-2" />
//                         Save Changes
//                       </button>
//                       <button
//                         onClick={handleCancel}
//                         className="inline-flex items-center px-8 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-full transition-all duration-300 border border-slate-600"
//                       >
//                         <X className="w-4 h-4 mr-2" />
//                         Cancel
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Saved Images Gallery */}
//           <div className="lg:col-span-1">
//             <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-6 h-full">
//               <div className="flex items-center justify-between mb-6">
//                 <h3 className="text-xl font-bold text-white flex items-center">
//                   <ImageIcon className="w-5 h-5 mr-2 text-purple-400" />
//                   Saved Images
//                 </h3>
//                 <span className="text-sm text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full">
//                   {savedImages.length} images
//                 </span>
//               </div>

//               {isLoadingImages ? (
//                 <div className="flex items-center justify-center h-64">
//                   <div className="text-slate-400 flex items-center space-x-3">
//                     <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
//                     <span>Loading images...</span>
//                   </div>
//                 </div>
//               ) : savedImages.length === 0 ? (
//                 <div className="text-center py-12">
//                   <ImageIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
//                   <p className="text-slate-400 mb-2">No saved images yet</p>
//                   <p className="text-slate-500 text-sm">
//                     Generate and save images from the Image Creation page
//                   </p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
//                   {savedImages.map((image) => (
//                     <div
//                       key={image._id}
//                       className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
//                       onClick={() => setSelectedImage(image)}
//                     >
//                       <img
//                         src={`http://localhost:5000${image.imageUrl}`}
//                         alt={image.prompt}
//                         className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-500"
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                         <div className="absolute top-2 right-2">
//                           <div className="bg-purple-600/90 backdrop-blur-sm p-2 rounded-lg">
//                             <ZoomIn className="w-4 h-4 text-white" />
//                           </div>
//                         </div>
//                         <div className="absolute bottom-2 left-2 right-2">
//                           <p className="text-white text-xs font-medium truncate">
//                             {image.prompt.substring(0, 40)}...
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Enhanced Image Preview Modal */}
//       {selectedImage && (
//         <div
//           className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn"
//           onClick={() => setSelectedImage(null)}
//         >
//           <div
//             className="bg-slate-900/95 backdrop-blur-xl rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-500/10 animate-scaleIn"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Modal Header */}
//             <div className="relative p-6 border-b border-white/10 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center space-x-3">
//                   <div className="bg-purple-600/20 p-2 rounded-lg border border-purple-500/30">
//                     <ImageIcon className="w-5 h-5 text-purple-400" />
//                   </div>
//                   <div>
//                     <h3 className="text-white font-bold text-xl">Image Preview</h3>
//                     <p className="text-slate-400 text-sm">AI Generated Artwork</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => setSelectedImage(null)}
//                   className="text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
//                 >
//                   <X className="w-6 h-6" />
//                 </button>
//               </div>
//             </div>

//             {/* Modal Content */}
//             <div className="p-6 overflow-y-auto max-h-[calc(95vh-200px)] custom-scrollbar">
//               {/* Image Display */}
//               <div className="relative bg-slate-800/50 rounded-2xl overflow-hidden border border-white/5 mb-6 group">
//                 <img
//                   src={`http://localhost:5000${selectedImage.imageUrl}`}
//                   alt={selectedImage.prompt}
//                   className="w-full h-auto max-h-[60vh] object-contain"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

//                 {/* Overlay controls for md+ screens (visible over image) */}
//                 <div className="hidden md:flex flex-col space-y-3 absolute top-4 right-4 z-50">
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       downloadImage(selectedImage.imageUrl, selectedImage.filename);
//                     }}
//                     className="flex items-center justify-center w-12 h-12 bg-black/60 hover:bg-black/80 text-white rounded-lg shadow-lg transition-colors"
//                     title="Download"
//                   >
//                     <Download className="w-4 h-4" />
//                   </button>

//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       deleteImage(selectedImage._id);
//                     }}
//                     className="flex items-center justify-center w-12 h-12 bg-red-900/60 hover:bg-red-900/80 text-white rounded-lg shadow-lg transition-colors"
//                     title="Delete"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                   </button>
//                 </div>
//               </div>

//               {/* Image Details */}
//               <div className="space-y-4">
//                 {/* Prompt Section */}
//                 <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl p-5 border border-purple-500/20">
//                   <div className="flex items-start space-x-3">
//                     <div className="bg-purple-600/20 p-2 rounded-lg border border-purple-500/30 mt-1">
//                       <FileText className="w-4 h-4 text-purple-400" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-purple-300 font-semibold text-sm mb-2">Prompt</p>
//                       <p className="text-slate-200 text-sm leading-relaxed">
//                         {selectedImage.prompt}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Date Section */}
//                 <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-white/5">
//                   <div className="flex items-center space-x-3">
//                     <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
//                       <Calendar className="w-4 h-4 text-blue-400" />
//                     </div>
//                     <div>
//                       <p className="text-blue-300 font-semibold text-xs mb-1">Created</p>
//                       <p className="text-slate-300 text-sm">
//                         {new Date(selectedImage.createdAt).toLocaleDateString('en-US', {
//                           weekday: 'long',
//                           year: 'numeric',
//                           month: 'long',
//                           day: 'numeric'
//                         })}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Modal Footer */}
//             <div className="p-6 border-t border-white/10 bg-slate-900/50 md:hidden">
//               <div className="flex justify-end space-x-3">
//                 <button
//                   onClick={() => downloadImage(selectedImage.imageUrl, selectedImage.filename)}
//                   className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105"
//                 >
//                   <Download className="w-4 h-4 mr-2" />
//                   Download
//                 </button>
//                 <button
//                   onClick={() => {
//                     deleteImage(selectedImage._id);
//                   }}
//                   className="flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/25 hover:scale-105"
//                 >
//                   <Trash2 className="w-4 h-4 mr-2" />
//                   Delete
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <style jsx>{`
//         @keyframes fadeIn {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }

//         @keyframes scaleIn {
//           from {
//             opacity: 0;
//             transform: scale(0.95);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         .animate-fadeIn {
//           animation: fadeIn 0.2s ease-out;
//         }

//         .animate-scaleIn {
//           animation: scaleIn 0.3s ease-out;
//         }

//         .custom-scrollbar::-webkit-scrollbar {
//           width: 8px;
//         }

//         .custom-scrollbar::-webkit-scrollbar-track {
//           background: rgba(15, 23, 42, 0.5);
//           border-radius: 10px;
//         }

//         .custom-scrollbar::-webkit-scrollbar-thumb {
//           background: linear-gradient(180deg, #9333ea, #ec4899);
//           border-radius: 10px;
//         }

//         .custom-scrollbar::-webkit-scrollbar-thumb:hover {
//           background: linear-gradient(180deg, #a855f7, #f472b6);
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Profile;
import React, { useState, useEffect } from "react";
import {
  User,
  Mail,
  Edit2,
  Save,
  X,
  Sparkles,
  Image,
  Trash2,
  Download,
  ZoomIn,
  Calendar,
  FileText,
} from "lucide-react";
import toast from "react-hot-toast";

const ImageIcon = Image;

function Profile() {
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({
    fullName: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [savedImages, setSavedImages] = useState([]);
  const [isLoadingImages, setIsLoadingImages] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  // Fetch user data and saved images
  useEffect(() => {
    fetchUserData();
    fetchSavedImages();
  }, []);

  const fetchUserData = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();
      const person = data.Person || data.user || data;
      setUserData({
        fullName:
          person.fullName || person.fullname || person.name || "John Doe",
        email: person.email || "john.doe@example.com",
      });
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData({
        fullName: "John Doe",
        email: "john.doe@example.com",
      });
      setIsLoading(false);
    }
  };

  const fetchSavedImages = async () => {
    try {
      setIsLoadingImages(true);
      const token = localStorage.getItem("token");
      const response = await fetch(
        "http://localhost:5000/api/gallery/saved-images",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        },
      );

      if (response.ok) {
        const data = await response.json();
        setSavedImages(data.images || []);
      }
    } catch (error) {
      console.error("Error fetching saved images:", error);
    } finally {
      setIsLoadingImages(false);
    }
  };

  const deleteImage = async (imageId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this image from your gallery?",
      )
    ) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:5000/api/gallery/saved-images/${imageId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : undefined,
          },
        },
      );

      if (response.ok) {
        setSavedImages((prev) => prev.filter((img) => img._id !== imageId));
        if (selectedImage?._id === imageId) {
          setSelectedImage(null);
        }
        toast.success("Image deleted");
      }
    } catch (error) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image");
    }
  };

  const downloadImage = async (imageUrl, filename) => {
    try {
      const response = await fetch(`http://localhost:5000${imageUrl}`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename || "imageLore-saved-image.png";
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Image downloaded");
    } catch (error) {
      console.error("Error downloading image:", error);
      toast.error("Failed to download image");
    }
  };

  // Generate avatar initials
  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.trim().split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();
    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  };

  // Generate consistent color from name
  const getAvatarColor = (name) => {
    if (!name) return "from-purple-600 to-pink-600";

    const colors = [
      "from-purple-600 to-pink-600",
      "from-blue-600 to-cyan-600",
      "from-green-600 to-emerald-600",
      "from-orange-600 to-red-600",
      "from-indigo-600 to-purple-600",
      "from-pink-600 to-rose-600",
      "from-teal-600 to-green-600",
      "from-violet-600 to-fuchsia-600",
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const handleEdit = () => {
    setEditedData(userData);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedData(userData);
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
        body: JSON.stringify(editedData),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      const data = await response.json();
      const person = data.Person || data.user || data;
      setUserData({
        fullName: person.fullName || editedData.fullName,
        email: person.email || editedData.email,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Failed to update profile. Please try again.");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-white text-xl flex items-center space-x-3">
          <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading profile...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden font-sans selection:bg-purple-500/30">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4 bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-1.5 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-slate-300 text-sm font-medium">
              Your Profile
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-slate-400 mb-3">
            Profile Settings
          </h1>
          <p className="text-slate-400 text-lg">
            Manage your account information and saved images
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column - Compact Profile Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Compact Profile Card */}
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              {/* Compact Header with Avatar */}
              <div className="relative h-28 bg-gradient-to-br from-purple-900/40 to-pink-900/40">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

                {/* Avatar */}
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2">
                  <div className="relative group">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${getAvatarColor(
                        userData.fullName,
                      )} flex items-center justify-center text-white text-2xl font-bold shadow-2xl border-4 border-slate-900 group-hover:scale-105 transition-transform duration-300`}
                    >
                      {getInitials(userData.fullName)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Content */}
              <div className="pt-12 pb-6 px-6">
                {/* Name Display */}
                <div className="text-center mb-4">
                  <h2 className="text-xl font-bold text-white mb-1">
                    {userData.fullName}
                  </h2>
                  <p className="text-slate-400 flex items-center justify-center text-sm">
                    <Mail className="w-3.5 h-3.5 mr-1.5" />
                    {userData.email}
                  </p>
                </div>

                {/* Edit Button */}
                {!isEditing && (
                  <div className="text-center mb-4">
                    <button
                      onClick={handleEdit}
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105"
                    >
                      <Edit2 className="w-3.5 h-3.5 mr-2" />
                      Edit Profile
                    </button>
                  </div>
                )}

                {/* Profile Information */}
                <div className="space-y-3">
                  {/* Full Name */}
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                    <label className="flex items-center text-xs font-semibold text-purple-300 mb-2">
                      <User className="w-3.5 h-3.5 mr-2" />
                      Full Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editedData.fullName}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            fullName: e.target.value,
                          })
                        }
                        className="w-full bg-slate-900/50 border border-purple-500/30 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors"
                        placeholder="Enter your full name"
                      />
                    ) : (
                      <p className="text-white text-sm font-medium">
                        {userData.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                    <label className="flex items-center text-xs font-semibold text-cyan-300 mb-2">
                      <Mail className="w-3.5 h-3.5 mr-2" />
                      Email Address
                    </label>
                    {isEditing ? (
                      <input
                        type="email"
                        value={editedData.email}
                        onChange={(e) =>
                          setEditedData({
                            ...editedData,
                            email: e.target.value,
                          })
                        }
                        className="w-full bg-slate-900/50 border border-cyan-500/30 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
                        placeholder="Enter your email"
                      />
                    ) : (
                      <p className="text-white text-sm font-medium">
                        {userData.email}
                      </p>
                    )}
                  </div>

                  {/* Action Buttons (when editing) */}
                  {isEditing && (
                    <div className="flex justify-center space-x-3 pt-2">
                      <button
                        onClick={handleSave}
                        className="inline-flex items-center px-5 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/25 hover:scale-105"
                      >
                        <Save className="w-3.5 h-3.5 mr-2" />
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        className="inline-flex items-center px-5 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm font-semibold rounded-full transition-all duration-300 border border-slate-600"
                      >
                        <X className="w-3.5 h-3.5 mr-2" />
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Expanded Saved Images Gallery */}
          <div className="lg:col-span-3">
            <div className="bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white flex items-center">
                  <ImageIcon className="w-5 h-5 mr-2 text-purple-400" />
                  Saved Images
                </h3>
                <span className="text-sm text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full">
                  {savedImages.length} images
                </span>
              </div>

              {isLoadingImages ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-slate-400 flex items-center space-x-3">
                    <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Loading images...</span>
                  </div>
                </div>
              ) : savedImages.length === 0 ? (
                <div className="text-center py-12">
                  <ImageIcon className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-2">No saved images yet</p>
                  <p className="text-slate-500 text-sm">
                    Generate and save images from the Image Creation page
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                  {savedImages.map((image) => (
                    <div
                      key={image._id}
                      className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 hover:border-purple-500/30 transition-all duration-300 cursor-pointer"
                      onClick={() => setSelectedImage(image)}
                    >
                      <img
                        src={`http://localhost:5000${image.imageUrl}`}
                        alt={image.prompt}
                        className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute top-2 right-2">
                          <div className="bg-purple-600/90 backdrop-blur-sm p-2 rounded-lg">
                            <ZoomIn className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-2 left-2 right-2">
                          <p className="text-white text-xs font-medium truncate">
                            {image.prompt.substring(0, 40)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Image Preview Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-slate-900/95 backdrop-blur-xl rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-500/10 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative p-6 border-b border-white/10 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-600/20 p-2 rounded-lg border border-purple-500/30">
                    <ImageIcon className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">
                      Image Preview
                    </h3>
                    <p className="text-slate-400 text-sm">
                      AI Generated Artwork
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="text-slate-400 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(95vh-200px)] custom-scrollbar">
              {/* Image Display */}
              <div className="relative bg-slate-800/50 rounded-2xl overflow-hidden border border-white/5 mb-6 group">
                <img
                  src={`http://localhost:5000${selectedImage.imageUrl}`}
                  alt={selectedImage.prompt}
                  className="w-full h-auto max-h-[60vh] object-contain"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Overlay controls for md+ screens (visible over image) */}
                <div className="hidden md:flex flex-col space-y-3 absolute top-4 right-4 z-50">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadImage(
                        selectedImage.imageUrl,
                        selectedImage.filename,
                      );
                    }}
                    className="flex items-center justify-center w-12 h-12 bg-black/60 hover:bg-black/80 text-white rounded-lg shadow-lg transition-colors"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteImage(selectedImage._id);
                    }}
                    className="flex items-center justify-center w-12 h-12 bg-red-900/60 hover:bg-red-900/80 text-white rounded-lg shadow-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Image Details */}
              <div className="space-y-4">
                {/* Prompt Section */}
                <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl p-5 border border-purple-500/20">
                  <div className="flex items-start space-x-3">
                    <div className="bg-purple-600/20 p-2 rounded-lg border border-purple-500/30 mt-1">
                      <FileText className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-purple-300 font-semibold text-sm mb-2">
                        Prompt
                      </p>
                      <p className="text-slate-200 text-sm leading-relaxed">
                        {selectedImage.prompt}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Date Section */}
                <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-4 border border-white/5">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
                      <Calendar className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-blue-300 font-semibold text-xs mb-1">
                        Created
                      </p>
                      <p className="text-slate-300 text-sm">
                        {new Date(selectedImage.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-white/10 bg-slate-900/50 md:hidden">
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() =>
                    downloadImage(
                      selectedImage.imageUrl,
                      selectedImage.filename,
                    )
                  }
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-purple-500/25 hover:scale-105"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
                <button
                  onClick={() => {
                    deleteImage(selectedImage._id);
                  }}
                  className="flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-red-500/25 hover:scale-105"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #9333ea, #ec4899);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #a855f7, #f472b6);
        }
      `}</style>
    </div>
  );
}

export default Profile;
