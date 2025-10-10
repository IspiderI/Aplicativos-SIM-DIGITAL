import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-800/75 backdrop-blur-lg text-white shadow-lg">
      <div className="container mx-auto px-6 py-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-shadow-md">Manual de acesso aos aplicativos SIM DIGITAL- Itajaí</h1>
        <p className="mt-3 text-lg text-sky-200">Aprenda a configurar em cada aplicativo 😉</p>
      </div>
    </header>
  );
};

export default Header;