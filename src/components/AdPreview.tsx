import React from 'react';
import { motion } from 'motion/react';
import { Globe, MessageSquare, Share2, ThumbsUp, MoreHorizontal } from 'lucide-react';
import { AdVariant } from '../services/geminiService';

interface AdPreviewProps {
  variant: AdVariant;
  companyName: string;
}

export const AdPreview: React.FC<AdPreviewProps> = ({ variant, companyName }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm max-w-md mx-auto"
    >
      {/* Header */}
      <div className="p-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
            {companyName ? companyName[0].toUpperCase() : 'E'}
          </div>
          <div>
            <h4 className="font-semibold text-sm leading-tight">{companyName || 'Sua Empresa'}</h4>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <span>Patrocinado</span>
              <span>·</span>
              <Globe size={10} />
            </div>
          </div>
        </div>
        <button className="text-gray-400">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Primary Text */}
      <div className="px-3 pb-3 text-sm whitespace-pre-wrap leading-normal">
        {variant.primaryText}
      </div>

      {/* Media Placeholder */}
      <div className="aspect-video bg-gray-100 flex flex-col items-center justify-center border-y border-gray-200 relative group">
        <img 
            src={`https://picsum.photos/seed/${variant.headline.length}/1080/608`} 
            alt="Espaço reservado para o criativo" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 p-3 flex items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] uppercase text-gray-500 font-medium tracking-wider truncate">
            {variant.description}
          </p>
          <h3 className="font-bold text-sm truncate uppercase mt-0.5">
            {variant.headline}
          </h3>
        </div>
        <button className="bg-[#e4e6eb] hover:bg-gray-300 transition-colors px-4 py-2 rounded-md font-semibold text-sm whitespace-nowrap min-w-[100px]">
          {variant.cta || 'Saiba Mais'}
        </button>
      </div>

      {/* Social Actions */}
      <div className="px-3 py-1 flex items-center justify-around border-t border-gray-100">
        <button className="flex items-center gap-2 py-2 px-2 hover:bg-gray-50 rounded transition-colors text-gray-600 text-sm font-medium">
          <ThumbsUp size={18} />
          <span>Curtir</span>
        </button>
        <button className="flex items-center gap-2 py-2 px-2 hover:bg-gray-50 rounded transition-colors text-gray-600 text-sm font-medium">
          <MessageSquare size={18} />
          <span>Comentar</span>
        </button>
        <button className="flex items-center gap-2 py-2 px-2 hover:bg-gray-50 rounded transition-colors text-gray-600 text-sm font-medium">
          <Share2 size={18} />
          <span>Compartilhar</span>
        </button>
      </div>
    </motion.div>
  );
};
