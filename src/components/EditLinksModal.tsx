import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

interface EditLinksModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialLinks: { max: string; disney: string; ubook: string };
  onSave: (links: { max: string; disney: string; ubook: string }) => void;
}

const EditLinksModal: React.FC<EditLinksModalProps> = ({ isOpen, onClose, initialLinks, onSave }) => {
  const [linkMax, setLinkMax] = useState(initialLinks.max);
  const [linkDisney, setLinkDisney] = useState(initialLinks.disney);
  const [linkUbook, setLinkUbook] = useState(initialLinks.ubook);

  useEffect(() => {
    if (isOpen) {
      setLinkMax(initialLinks.max);
      setLinkDisney(initialLinks.disney);
      setLinkUbook(initialLinks.ubook);
    }
  }, [isOpen, initialLinks]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ max: linkMax, disney: linkDisney, ubook: linkUbook });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md p-8 rounded-2xl shadow-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-blue-900 mb-6">Editar Links dos Tutoriais</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="linkMax" className="block text-slate-700 font-medium">
              Link Tutorial Max
            </Label>
            <Input
              id="linkMax"
              type="url"
              value={linkMax}
              onChange={(e) => setLinkMax(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="linkDisney" className="block text-slate-700 font-medium">
              Link Tutorial Disney+
            </Label>
            <Input
              id="linkDisney"
              type="url"
              value={linkDisney}
              onChange={(e) => setLinkDisney(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="linkUbook" className="block text-slate-700 font-medium">
              Link Tutorial Ubook
            </Label>
            <Input
              id="linkUbook"
              type="url"
              value={linkUbook}
              onChange={(e) => setLinkUbook(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />
          </div>
          <DialogFooter className="flex justify-end space-x-4 mt-6">
            <Button type="button" onClick={onClose} className="bg-slate-500 text-white font-semibold py-2 px-6 rounded-lg hover:bg-slate-600 transition duration-300">
              Cancelar
            </Button>
            <Button type="submit" className="bg-sky-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-sky-700 transition duration-300">
              Salvar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EditLinksModal;