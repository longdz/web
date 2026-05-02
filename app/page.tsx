const projects = [
  {
    title: "Hệ thống xử lý dữ liệu đo lường",
    description:
      "Nghiên cứu các phương pháp xây dựng đặc tuyến hiệu chuẩn cảm biến và xử lý sai số đo.",
    tags: ["Python", "Metrology", "Data Analysis"],
  },
  {
    title: "ESP32 Calibration Tool",
    description:
      "Mô phỏng hệ thống thu thập dữ liệu cảm biến và xây dựng hàm hiệu chuẩn bằng phương pháp bình phương tối thiểu.",
    tags: ["ESP32", "Arduino", "Regression"],
  },
  {
    title: "Portfolio Website",
    description:
      "Website cá nhân giới thiệu hồ sơ, kỹ năng, dự án và thông tin liên hệ.",
    tags: ["Next.js", "Vercel", "Tailwind"],
  },
];

const skills = [
  "Python",
  "C/C++",
  "Arduino",
  "ESP32",
  "MATLAB",
  "Data Analysis",
  "Metrology",
  "Next.js",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
        {/* Hero */}
        <div className="grid gap-10 md:grid-cols-[1.4fr_0.8fr] md:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
              Personal Website
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Xin chào, tôi là{" "}
              <span className="text-cyan-400">Long</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              I am a PhD student at Tomsk Polytechnic University, Russian Federation focusing on metrology, sensor calibration,
              measurement data processing, embedded systems, and scientific computing.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                Xem dự án
              </a>

              <a
                href="#contact"
                className="rounded-full border border-slate-600 px-6 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Liên hệ
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
            <img
              src="/avatar.jpg"
              alt="Avatar"
              className="aspect-square rounded-2xl object-cover"
            />
            <h2 className="mt-6 text-2xl font-bold">Long</h2>
            <p className="mt-2 text-slate-400">
              PhD Student · Measurement Data Processing
            </p>
          </div>
        </div>

        {/* About */}
        <section id="about">
          <h2 className="text-3xl font-bold">Giới thiệu</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-300">
            Website này được tạo để giới thiệu hồ sơ cá nhân, định hướng nghiên
            cứu, kỹ năng lập trình, các dự án đã thực hiện và thông tin liên hệ.
            Đây có thể dùng như một CV online hoặc portfolio học thuật.
          </p>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-3xl font-bold">Kỹ năng</h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <h2 className="text-3xl font-bold">Dự án nổi bật</h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-400"
              >
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-800 px-3 py-1 text-xs text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="rounded-3xl border border-slate-800 bg-slate-900 p-8"
        >
          <h2 className="text-3xl font-bold">Liên hệ</h2>

          <p className="mt-4 leading-8 text-slate-300">
            Bạn có thể liên hệ với tôi qua email hoặc các nền tảng học thuật.
          </p>

          <div className="mt-6 space-y-3 text-slate-300">
            <p>
              Email:{" "}
              <a
                href="mailto:ck00016@tpu.ru"
                className="text-cyan-400 hover:underline"
              >
                ck00016@tpu.ru
              </a>
            </p>
            <p>GitHub: github.com/longdz</p>
            <p>LinkedIn: linkedin.com/in/your-profile</p>
          </div>
        </section>
      </section>
    </main>
  );
}