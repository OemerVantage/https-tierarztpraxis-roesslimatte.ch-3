const Team = () => {
  return (
    <section className="bg-[#f5f0e8] py-12 lg:py-16">
      <div className="w-full px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-[#1a2332] text-3xl lg:text-4xl font-heading font-bold mb-2 tracking-tight">
            Begegnung & Anliegen
          </h2>
          <p className="text-[#1a2332]/60 text-sm">
            Unser Team steht Ihnen mit Herz und Fachwissen zur Seite
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Left - Image */}
          <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
            <img
              src="/images/asset_5.jpg"
              alt="Tierarzt mit Golden Retriever"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Gold Card */}
          <div className="bg-[#c9a962] rounded-lg p-8 lg:p-10 flex flex-col justify-center">
            <span className="text-[#1a2332]/70 text-xs uppercase tracking-wider mb-3">
              Willkommen bei uns
            </span>
            <h3 className="text-[#1a2332] text-2xl lg:text-3xl font-heading font-bold mb-4 leading-tight">
              Herzlich willkommen<br />
              in unserer Praxis
            </h3>
            <p className="text-[#1a2332]/80 text-sm mb-6 leading-relaxed">
              Wir sind ein engagiertes Team von Tierärzten und Tierarzthelferinnen,
              das sich mit Leidenschaft um das Wohlbefinden Ihrer Tiere kümmert.
              Mit modernster Technik und viel Herzblut bieten wir die bestmögliche
              Versorgung für Ihre tierischen Familienmitglieder.
            </p>
            <a
              href="#team"
              className="inline-flex items-center text-[#1a2332] font-semibold text-sm hover:underline"
            >
              Unser Team kennenlernen
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
