import React from 'react'

const History = () => {
  return (
    <section className="relative bg-white py-20 md:py-32 overflow-hidden">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-[0.03]">
        <span className="text-[25vw] font-black text-black leading-none tracking-tighter select-none">
          1985
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center mb-32">
        <div className="relative group">
          <div className="absolute top-6 left-6 w-full h-full border-[3px] border-[#CE1141] rounded-sm transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>

          <img
            className="relative z-10 w-full h-auto object-cover rounded-sm shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
            src="../jordan10.jpg"
            alt="Air Jordan 1 Chicago"
          />
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 uppercase italic tracking-tighter leading-[0.9] mb-8">
            Conheça a <br />
            <span className="text-[#CE1141]">história</span> <br />
            por trás do tênis
          </h2>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium border-l-4 border-gray-200 pl-6">
            Lançado em <span className="text-black font-bold">1985</span>, o Air Jordan 1 'Chicago' marcou o início de uma lenda. Criado para <span className="text-black font-bold">Michael Jordan</span>, foi o primeiro passo de uma parceria que revolucionaria o basquete e a moda.
            <br /><br />
            Com suas cores icônicas – vermelho, preto e branco – e a campanha 'proibida' pela NBA, o AJ1 se tornou um símbolo de ousadia e estilo, conquistando não só as quadras, mas a cultura pop mundial.
          </p>

          <div className="mt-8 pl-6">
            <span className="inline-block border-b-2 border-black pb-1 text-sm font-bold uppercase tracking-widest cursor-pointer hover:text-[#CE1141] hover:border-[#CE1141] transition-colors">
              Ler o Legado Completo
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center mb-32">
        <div className="order-2 md:order-1 flex flex-col justify-center relative">
          <span className="text-[#CE1141] font-bold tracking-[0.2em] text-sm uppercase mb-4 block">
            O Legado Imortal
          </span>

          <div className="relative">
            <span className="absolute -top-10 -left-6 text-9xl text-gray-100 font-serif leading-none -z-10">
              &ldquo;
            </span>

            <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
              Com sua proibição pela NBA e a campanha publicitária astuta da Nike, o Air Jordan 1 'Chicago' não só conquistou os fãs de basquete, mas também se firmou como um <span className="underline decoration-[#CE1141] decoration-4 underline-offset-4">ícone de cultura</span>.
            </p>

            <p className="mt-6 text-gray-600 leading-relaxed">
              O modelo tornou-se símbolo de rebeldia, superação e estilo, transformando Michael Jordan em um ícone global. Até hoje, o AJ1 segue como um marco da fusão entre esporte e moda, continuando a influenciar gerações.
            </p>
          </div>
        </div>

        <div className="order-1 md:order-2 relative group">
          <div className="absolute inset-0 bg-black transform translate-x-4 translate-y-4 rounded-sm transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6"></div>

          <img
            src="../jordan13.jpg"
            alt="Jordan em ação"
            className="relative z-10 w-full h-auto object-cover rounded-sm shadow-xl hover:scale-[1.02] transition-transform duration-700 ease-out"
          />

          <div className="absolute bottom-6 left-6 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 border-l-4 border-[#CE1141] shadow-lg">
            <span className="text-xs font-bold uppercase tracking-wider text-black">Ícone Global</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gray-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          <div className="relative overflow-hidden rounded-sm">
            <div className="absolute inset-0 bg-[#CE1141] mix-blend-multiply opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-20"></div>
            <img
              src="../donolegado.jpg"
              alt="Michael Jordan Títulos"
              className="w-full h-auto object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 z-0 text-[8rem] font-black text-gray-100 leading-none select-none -z-10">
            23
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 uppercase mb-6 tracking-tight">
            A Essência da <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CE1141] to-red-900">Excelência</span>
          </h3>

          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              O legado do Air Jordan 1 'Chicago' vai além das quadras. Ele traz consigo a essência de <strong className="text-black">Michael Jordan</strong>: a busca incessante pela excelência, a coragem de desafiar limites e a paixão por redefinir o que é possível.
            </p>
            <p>
              Criado por um dos maiores atletas de todos os tempos, o AJ1 carrega não apenas a história do basquete, mas a inspiração de um homem que transformou sua visão em uma cultura global, moldando não só o esporte, mas também a moda e o estilo de vida.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <div className="h-[2px] w-12 bg-[#CE1141]"></div>
            <span className="text-sm font-bold uppercase tracking-widest text-gray-400">The G.O.A.T.</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default History