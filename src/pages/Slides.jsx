import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { slides } from '@/data/roteiro';

export default function Slides() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6">
        <ArrowLeft size={16} /> Voltar
      </Link>

      <h2 className="text-2xl font-bold text-white mb-6">Slides de Apoio</h2>

      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 md:p-12 min-h-[400px] flex flex-col justify-between shadow-2xl">
        <div>
          <p className="text-xs text-slate-500 mb-4">Slide {index + 1} de {slides.length}</p>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">{slide.title}</h3>
          <pre className="text-slate-300 whitespace-pre-wrap font-sans leading-relaxed text-base md:text-lg">
            {slide.content}
          </pre>
        </div>
        {slide.footer && (
          <p className="text-sm text-slate-500 mt-8 border-t border-slate-700 pt-4">{slide.footer}</p>
        )}
      </div>

      <div className="flex items-center justify-between mt-6">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm disabled:opacity-40"
        >
          <ChevronLeft size={16} /> Anterior
        </button>

        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === index ? 'bg-blue-500' : 'bg-slate-600'}`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
          disabled={index === slides.length - 1}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm disabled:opacity-40"
        >
          Próximo <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
