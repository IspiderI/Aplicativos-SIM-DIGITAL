import React from 'react';
import { AppCardProps } from '@/data/apps';
import { Button } from '@/components/ui/button'; // Using shadcn/ui Button

const AppCard: React.FC<AppCardProps & { index: number }> = ({ id, title, description, imageSrc, imageAlt, buttons, index }) => {
  const isPortalAssinante = id === 'portal-assinante';

  return (
    <div className="relative rounded-xl shadow-md overflow-hidden flex flex-col justify-between app-card border-transparent hover:border-sky-300 bg-white/85 backdrop-blur-md">
      <div className="absolute top-3 left-3 bg-sky-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shadow">
        {index + 1}
      </div>
      <div className={`p-8 flex flex-col ${isPortalAssinante ? 'justify-center' : 'items-center'} pt-12 flex-grow`}>
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt}
            className="h-20 object-contain mb-5"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = `https://placehold.co/128x80/cccccc/333333?text=${encodeURIComponent(title.split(' ')[0])}`;
            }}
          />
        )}
        <h2 className="text-xl font-bold text-blue-900 text-center">{title}</h2>
        <p className="text-slate-600 text-center mt-2 leading-relaxed">{description}</p>
      </div>
      <div className="bg-slate-50/50 p-6 flex flex-col gap-3">
        {buttons.map((button, btnIndex) => (
          <Button
            key={btnIndex}
            asChild
            className={`w-full font-semibold py-3 px-4 rounded-lg text-center shadow-md hover:shadow-lg ${
              button.variant === 'primary' ? 'bg-sky-600 text-white hover:bg-sky-700' : 'bg-slate-700 text-white hover:bg-slate-800'
            } ${button.disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={button.disabled}
          >
            <a href={button.href} target={button.target}>{button.label}</a>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AppCard;