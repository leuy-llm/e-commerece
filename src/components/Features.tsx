import { CheckCircle, Shield, Zap, Smartphone } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Zap className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-indigo-500" />,
      title: "Fast Performance",
      subtext: "Optimized for speed and efficiency to deliver a smooth user experience.",
    },
    {
      icon: <Shield className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-green-500" />,
      title: "Secure & Reliable",
      subtext: "Built with security best practices to keep your data safe at all times.",
    },
    {
      icon: <Smartphone className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-pink-500" />,
      title: "Responsive Design",
      subtext: "Seamlessly adapts to desktops, tablets, and mobile devices.",
    },
    {
      icon: <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-blue-500" />,
      title: "Easy to Use",
      subtext: "Clean interface that makes it simple to get started right away.",
    },
  ];

  return (
    <section className="bg-gray-100 py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 font-lato">
          Powerful <span className="text-indigo-600 font-lato">Features</span>
        </h2>
        <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 sm:mb-12 font-lato">
          Everything you need to build, scale, and grow your business with ease.
        </p>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-6 sm:p-8 flex flex-col items-center text-center font-lato">
              <div className="mb-4 sm:mb-6">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 font-lato">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm sm:text-base md:text-base font-lato">{feature.subtext}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
