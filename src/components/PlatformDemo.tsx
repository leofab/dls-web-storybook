import React from 'react';

interface PlatformDemoProps {
  iosSrc: string;
  androidSrc: string;
  width?: number;
}

export default function PlatformDemo({ iosSrc, androidSrc, width = 320 }: PlatformDemoProps) {
  const frameStyle: React.CSSProperties = {
    border: '2px solid #e0e0e0',
    borderRadius: 16,
    overflow: 'hidden',
    width,
  };

  const videoStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    height: 'auto',
  };

  return (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', margin: '24px 0' }}>
      <div>
        <h4 style={{ marginBottom: 8, textAlign: 'center' }}>iOS</h4>
        <div style={frameStyle}>
          <video src={iosSrc} autoPlay loop muted playsInline style={videoStyle} />
        </div>
      </div>
      <div>
        <h4 style={{ marginBottom: 8, textAlign: 'center' }}>Android</h4>
        <div style={frameStyle}>
          <video src={androidSrc} autoPlay loop muted playsInline style={videoStyle} />
        </div>
      </div>
    </div>
  );
}
