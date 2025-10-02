import { motion, type Variants, easeOut } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Award, Briefcase, Code } from "lucide-react";
import me from "../assets/me.jpg";

const About = () => {
  // Animation variants
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut }, // ✅ use imported easeOut
    },
  };
  
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };
  
  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: easeOut },
    },
  };
  
  const cardVariants: Variants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };

  const stats = [
    { icon: Award, value: "5+", label: "Years Experience" },
    { icon: Briefcase, value: "9+", label: "Projects Completed" },
    { icon: Code, value: "100%", label: "Passion & Dedication" },
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Section */}
        <motion.div variants={itemVariants} className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl font-lato sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            <span className="text-red-500">A</span>bout Me
          </h1>
          <p className="text-lg sm:text-xl font-lato text-gray-600 max-w-2xl mx-auto">
            Passionate developer creating beautiful digital experiences
          </p>
        </motion.div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Image Card */}
          <motion.div variants={imageVariants} className="flex justify-center items-center">
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-2xl opacity-30"
                animate={{
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <img
                src={me}
                alt="Profile"
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 object-cover rounded-3xl shadow-2xl border-4 border-white"
              />
              <motion.div
                className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl p-4"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <div className="text-center">
                  <p className="text-3xl font-bold​ font-lato text-blue-600">5+</p>
                  <p className="text-sm text-gray-600 font-lato">Years</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Info Card */}
          <motion.div variants={cardVariants} className="flex flex-col justify-center">
            <div className=" rounded-2xl p-6 sm:p-8 lg:p-10">
              <h2 className="text-3xl font-epunda sm:text-4xl font-bold text-gray-800 mb-4">
                Lom Leuy (<span className="font-khmer text-3xl">ឡុំ​ ឡឺយ</span>)
              </h2>
              <p className="text-xl text-blue-600 font-lato font-semibold mb-6">
                 Full Stack Web Developer
              </p>
              <p className="text-gray-600 font-lato leading-relaxed mb-6">
                I'm a passionate developer with expertise in building modern web applications. 
                I love creating intuitive user interfaces and solving complex problems with clean, 
                efficient code. With over 5 years of experience, I've helped numerous clients 
                bring their digital visions to life.
              </p>

              {/* Contact Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail size={20} className="text-blue-600" />
                  <span className="font-lato">leuylom022@gmail.com</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone size={20} className="text-blue-600" />
                  <span className="font-lato">097 58 94 543</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin size={20} className="text-blue-600" />
                  <span className="font-lato">Siem Reap, Cambodia</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <motion.a
                  href="https://github.com/leuy-llm"
                  target="_blank"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-blue-100 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Github size={24} />
                </motion.a>
                <motion.a
                  href="https://www.linkedin.com/in/leuy-llm/"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-blue-100 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Linkedin size={24} />
                </motion.a>
                <motion.a
                  href="https://twitter.com/leuy_llm"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-blue-100 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  <Twitter size={24} />
                </motion.a>
                <motion.a
                  href="https://portfolio.leuyllm.com"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 bg-blue-100 rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors"
                >
                  Portfolio
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        {/* <motion.div
          variants={containerVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-2xl shadow-lg p-6 text-center"
            >
              <stat.icon className="w-10 h-10 mx-auto mb-3 text-blue-600" />
              <p className="text-3xl sm:text-4xl font-bold text-gray-800 mb-1">
                {stat.value}
              </p>
              <p className="text-sm sm:text-base text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div> */}
        <motion.section
        variants={containerVariants}
        className="py-12"
      >
        <div className="max-w-7xl  mx-auto grid grid-cols-2 sm:grid-cols-4 text-center gap-8">
            {
                stats.map((stat, index) => (
                    <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className=" rounded-2xl shadow-xl p-6 text-center"
                  >
                    <stat.icon className="w-10 h-10 mx-auto mb-3 text-red-600" />
                    <h3 className="text-3xl font-bold font-lato text-red-500">{stat.value}</h3>
                    <p className="text-gray-600 font-lato">{stat.label}</p>
                  </motion.div>
                ))
            }
          {/* <div >
            <h3 className="text-3xl font-bold font-lato text-red-500">6+</h3>
            <p className="text-gray-600 font-lato">Projects Completed</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold font-lato text-red-500">3+</h3>
            <p className="text-gray-600 font-lato">Years Experience</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold font-lato text-red-500">10+</h3>
            <p className="text-gray-600 font-lato">Happy Clients</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold font-lato text-red-500">100%</h3>
            <p className="text-gray-600 font-lato">Passion & Dedication</p>
          </div> */}
        </div>
      </motion.section>

   
        {/* Skills Section */}

        {/* CTA Section */}
        
      <motion.div variants={itemVariants} className="mt-16 text-center">
            <h2 className="text-3xl font-bold font-lato text-gray-900">
          Let’s <span className="text-red-500">Work Together</span>
        </h2>
        <p className="text-gray-600 font-lato mt-2">
          Have a project or an idea? I’d love to help bring it to life.
        </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 px-6 py-3 bg-red-500 cursor-pointer font-lato text-white font-semibold rounded-lg hover:bg-red-600 transitio"
          >
           Contact Me
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default About;