import React, { useState } from 'react';

const HorizontalCard = () => {
  const [selectedSize, setSelectedSize] = useState(null);
  const sizes = ['38', '39', '40', '41', '42', '43', '44', '45'];

  return (
    <section className="relative w-full max-w-[100vw] min-h-screen bg-white flex items-center justify-center overflow-x-hidden py-12 px-4 md:py-20">

      {/* --- EFEITOS DE FUNDO (AMBIENTAÇÃO) --- */}

      {/* 
          LUZ VERMELHA:
          - Mobile: Topo direito, menor (w-48), mais visível (opacity-20).
          - Desktop (md): Posicionamento original, maior, mais sutil.
      */}
      <div className="absolute top-0 right-0 md:top-10 md:right-0 w-64 h-64 md:w-[300px] md:h-[300px] bg-[#CE1141] rounded-full blur-[100px] md:blur-[120px] opacity-20 md:opacity-10 animate-pulse pointer-events-none z-0 transform translate-x-1/3 -translate-y-1/4 md:translate-x-0 md:translate-y-0"></div>

      {/* 
          LUZ ESCURA:
          - Mobile: Base esquerda, para dar profundidade no footer do card.
      */}
      <div className="absolute bottom-0 left-0 md:bottom-10 md:left-0 w-72 h-72 md:w-[400px] md:h-[400px] bg-gray-900 rounded-full blur-[100px] md:blur-[150px] opacity-10 md:opacity-5 pointer-events-none z-0 transform -translate-x-1/3 translate-y-1/4 md:translate-x-0 md:translate-y-0"></div>

      {/* Grid de Fundo */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>


      {/* --- CARD PRINCIPAL --- */}
      <div className="relative z-10 group w-full max-w-6xl bg-white rounded-3xl shadow-2xl transition-all duration-500 flex flex-col md:flex-row overflow-hidden border border-gray-100">

        {/* LADO DA IMAGEM */}
        <div className="relative w-full md:w-1/2 h-[320px] md:h-auto bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center overflow-hidden p-6">

          {/* Texto '85: Ajustado para não quebrar no mobile */}
          <span className="absolute text-[8rem] md:text-[14rem] font-black text-white leading-none select-none z-0 opacity-100 translate-y-4 md:translate-y-0 tracking-tighter">
            '85
          </span>

          <div className="absolute top-6 left-6 z-20">
            <span className="bg-black/90 backdrop-blur text-white text-[10px] md:text-xs font-bold px-3 py-1.5 uppercase tracking-widest rounded-sm">
              High Heat
            </span>
          </div>

          <img
            src="/Imagem1tenis.webp"
            alt="Air Jordan 1 Lost & Found"
            className="relative z-10 w-auto h-full max-h-[220px] md:max-h-[450px] object-contain drop-shadow-2xl mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-12 group-hover:translate-x-2"
          />
        </div>

        {/* LADO DO CONTEÚDO */}
        <div className="w-full md:w-1/2 p-6 md:p-10 lg:p-14 flex flex-col justify-center bg-white relative">
          <div className="mb-5">
            <h4 className="text-[#CE1141] font-bold uppercase tracking-[0.25em] text-xs mb-2">
              Jordan Brand
            </h4>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 uppercase italic tracking-tighter leading-[0.9]">
              Chicago <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                Lost & Found
              </span>
            </h2>
          </div>

          <p className="text-gray-500 text-sm md:text-base leading-relaxed font-medium mb-6">
            A nostalgia de 1985 em cada detalhe. O couro craquelado e a caixa envelhecida contam a história de um ícone esquecido no tempo.
          </p>

          {/* Seletor de Tamanho */}
          <div className="mb-8">
            <div className="flex justify-between items-end mb-3">
              <span className="text-sm font-bold text-gray-900 uppercase tracking-wide">Selecionar Tamanho (BR)</span>
              <span className="text-xs text-[#CE1141] font-bold cursor-pointer hover:underline">Guia de Tamanhos</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`
                    h-10 w-full rounded border font-bold text-sm transition-all duration-200
                    ${selectedSize === size
                      ? 'bg-black text-white border-black scale-105 shadow-md'
                      : 'bg-white text-gray-900 border-gray-200 hover:border-black hover:bg-gray-50'}
                  `}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <p className="text-[10px] text-gray-400 mt-2 italic">Selecione uma numeração para continuar.</p>
            )}
          </div>

          {/* Footer Card */}
          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="block text-3xl font-black text-gray-900 tracking-tight">
                  R$ 1.599,99
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  ou 10x de R$ 159,99
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-xs font-bold text-green-700 uppercase tracking-wide">Em Estoque</span>
              </div>
            </div>

            <button
              className={`
                w-full font-bold uppercase text-sm py-4 tracking-[0.2em] transition-all duration-300 shadow-lg flex items-center justify-center gap-3 group/btn
                ${selectedSize
                  ? 'bg-black text-white hover:bg-[#CE1141] cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
              `}
              disabled={!selectedSize}
            >
              <span>{selectedSize ? 'Adicionar à Sacola' : 'Selecione o Tamanho'}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className={`w-5 h-5 transition-transform duration-300 ${selectedSize ? 'group-hover/btn:translate-x-2' : ''}`}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HorizontalCard;