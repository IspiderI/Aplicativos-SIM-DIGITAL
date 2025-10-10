import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900/80 backdrop-blur-sm mt-12">
      <div className="container mx-auto px-6 py-6 text-center text-sky-200">
        <p>&copy; 2025 Manual de Acesso SIM DIGITAL de Itajaí. Todos os direitos reservados.</p>
        <p className="text-sm mt-1">Este é um guia informativo. / Guia completo para acessar seus aplicativos favoritos</p>
        <p className="text-sm mt-1">Criado e Produzido por Idalecio Silva.</p>
      </div>
    </footer>
  );
};

export default Footer;