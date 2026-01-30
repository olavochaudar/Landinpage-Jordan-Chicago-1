import React, { useState, useEffect } from 'react'

const Model = () => {
  const [imagemAtual, setImagemAtual] = useState(0);
  // Estado para saber se o mouse está em cima (para pausar o automático)
  const [isHovered, setIsHovered] = useState(false);

  // Array de imagens (Use imagens na pasta public com / na frente)
  const modelos = [
    "/Imagem1tenis.webp",
    "/Imagem2tenis.webp",
    "/imagem3tenis.jpg",
    "/imagem4tenis.webp"
  ];

  // --- Lógica do Automático ---
  useEffect(() => {
    // Se o mouse estiver em cima, não faz nada (pausa)
    if (isHovered) return;

    // Cria um temporizador que roda a cada 3000ms (3 segundos)
    const intervalo = setInterval(() => {
      setImagemAtual((prevIndex) =>
        prevIndex === modelos.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    // Limpa o temporizador quando o componente desmonta ou atualiza
    return () => clearInterval(intervalo);
  }, [isHovered, modelos.length]); // Recria o timer se o estado de hover mudar

  // Funções manuais (para botões)
  const nextSlide = () => {
    setImagemAtual(imagemAtual === modelos.length - 1 ? 0 : imagemAtual + 1);
  };

  const prevSlide = () => {
    setImagemAtual(imagemAtual === 0 ? modelos.length - 1 : imagemAtual - 1);
  };

  return (
    <section className="bg-gray-100 py-20 select-none">

      <div className="max-w-6xl mx-auto px-4 text-center">

        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-gray-900 mb-10">
          Conheça o Modelo do <span className="text-[#CE1141]">Lendário Tênis</span>
        </h2>

        {/* 
            Adicionei onMouseEnter e onMouseLeave aqui.
            Quando você entra na área da imagem, o slide para.
        */}
        <div
          className="relative w-full max-w-4xl mx-auto h-[350px] md:h-[500px] flex items-center justify-center mb-8 group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >

          {/* Texto de fundo */}
          <span className="absolute text-[20vw] md:text-[15rem] font-black text-gray-200 opacity-50 select-none z-0">
            AIR
          </span>

          {/* Imagem Grande */}
          <img
            src={modelos[imagemAtual]}
            alt="Modelo Air Jordan"
            className="relative z-10 h-full object-contain mix-blend-multiply transition-all duration-700 drop-shadow-xl animate-fade-in"
            onError={(e) => { e.target.style.display = 'none'; }}
          />

          {/* Botão Anterior */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:-left-12 top-1/2 -translate-y-1/2 p-3 rounded-full hover:bg-gray-200/80 transition-colors z-20 text-3xl text-gray-400 hover:text-black"
          >
            &#8249;
          </button>

          {/* Botão Próximo */}
          <button
            onClick={nextSlide}
            className="absolute right-2 md:-right-12 top-1/2 -translate-y-1/2 p-3 rounded-full hover:bg-gray-200/80 transition-colors z-20 text-3xl text-gray-400 hover:text-black"
          >
            &#8250;
          </button>

          {/* Barra de Progresso Visual (Opcional - toque extra de design) */}
          {!isHovered && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/4 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-[#CE1141] animate-progress-bar"></div>
            </div>
          )}
        </div>

        {/* Miniaturas */}
        <div
          className="flex justify-center gap-4 flex-wrap"
          onMouseEnter={() => setIsHovered(true)} // Pausa também se passar o mouse nas miniaturas
          onMouseLeave={() => setIsHovered(false)}
        >
          {modelos.map((src, index) => (
            <div
              key={index}
              onClick={() => setImagemAtual(index)}
              className={`
                relative w-16 h-16 md:w-20 md:h-20 rounded-lg cursor-pointer bg-gray-200 transition-all duration-300 border-2
                ${imagemAtual === index ? 'border-[#CE1141] scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}
              `}
            >
              <img
                src={src}
                alt={`Miniatura ${index}`}
                className="w-full h-full object-contain mix-blend-multiply p-1"
              />
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0.4; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.7s ease-out;
        }
        /* Animação da barrinha de tempo */
        @keyframes load {
          0% { width: 0; }
          100% { width: 100%; }
        }
        .animate-progress-bar {
          animation: load 3s linear infinite;
        }
      `}</style>
    </section>
  )
}

export default Model