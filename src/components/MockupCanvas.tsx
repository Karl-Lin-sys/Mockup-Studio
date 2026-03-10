import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';

export function MockupCanvas({ logoUrl, product, logoScale, logoRotation, blendMode }: any) {
  const productData = PRODUCTS.find(p => p.id === product);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-8 overflow-hidden">
      {/* Product Background */}
      <div className="relative max-w-4xl w-full aspect-square md:aspect-video bg-zinc-950 rounded-2xl shadow-2xl overflow-hidden border border-zinc-800">
        {productData && (
          <img 
            src={productData.url} 
            alt={productData.name}
            className="w-full h-full object-cover pointer-events-none"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Draggable Logo Overlay */}
        {logoUrl && (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <motion.img
              src={logoUrl}
              alt="Logo"
              drag
              dragMomentum={false}
              style={{
                scale: logoScale,
                rotate: logoRotation,
                mixBlendMode: blendMode as any,
              }}
              className="max-w-[300px] max-h-[300px] object-contain cursor-move drop-shadow-2xl"
              whileHover={{ outline: '2px dashed rgba(99, 102, 241, 0.5)', outlineOffset: '8px' }}
              whileDrag={{ outline: '2px solid rgba(99, 102, 241, 0.8)', outlineOffset: '8px', cursor: 'grabbing' }}
            />
          </div>
        )}

        {!logoUrl && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-black/50 backdrop-blur-md text-white px-6 py-3 rounded-full font-medium text-sm border border-white/10 shadow-xl">
              Upload or generate a logo to see it here
            </div>
          </div>
        )}
      </div>
      
      {logoUrl && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-zinc-300 px-4 py-2 rounded-full text-xs border border-white/10 pointer-events-none">
          Drag the logo to position it on the product
        </div>
      )}
    </div>
  );
}
