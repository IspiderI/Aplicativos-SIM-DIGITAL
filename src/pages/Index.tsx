import React, { useState, useMemo, useEffect } from 'react';
import Layout from '@/components/Layout';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import AppCard from '@/components/AppCard';
import InfoCard from '@/components/InfoCard';
import EditLinksModal from '@/components/EditLinksModal';
import Footer from '@/components/Footer';
import { activeApps, deactivatedApps } from '@/data/apps';
import { internalInfo } from '@/data/internalInfo';

const LOCAL_STORAGE_KEY = 'tutorialLinks';

const Index: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'active' | 'deactivated' | 'internal'>('active');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  
  // Initialize tutorialLinks from localStorage or use default values
  const [tutorialLinks, setTutorialLinks] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedLinks = localStorage.getItem(LOCAL_STORAGE_KEY);
      return savedLinks
        ? JSON.parse(savedLinks)
        : {
            max: 'https://files.fm/f/25b3w6863h',
            disney: 'https://files.fm/f/25b3w6863h',
            ubook: 'https://files.fm/f/k3g4r5stk9',
          };
    }
    return {
      max: 'https://files.fm/f/25b3w6863h',
      disney: 'https://files.fm/f/25b3w6863h',
      ubook: 'https://files.fm/f/k3g4r5stk9',
    };
  });

  // Save tutorialLinks to localStorage whenever they change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(tutorialLinks));
    }
  }, [tutorialLinks]);

  const filteredActiveApps = useMemo(() => {
    if (!searchTerm) return activeApps;
    return activeApps.filter(app =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredDeactivatedApps = useMemo(() => {
    if (!searchTerm) return deactivatedApps;
    return deactivatedApps.filter(app =>
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const filteredInternalInfo = useMemo(() => {
    if (!searchTerm) return internalInfo;
    return internalInfo.filter(section =>
      section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      section.content.some(item =>
        (item.heading && item.heading.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.text && item.text.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (item.list && item.list.some(li => li.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (item.links && item.links.some(link => link.label.toLowerCase().includes(searchTerm.toLowerCase()) || link.href.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (item.credentials && item.credentials.some(cred => cred.label.toLowerCase().includes(searchTerm.toLowerCase()) || cred.value.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (item.note && item.note.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    );
  }, [searchTerm]);

  const handleSaveLinks = (newLinks: { max: string; disney: string; ubook: string }) => {
    setTutorialLinks(newLinks);
  };

  return (
    <Layout>
      <Header />
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        tutorialLinks={tutorialLinks}
        onEditLinksClick={() => setIsModalOpen(true)}
      />

      <main className="container mx-auto px-6 py-12 flex-grow">
        {activeTab === 'active' && (
          <div id="active-apps-container">
            <div id="appGridActive" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredActiveApps.map((app, index) => (
                <AppCard key={app.id} {...app} index={index} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'deactivated' && (
          <div id="deactivated-apps-container">
            <div id="appGridDeactivated" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredDeactivatedApps.map((app, index) => (
                <AppCard key={app.id} {...app} index={index} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'internal' && (
          <div id="internal-info-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredInternalInfo.map((section, index) => (
                <InfoCard key={index} section={section} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />

      <EditLinksModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialLinks={tutorialLinks}
        onSave={handleSaveLinks}
      />
    </Layout>
  );
};

export default Index;