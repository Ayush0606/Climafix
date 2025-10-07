import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const galleries = [
    {
      year: '2024',
      title: 'Climafix Gallery 2024',
      link: '/summit/2024/gallery'
    },
    {
      year: '2023',
      title: 'Climafix Gallery 2023',
      link: '/summit/2023/gallery'
    },
    {
      year: '2022',
      title: 'Climafix Gallery 2022',
      link: '/summit/2022/gallery'
    }
  ];

  return (
    <section className="gallery-section">
      <div className="gallery-container">
        {galleries.map((gallery, index) => (
          <div key={gallery.year} className="gallery-item">
            <h3 className="gallery-title">{gallery.title}</h3>
            <a href={gallery.link} className="gallery-link">
              Photos
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;