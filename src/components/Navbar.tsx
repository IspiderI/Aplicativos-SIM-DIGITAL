import React, { useState } from 'react';
import { Search, ChevronDown, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface NavbarProps {
  activeTab: 'active' | 'deactivated' | 'internal';
  onTabChange: (tab: 'active' | 'deactivated' | 'internal') => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  tutorialLinks: { max: string; disney: string; ubook: string };
  onEditLinksClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  searchTerm,
  onSearchChange,
  tutorialLinks,
  onEditLinksClick,
}) => {
  const getPlaceholder = () => {
    switch (activeTab) {
      case 'active':
        return 'Buscar aplicativo ativo...';
      case 'deactivated':
        return 'Buscar aplicativo desativado...';
      case 'internal':
        return 'Buscar informação interna...';
      default:
        return 'Buscar...';
    }
  };

  const getButtonClasses = (tabName: 'active' | 'deactivated' | 'internal') =>
    `px-4 py-2 rounded-full text-sm font-semibold shadow transition btn ${
      activeTab === tabName
        ? tabName === 'active' ? 'bg-blue-800 text-white' : 'bg-slate-700 text-white'
        : 'bg-white/80 text-slate-600 hover:bg-slate-200'
    }`;

  return (
    <div className="bg-sky-50/75 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-200/50">
      <div className="container mx-auto px-6 py-4">
        <div className="relative mb-4">
          <Input
            type="text"
            placeholder={getPlaceholder()}
            className="w-full py-3 pl-10 pr-4 text-slate-700 bg-white/80 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
        </div>
        <nav className="flex flex-wrap justify-center items-center gap-2 sm:gap-4">
          <Button
            onClick={() => onTabChange('active')}
            className={getButtonClasses('active')}
          >
            Aplicativos Ativos
          </Button>
          <Button
            onClick={() => onTabChange('deactivated')}
            className={getButtonClasses('deactivated')}
          >
            Aplicativos Desativados
          </Button>
          <Button
            onClick={() => onTabChange('internal')}
            className={getButtonClasses('internal')}
          >
            Informações Internas
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button className="bg-white/80 text-slate-600 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-200 transition shadow btn flex items-center">
                Tutoriais PDF
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-48 z-20">
              <DropdownMenuItem asChild>
                <a href={tutorialLinks.max} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Tutorial Max
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={tutorialLinks.disney} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Tutorial Disney+
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={tutorialLinks.ubook} target="_blank" rel="noopener noreferrer" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Tutorial Ubook
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            onClick={onEditLinksClick}
            title="Editar links dos tutoriais"
            className="p-2 bg-white/80 rounded-full shadow hover:bg-slate-200 transition"
          >
            <Pencil className="h-5 w-5 text-slate-600" />
          </Button>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;