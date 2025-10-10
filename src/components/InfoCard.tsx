import React from 'react';
import { InternalInfoSection } from '@/data/internalInfo';

interface InfoCardProps {
  section: InternalInfoSection;
}

const InfoCard: React.FC<InfoCardProps> = ({ section }) => {
  return (
    <div className="rounded-xl shadow-md overflow-hidden p-8 info-card bg-white/85 backdrop-blur-md">
      <h2 className="text-2xl font-bold text-blue-900 mb-4 border-b pb-2">{section.title}</h2>
      <div className="space-y-6 text-slate-700">
        {section.content.map((item, index) => (
          <div key={index}>
            {item.heading && <h3 className="font-semibold text-lg">{item.heading}</h3>}
            {item.text && <p>{item.text}</p>}
            {item.list && (
              <ol className="list-decimal list-inside mt-2 space-y-1">
                {item.list.map((listItem, liIndex) => (
                  <li key={liIndex}>{listItem}</li>
                ))}
              </ol>
            )}
            {item.links && (
              <ul className="list-disc space-y-2">
                {item.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href={link.href} target={link.target} className="text-sky-900 underline hover:text-sky-500">
                      {link.label}: {link.href.replace(/(^\w+:|^)\/\//, '')}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {item.credentials && (
              <ul className="list-disc space-y-3">
                {item.credentials.map((cred, credIndex) => (
                  <li key={credIndex}>
                    <b>{cred.label}:</b> <br />
                    {cred.value.split('\n').map((line, lineIndex) => (
                      <span key={lineIndex} className="text-sm font-mono bg-slate-200 px-2 py-1 rounded block mb-1">
                        {line}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>
            )}
            {item.note && <p>{item.note}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCard;