'use client';

import React from 'react';

export const ImageModal: React.FC = () => {
  return (
    <div id="imageModal" className="modal">
      <span className="close">&times;</span>
      <img className="modal-content" id="modalImage" src="" alt="" />
      <div id="caption"></div>
    </div>
  );
};
