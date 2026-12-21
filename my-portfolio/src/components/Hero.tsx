import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen bg-[#0B0B1D] flex items-center pt-24">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}

          <div>

            <p className="text-gray-400 text-xl mb-3">
              Hi, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Krupakar
            </h1>

            <h2 className="text-purple-500 text-3xl font-semibold mb-3">
              Software Engineer
            </h2>

            <h3 className="text-purple-300 text-xl mb-8">
              Java Developer | Automation Enthusiast
            </h3>

            <p className="text-gray-400 leading-8 max-w-xl mb-10">
              Recent B.Tech graduate with hands-on experience in
              Java, DSA, API Testing, UI Automation and Full-Stack
              Development. Passionate about building scalable
              solutions and solving real-world problems.
            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mb-10">

              <a
                href="/resume.pdf"
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition"
              >
                Download CV
              </a>

              <a
                href="#projects"
                className="border border-gray-500 hover:border-purple-500 text-white px-6 py-3 rounded-lg transition"
              >
                View Projects
              </a>

            </div>

            {/* Social Icons */}

            <div className="flex gap-6">

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-2xl hover:text-purple-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-white text-2xl hover:text-purple-500 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:krupakar2411@gmail.com"
                className="text-white text-2xl hover:text-purple-500 transition"
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="flex justify-center">

            <div className="relative">

              {/* Glow */}
              <div className="absolute inset-0 bg-purple-600 blur-[120px] opacity-30 rounded-full"></div>

              {/* Outer Circle */}
              <div className="relative w-[350px] h-[350px] border border-purple-500 rounded-full flex items-center justify-center">

                {/* Ring 1 */}
                <div className="absolute w-[420px] h-[420px] border border-purple-900 rounded-full"></div>

                {/* Ring 2 */}
                <div className="absolute w-[500px] h-[500px] border border-purple-950 rounded-full"></div>

                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-[300px] h-[300px] rounded-full object-cover border-4 border-purple-500"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;