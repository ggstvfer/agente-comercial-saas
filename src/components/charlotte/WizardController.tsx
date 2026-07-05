import React from 'react';
import { ChatInterface } from './ChatInterface';
import { SitePreview } from './SitePreview';

export const WizardController = () => {
  const [html, setHtml] = React.useState('');

  return (
    <div className="grid grid-cols-2 gap-4 p-8">
      <ChatInterface onSiteGenerated={setHtml} />
      <SitePreview html={html} />
    </div>
  );
};
