export const SitePreview = ({ html }: { html: string }) => {
  if (!html) return <div className="p-4 border">Aguardando geração do site...</div>;
  
  return (
    <div className="w-full h-[500px] border">
      <iframe 
        srcDoc={html} 
        title="preview" 
        className="w-full h-full"
      />
    </div>
  );
};
