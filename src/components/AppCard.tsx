import React from 'react';
import { Button } from '@/components/ui/button'; // Using shadcn/ui Button

// Interface para a estrutura dos dados do aplicativo (sem o 'index')
export interface AppData {
  id: string;
  title: string;
  description: string;
  icon: string;
  buttons: {
    label: string;
    href: string;
    variant: 'primary' | 'secondary';
  }[];
}

// Interface para as propriedades do componente AppCard, estendendo AppData e adicionando 'index'
export interface AppCardProps extends AppData {
  index: number; // Adicionado para o delay da animação
}

const AppCard: React.FC<AppCardProps> = ({ title, description, icon, buttons, index }) => {
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="p-6 flex flex-col items-center justify-center flex-grow">
        <img src={icon} alt={title} className="w-24 h-24 object-contain mb-4" />
        <h2 className="text-xl font-bold text-blue-900 text-center">{title}</h2>
        <p className="text-slate-600 text-center mt-2 leading-relaxed">{description}</p>
      </div>
      <div className="bg-slate-50/50 p-6 flex flex-col gap-3">
        {buttons.map((button, btnIndex) => (
          <Button
            key={btnIndex}
            asChild
            variant={button.variant === 'primary' ? 'default' : 'outline'}
            className="w-full"
          >
            <a href={button.href} target="_blank" rel="noopener noreferrer">
              {button.label}
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default AppCard;