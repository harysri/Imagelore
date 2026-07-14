// //client/src/Pages/Home.jsx
// import React from "react";
// import {
//   Sparkles,
//   Image,
//   FileText,
//   Zap,
//   Upload,
//   Wand2,
//   ArrowRight,
// } from "lucide-react";
// import { Link } from "react-router-dom";
// import { motion } from "framer-motion";

// const Home = () => {
//   // Animation Variants
//   const fadeInUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//       },
//     },
//   };

//   const features = [
//     {
//       icon: <Wand2 className="w-8 h-8 text-pink-400" />,
//       title: "Text-to-Image",
//       desc: "Transform your words into breathtaking visuals. Perfect for concept art, social media, and presentations.",
//       gradient: "from-purple-900/40 to-pink-900/40",
//       border: "hover:border-pink-500/50",
//     },
//     {
//       icon: <FileText className="w-8 h-8 text-cyan-400" />,
//       title: "Image-to-Description",
//       desc: "Upload any image and receive comprehensive details. Enhance accessibility, SEO, and content understanding.",
//       gradient: "from-blue-900/40 to-cyan-900/40",
//       border: "hover:border-cyan-500/50",
//     },
//     {
//       icon: <Zap className="w-8 h-8 text-emerald-400" />,
//       title: "Lightning Fast",
//       desc: "Experience near-instant results with our optimized AI infrastructure. Iterate quickly and maintain your flow.",
//       gradient: "from-emerald-900/40 to-teal-900/40",
//       border: "hover:border-emerald-500/50",
//     },
//     {
//       icon: <Image className="w-8 h-8 text-orange-400" />,
//       title: "High Quality",
//       desc: "Professional standards with sharp details and accurate colors. Download in multiple formats and resolutions.",
//       gradient: "from-orange-900/40 to-red-900/40",
//       border: "hover:border-orange-500/50",
//     },
//   ];

//   const academicFeatures = [
//     {
//       subject: "Mathematics",
//       icon: "📐",
//       desc: "Solve equations, explain step-by-step solutions, and master mathematical concepts from algebra to calculus.",
//       examples: ["Quadratic equations", "Calculus derivatives", "Statistics"],
//     },
//     {
//       subject: "Science",
//       icon: "🔬",
//       desc: "Understand complex scientific principles with clear explanations of physics, chemistry, and biology concepts.",
//       examples: ["Photosynthesis", "Newton's laws", "Chemical reactions"],
//     },
//     {
//       subject: "History",
//       icon: "📜",
//       desc: "Explore historical events, timelines, and biographies with comprehensive summaries and context.",
//       examples: ["World wars", "Ancient civilizations", "Historical figures"],
//     },
//   ];

//   const steps = [
//     {
//       title: "Choose Your Mode",
//       desc: "Select between Text-to-Image generation or Image-to-Description analysis based on your creative needs.",
//     },
//     {
//       title: "Provide Your Input",
//       desc: "Enter a detailed text description or upload your image using the drag-and-drop interface.",
//     },
//     {
//       title: "Let AI Work Its Magic",
//       desc: "Click generate and watch as our advanced AI processes your request within seconds.",
//     },
//     {
//       title: "Review and Download",
//       desc: "Examine your results, refine prompts if needed, and download your assets.",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-slate-950 relative overflow-hidden font-sans selection:bg-purple-500/30">
//       {/* Background Ambience */}
//       <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />
//       <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />

//       <div className="container mx-auto px-6 py-16 relative z-10">
//         {/* Hero Section */}
//         <motion.div
//           initial="hidden"
//           animate="visible"
//           variants={fadeInUp}
//           className="text-center mb-20"
//         >
//           <div className="inline-flex items-center justify-center mb-6 bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-1.5 backdrop-blur-sm shadow-sm">
//             <Sparkles className="w-4 h-4 text-purple-400 mr-2" />
//             <span className="text-slate-300 text-sm font-medium">
//               Next Gen AI Creativity
//             </span>
//           </div>

//           <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-slate-400 mb-6 tracking-tight">
//             ImageLore
//           </h1>

//           <p className="text-2xl text-purple-200/90 mb-6 font-light">
//             Transform Words into Visual Stories
//           </p>

//           <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
//             Unleash your creativity with AI-powered image generation. Create
//             stunning visuals from text descriptions or extract detailed insights
//             from your images.
//           </p>

//           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//             <Link to="/signup">
//               <button className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:from-purple-500 hover:to-pink-500 hover:shadow-lg hover:shadow-purple-500/25 ring-offset-2 focus:ring-2 ring-purple-500">
//                 <span>Get Started Now</span>
//                 <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//               </button>
//             </Link>
//           </motion.div>
//         </motion.div>

//         {/* About Section */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5 }}
//           className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 mb-20 border border-white/10 shadow-2xl relative overflow-hidden"
//         >
//           <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

//           <div className="relative z-10">
//             <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
//               <Zap className="w-8 h-8 text-yellow-400 mr-3 fill-yellow-400/20" />
//               About ImageLore
//             </h2>
//             <div className="grid md:grid-cols-2 gap-8 text-slate-300 text-lg leading-relaxed">
//               <p>
//                 ImageLore is a cutting-edge AI platform that bridges the gap
//                 between imagination and reality. Whether you're an artist,
//                 designer, marketer, or creative enthusiast, our dual-mode system
//                 empowers you to bring ideas to life.
//               </p>
//               <p>
//                 Powered by state-of-the-art machine learning models, ImageLore
//                 delivers professional-quality results in seconds, making
//                 advanced AI technology accessible to everyone without complex
//                 setups.
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         {/* Features Section */}
//         <div className="mb-24">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="text-center mb-12"
//           >
//             <h2 className="text-4xl font-bold text-white mb-4">
//               Powerful Features
//             </h2>
//             <p className="text-slate-400">
//               Everything you need to create and analyze
//             </p>
//           </motion.div>

//           <motion.div
//             variants={staggerContainer}
//             initial="hidden"
//             whileInView="visible"
//             viewport={{ once: true }}
//             className="grid md:grid-cols-2 gap-6"
//           >
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 variants={fadeInUp}
//                 whileHover={{ y: -5 }}
//                 className={`bg-gradient-to-br ${feature.gradient} backdrop-blur-md rounded-2xl p-8 border border-white/5 transition-all duration-300 ${feature.border} group`}
//               >
//                 <div className="bg-slate-950/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
//                   {feature.icon}
//                 </div>
//                 <h3 className="text-2xl font-bold text-white mb-3">
//                   {feature.title}
//                 </h3>
//                 <p className="text-slate-300 leading-relaxed opacity-90">
//                   {feature.desc}
//                 </p>
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>

//         {/* Tutorial Section */}
//         <div className="bg-slate-900/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-800 mb-24">
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="flex items-center mb-12"
//           >
//             <div className="bg-purple-500/20 p-3 rounded-lg mr-4">
//               <Upload className="w-8 h-8 text-purple-400" />
//             </div>
//             <div>
//               <h2 className="text-3xl font-bold text-white">How it Works</h2>
//               <p className="text-slate-400 mt-1">
//                 Four simple steps to mastery
//               </p>
//             </div>
//           </motion.div>

//           <div className="relative">
//             {/* Connecting Line */}
//             <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-purple-900 to-transparent opacity-30" />

//             <div className="space-y-12">
//               {steps.map((step, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, x: -20 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true, margin: "-50px" }}
//                   transition={{ delay: index * 0.1 }}
//                   className="flex items-start relative"
//                 >
//                   <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-slate-900 border border-purple-500/30 rounded-full flex items-center justify-center text-white font-bold text-xl relative z-10 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
//                     <span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400">
//                       {index + 1}
//                     </span>
//                   </div>
//                   <div className="ml-8 pt-2">
//                     <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
//                       {step.title}
//                     </h3>
//                     <p className="text-slate-400 leading-relaxed max-w-2xl">
//                       {step.desc}
//                     </p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Askademia Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="mb-24"
//         >
//           <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900/60 to-violet-950/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
//             {/* Decorative Elements */}
//             <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -ml-36 -mt-36 pointer-events-none" />
//             <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl -mr-48 -mb-48 pointer-events-none" />

//             <div className="relative z-10">
//               {/* Header */}
//               <div className="text-center mb-12">
//                 <div className="inline-flex items-center justify-center mb-4 bg-indigo-500/20 border border-indigo-500/30 rounded-full px-4 py-2 backdrop-blur-sm">
//                   <Sparkles className="w-4 h-4 text-indigo-400 mr-2" />
//                   <span className="text-indigo-300 text-sm font-semibold">
//                     New Feature
//                   </span>
//                 </div>

//                 <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 mb-4">
//                   Askademia
//                 </h2>

//                 <p className="text-xl text-indigo-200/90 mb-3 font-medium">
//                   Your AI-Powered Academic Companion
//                 </p>

//                 <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
//                   Get instant help with homework, exam prep, and learning. From
//                   solving complex equations to explaining scientific phenomena,
//                   Askademia makes learning easier and more engaging.
//                 </p>
//               </div>

//               {/* Academic Features Grid */}
//               <div className="grid md:grid-cols-3 gap-6 mb-10">
//                 {academicFeatures.map((feature, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     whileInView={{ opacity: 1, y: 0 }}
//                     viewport={{ once: true }}
//                     transition={{ delay: index * 0.1 }}
//                     whileHover={{ y: -8 }}
//                     className="bg-slate-900/70 backdrop-blur-md rounded-2xl p-6 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 group"
//                   >
//                     <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                       {feature.icon}
//                     </div>
//                     <h3 className="text-2xl font-bold text-white mb-3">
//                       {feature.subject}
//                     </h3>
//                     <p className="text-slate-300 mb-4 leading-relaxed">
//                       {feature.desc}
//                     </p>
//                     <div className="flex flex-wrap gap-2">
//                       {feature.examples.map((example, i) => (
//                         <span
//                           key={i}
//                           className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30"
//                         >
//                           {example}
//                         </span>
//                       ))}
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Smart Responses Section */}
//               <div className="bg-slate-900/50 rounded-2xl p-8 border border-indigo-500/20 mb-8">
//                 <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
//                   <Zap className="w-6 h-6 text-yellow-400 mr-2 fill-yellow-400/20" />
//                   Smart AI Responses
//                 </h3>
//                 <div className="grid md:grid-cols-3 gap-6 text-center">
//                   <div>
//                     <div className="text-3xl mb-2">🧮</div>
//                     <h4 className="font-bold text-indigo-300 mb-2">
//                       Math Solutions
//                     </h4>
//                     <p className="text-slate-400 text-sm">
//                       Step-by-step equation solving with detailed explanations
//                     </p>
//                   </div>
//                   <div>
//                     <div className="text-3xl mb-2">⚗️</div>
//                     <h4 className="font-bold text-violet-300 mb-2">
//                       Science Concepts
//                     </h4>
//                     <p className="text-slate-400 text-sm">
//                       Clear explanations of complex scientific principles
//                     </p>
//                   </div>
//                   <div>
//                     <div className="text-3xl mb-2">🏛️</div>
//                     <h4 className="font-bold text-purple-300 mb-2">
//                       History Insights
//                     </h4>
//                     <p className="text-slate-400 text-sm">
//                       Comprehensive summaries of events and timelines
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* CTA Button */}
//               <div className="text-center">
//                 <motion.div
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   <Link to="/signup">
//                     <button className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 ring-offset-2 focus:ring-2 ring-indigo-500">
//                       <span>Try Askademia Now</span>
//                       <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
//                     </button>
//                   </Link>
//                 </motion.div>
//                 <p className="text-slate-500 text-sm mt-4">
//                   Free to use • Instant answers • Available 24/7
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Bottom CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mt-24 pb-12"
//         >
//           <h3 className="text-3xl font-bold text-white mb-6">
//             Ready to create?
//           </h3>
//           <p className="text-slate-400 mb-8">
//             Join thousands of creators using ImageLore today.
//           </p>
//           <Link to="/signup">
//             <button className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-4 px-12 rounded-full border border-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]">
//               Start for Free
//             </button>
//           </Link>
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Home;

// client/src/Pages/Home.jsx
import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Image,
  FileText,
  Zap,
  Upload,
  Wand2,
  ArrowRight,
  Mic,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const Home = () => {
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Updated Features Array with Image to Voice
  const features = [
    {
      icon: <Wand2 className="w-8 h-8 text-pink-400" />,
      title: "Text-to-Image",
      desc: "Transform your words into breathtaking visuals. Perfect for concept art, social media, and presentations.",
      gradient: "from-purple-900/40 to-pink-900/40",
      border: "hover:border-pink-500/50",
    },
    {
      icon: <FileText className="w-8 h-8 text-cyan-400" />,
      title: "Image-to-Description",
      desc: "Upload any image and receive comprehensive details. Enhance accessibility, SEO, and content understanding.",
      gradient: "from-blue-900/40 to-cyan-900/40",
      border: "hover:border-cyan-500/50",
    },
    {
      icon: <Mic className="w-8 h-8 text-violet-400" />, // NEW: Mic icon
      title: "Image-to-Voice", // NEW
      desc: "Convert images into spoken descriptions. Perfect for accessibility, audio guides, and hands-free content consumption.", // NEW
      gradient: "from-violet-900/40 to-purple-900/40", // NEW
      border: "hover:border-violet-500/50", // NEW
    },
    {
      icon: <Zap className="w-8 h-8 text-emerald-400" />,
      title: "Lightning Fast",
      desc: "Experience near-instant results with our optimized AI infrastructure. Iterate quickly and maintain your flow.",
      gradient: "from-emerald-900/40 to-teal-900/40",
      border: "hover:border-emerald-500/50",
    },
    {
      icon: <Image className="w-8 h-8 text-orange-400" />,
      title: "High Quality",
      desc: "Professional standards with sharp details and accurate colors. Download in multiple formats and resolutions.",
      gradient: "from-orange-900/40 to-red-900/40",
      border: "hover:border-orange-500/50",
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-400" />, // NEW
      title: "Secure & Private",
      desc: "Your data is encrypted and secure. We prioritize your privacy with enterprise-grade security measures.",
      gradient: "from-blue-900/40 to-indigo-900/40",
      border: "hover:border-blue-500/50",
    },
  ];

  // Carousel Data
  const carouselSlides = [
    {
      icon: <Wand2 className="w-16 h-16 text-pink-400" />,
      title: "Text to Image",
      subtitle: "Create from Words",
      desc: "Describe your vision and watch it come to life with stunning AI-generated artwork.",
      color: "from-pink-500 to-purple-600",
    },
    {
      icon: <FileText className="w-16 h-16 text-cyan-400" />,
      title: "Image to Description",
      subtitle: "Understand Visuals",
      desc: "Upload any image and get detailed, insightful descriptions powered by advanced AI vision.",
      color: "from-cyan-500 to-blue-600",
    },
    {
      icon: <Volume2 className="w-16 h-16 text-violet-400" />,
      title: "Image to Voice",
      subtitle: "Listen to Images",
      desc: "Transform visual content into natural speech. The perfect accessibility companion.",
      color: "from-violet-500 to-purple-600",
    },
    {
      icon: <Sparkles className="w-16 h-16 text-indigo-400" />,
      title: "Askademia",
      subtitle: "AI Learning Assistant",
      desc: "Your personal tutor for math, science, and history. Learn smarter, not harder.",
      color: "from-indigo-500 to-violet-600",
    },
  ];

  const academicFeatures = [
    {
      subject: "Mathematics",
      icon: "📐",
      desc: "Solve equations, explain step-by-step solutions, and master mathematical concepts from algebra to calculus.",
      examples: ["Quadratic equations", "Calculus derivatives", "Statistics"],
    },
    {
      subject: "Science",
      icon: "🔬",
      desc: "Understand complex scientific principles with clear explanations of physics, chemistry, and biology concepts.",
      examples: ["Photosynthesis", "Newton's laws", "Chemical reactions"],
    },
    {
      subject: "History",
      icon: "📜",
      desc: "Explore historical events, timelines, and biographies with comprehensive summaries and context.",
      examples: ["World wars", "Ancient civilizations", "Historical figures"],
    },
  ];

  const steps = [
    {
      title: "Choose Your Mode",
      desc: "Select between Text-to-Image generation or Image-to-Description analysis based on your creative needs.",
    },
    {
      title: "Provide Your Input",
      desc: "Enter a detailed text description or upload your image using the drag-and-drop interface.",
    },
    {
      title: "Let AI Work Its Magic",
      desc: "Click generate and watch as our advanced AI processes your request within seconds.",
    },
    {
      title: "Review and Download",
      desc: "Examine your results, refine prompts if needed, and download your assets.",
    },
  ];

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [carouselSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length,
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 relative overflow-hidden font-sans selection:bg-purple-500/30">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Hero Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center mb-6 bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-1.5 backdrop-blur-sm shadow-sm">
            <Sparkles className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-slate-300 text-sm font-medium">
              Next Gen AI Creativity
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-slate-400 mb-6 tracking-tight">
            ImageLore
          </h1>

          <p className="text-2xl text-purple-200/90 mb-6 font-light">
            Transform Words into Visual Stories
          </p>

          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Unleash your creativity with AI-powered image generation. Create
            stunning visuals from text descriptions or extract detailed insights
            from your images.
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/signup">
              <button className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-purple-600 to-blue-400 rounded-full hover:from-purple-500 hover:to-blue-500 hover:shadow-lg hover:shadow-purple-500/25 ring-offset-2 focus:ring-2 ring-purple-500">
                <span>Get Started Now</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </motion.div>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-900/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 mb-20 border border-white/10 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />

          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Zap className="w-8 h-8 text-yellow-400 mr-3 fill-yellow-400/20" />
              About ImageLore
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-slate-300 text-lg leading-relaxed">
              <p>
                ImageLore is a cutting-edge AI platform that bridges the gap
                between imagination and reality. Whether you're an artist,
                designer, marketer, or creative enthusiast, our dual-mode system
                empowers you to bring ideas to life.
              </p>
              <p>
                Powered by state-of-the-art machine learning models, ImageLore
                delivers professional-quality results in seconds, making
                advanced AI technology accessible to everyone without complex
                setups.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Powerful Features
            </h2>
            <p className="text-slate-400">
              Everything you need to create and analyze
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className={`bg-gradient-to-br ${feature.gradient} backdrop-blur-md rounded-2xl p-8 border border-white/5 transition-all duration-300 ${feature.border} group`}
              >
                <div className="bg-slate-950/50 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-300 leading-relaxed opacity-90">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* NEW: Interactive Carousel Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="bg-slate-900/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-800 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Explore Our Tools
                </h2>
                <p className="text-slate-400">
                  Swipe through our AI-powered capabilities
                </p>
              </div>

              {/* Carousel Container */}
              <div className="relative max-w-4xl mx-auto">
                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 w-12 h-12 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-white hover:bg-purple-600/80 hover:border-purple-500 transition-all duration-300 backdrop-blur-sm"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 w-12 h-12 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center text-white hover:bg-purple-600/80 hover:border-purple-500 transition-all duration-300 backdrop-blur-sm"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Slides */}
                <div className="overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className={`bg-gradient-to-br ${carouselSlides[currentSlide].color} p-8 md:p-12 rounded-2xl text-center relative overflow-hidden`}
                    >
                      {/* Card Background Effect */}
                      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" />

                      <div className="relative z-10">
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 mb-6"
                        >
                          {carouselSlides[currentSlide].icon}
                        </motion.div>

                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                          className="text-white/80 text-sm font-semibold uppercase tracking-wider mb-2"
                        >
                          {carouselSlides[currentSlide].subtitle}
                        </motion.p>

                        <motion.h3
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                          className="text-3xl md:text-4xl font-bold text-white mb-4"
                        >
                          {carouselSlides[currentSlide].title}
                        </motion.h3>

                        <motion.p
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.5 }}
                          className="text-white/90 text-lg max-w-lg mx-auto leading-relaxed"
                        >
                          {carouselSlides[currentSlide].desc}
                        </motion.p>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="mt-8"
                        >
                          <Link to="/image-creation">
                            <button className="bg-white/20 hover:bg-white/30 text-white font-semibold py-3 px-8 rounded-full border border-white/30 transition-all duration-300 hover:scale-105 backdrop-blur-sm">
                              Try It Now
                            </button>
                          </Link>
                        </motion.div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center gap-2 mt-6">
                  {carouselSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentSlide
                          ? "w-8 bg-purple-500"
                          : "bg-slate-600 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tutorial Section */}
        <div className="bg-slate-900/40 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-slate-800 mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center mb-12"
          >
            <div className="bg-purple-500/20 p-3 rounded-lg mr-4">
              <Upload className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">How it Works</h2>
              <p className="text-slate-400 mt-1">
                Four simple steps to mastery
              </p>
            </div>
          </motion.div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-600 via-purple-900 to-transparent opacity-30" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start relative"
                >
                  <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 bg-slate-900 border border-purple-500/30 rounded-full flex items-center justify-center text-white font-bold text-xl relative z-10 shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400">
                      {index + 1}
                    </span>
                  </div>
                  <div className="ml-8 pt-2">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 leading-relaxed max-w-2xl">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Askademia Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-24"
        >
          <div className="bg-gradient-to-br from-indigo-950/60 via-slate-900/60 to-violet-950/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-indigo-500/20 shadow-2xl relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl -ml-36 -mt-36 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl -mr-48 -mb-48 pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center justify-center mb-4 bg-indigo-500/20 border border-indigo-500/30 rounded-full px-4 py-2 backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 text-indigo-400 mr-2" />
                  <span className="text-indigo-300 text-sm font-semibold">
                    New Feature
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-violet-300 mb-4">
                  Askademia
                </h2>

                <p className="text-xl text-indigo-200/90 mb-3 font-medium">
                  Your AI-Powered Academic Companion
                </p>

                <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
                  Get instant help with homework, exam prep, and learning. From
                  solving complex equations to explaining scientific phenomena,
                  Askademia makes learning easier and more engaging.
                </p>
              </div>

              {/* Academic Features Grid */}
              <div className="grid md:grid-cols-3 gap-6 mb-10">
                {academicFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="bg-slate-900/70 backdrop-blur-md rounded-2xl p-6 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 group"
                  >
                    <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {feature.subject}
                    </h3>
                    <p className="text-slate-300 mb-4 leading-relaxed">
                      {feature.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {feature.examples.map((example, i) => (
                        <span
                          key={i}
                          className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Smart Responses Section */}
              <div className="bg-slate-900/50 rounded-2xl p-8 border border-indigo-500/20 mb-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-yellow-400 mr-2 fill-yellow-400/20" />
                  Smart AI Responses
                </h3>
                <div className="grid md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-3xl mb-2">🧮</div>
                    <h4 className="font-bold text-indigo-300 mb-2">
                      Math Solutions
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Step-by-step equation solving with detailed explanations
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl mb-2">⚗️</div>
                    <h4 className="font-bold text-violet-300 mb-2">
                      Science Concepts
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Clear explanations of complex scientific principles
                    </p>
                  </div>
                  <div>
                    <div className="text-3xl mb-2">🏛️</div>
                    <h4 className="font-bold text-purple-300 mb-2">
                      History Insights
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Comprehensive summaries of events and timelines
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to="/signup">
                    <button className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-white transition-all duration-200 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-full hover:from-indigo-500 hover:to-violet-500 hover:shadow-lg hover:shadow-indigo-500/30 ring-offset-2 focus:ring-2 ring-indigo-500">
                      <span>Try Askademia Now</span>
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </motion.div>
                <p className="text-slate-500 text-sm mt-4">
                  Free to use • Instant answers • Available 24/7
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-24 pb-12"
        >
          <h3 className="text-3xl font-bold text-white mb-6">
            Ready to create?
          </h3>
          <p className="text-slate-400 mb-8">
            Join thousands of creators using ImageLore today.
          </p>
          <Link to="/signup">
            <button className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-4 px-12 rounded-full border border-purple-500/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)]">
              Start for Free
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
