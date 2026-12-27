'use client';

import { useState, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Videos from '@/components/Videos';
import Image from 'next/image';
import { subscribeGalerie, type GaleriePhoto } from '@/lib/firestore';

import { ALL_PHOTOS, NOUVELLES_PHOTOS, type Photo } from './photos';

type PhotoAffichee = GaleriePhoto & Omit<Photo, 'src' | 'alt'>;

const NOUVELLES: PhotoAffichee[] = NOUVELLES_PHOTOS.map(({ src, ...p }) => ({ ...p, id: src, url: src }));

const avecNouvelles = (liste: GaleriePhoto[]): PhotoAffichee[] => [
  ...NOUVELLES,
  ...liste.filter((p) => !NOUVELLES.some((n) => n.url === p.url)),
];

export default function GaleriePage() {
  const [photos, setPhotos] = useState<PhotoAffichee[]>([]);
  const [lightbox, setLightbox] = useState<null | number>(null);
  const departTactile = useRef<{ x: number; y: number } | null>(null);
  const boutonFermer = useRef<HTMLButtonElement>(null);
  const origine = useRef<HTMLElement | null>(null);
  const ouverte = lightbox !== null;
  const photo = lightbox === null ? null : photos[lightbox];

  useEffect(() => {
    try {
      const unsub = subscribeGalerie((data) => {
        if (data.length > 0) {
          setPhotos(avecNouvelles(data));
        } else {
          setPhotos(avecNouvelles(ALL_PHOTOS.map((p, idx) => ({ id: `local-${idx}`, url: p.src, alt: p.alt }))));
        }
      });
      return unsub;
    } catch {
      setPhotos(avecNouvelles(ALL_PHOTOS.map((p, idx) => ({ id: `local-${idx}`, url: p.src, alt: p.alt }))));
    }
  }, []);

  const openLightbox = (i: number) => {
    origine.current = document.activeElement as HTMLElement | null;
    setLightbox(i);
  };
  const closeLightbox = () => setLightbox(null);
  const deplacer = (pas: number) =>
    setLightbox((i) => (i === null ? null : (i + pas + photos.length) % photos.length));
  const prevPhoto = () => deplacer(-1);
  const nextPhoto = () => deplacer(1);

  // Plein écran : clavier, page figée, focus rendu à la vignette à la fermeture.
  useEffect(() => {
    if (!ouverte) return;
    const touche = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    document.addEventListener('keydown', touche);
    document.body.style.overflow = 'hidden';
    boutonFermer.current?.focus();
    return () => {
      document.removeEventListener('keydown', touche);
      document.body.style.overflow = '';
      origine.current?.focus();
    };
  }, [ouverte, photos.length]);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero interne */}
        <section className="pt-28 pb-14" style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #0a2a2c 100%)' }}>
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="relative w-20 h-20 mx-auto mb-5">
              <Image src="/icon-galerie.png" alt="Galerie" fill className="object-contain" />
            </div>
            <h1 style={{ fontFamily: 'var(--font-montserrat)', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: 'white', marginBottom: '0.75rem' }}>
              Galerie <span style={{ color: '#BA9C5A' }}>Photos</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-opensans)', fontSize: '1rem', color: 'rgba(255,255,255,0.7)' }}>
              {photos.length} photos et des vidéos — nos meilleurs moments en images
            </p>
          </div>
        </section>

        {/* Vidéos */}

        {/* Grille photos */}
        <section className="py-12" style={{ background: '#111' }}>
          <div className="max-w-7xl mx-auto px-4">
            <div className="galerie-grille">
              {photos.map((photo, i) => {
                // Le rythme d'origine des grandes vignettes ne tient pas compte des nouveautés.
                const rang = i - NOUVELLES.length;
                const haute = photo.format ? photo.format === 'grand' : rang % 7 === 0;
                const large = photo.format ? true : rang % 11 === 0;
                return (
                <button
                  key={photo.id}
                  onClick={() => openLightbox(i)}
                  className={`relative overflow-hidden rounded-xl group cursor-pointer border-none p-0${haute ? ' galerie-haute' : ''}${large ? ' galerie-large' : ''}`}
                  style={{ background: '#222' }}
                  aria-label={`Voir ${photo.alt} en grand`}
                  id={`galerie-photo-${i + 1}`}
                >
                  {photo.srcSet ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photo.url}
                      srcSet={photo.srcSet}
                      sizes="(max-width: 500px) 100vw, 520px"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-108"
                      loading="lazy"
                      unoptimized
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p style={{ fontFamily: 'var(--font-opensans)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.85)', fontWeight: 600 }}>
                      {photo.alt}
                    </p>
                  </div>
                  {/* Icône loupe */}
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" style={{ background: 'rgba(14,103,109,0.8)' }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                    </svg>
                  </div>
                </button>
                );
              })}
            </div>
          </div>
        </section>
        <Videos dark />
      </main>

      {/* Lightbox */}
      {photo && lightbox !== null && (
        <div
          className="fixed inset-0 z-[600] flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(8px)' }}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            departTactile.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
          }}
          onTouchEnd={(e) => {
            const depart = departTactile.current;
            departTactile.current = null;
            if (!depart) return;
            const dx = e.changedTouches[0].clientX - depart.x;
            const dy = e.changedTouches[0].clientY - depart.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) deplacer(dx < 0 ? 1 : -1);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Vue agrandie de la photo"
          id="lightbox-overlay"
        >
          {/* Image */}
          <div
            className="relative"
            style={{ maxWidth: '90vw', maxHeight: '88vh', width: '900px', height: '600px' }}
            onClick={(e) => e.stopPropagation()}
          >
            {photo.srcSet ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={photo.url}
                src={photo.url}
                srcSet={photo.srcSet}
                sizes="90vw"
                alt={photo.alt}
                className="absolute inset-0 w-full h-full object-contain"
              />
            ) : (
              <Image
                key={photo.url}
                src={photo.url}
                alt={photo.alt}
                fill
                className="object-contain"
                unoptimized
                priority
              />
            )}
          </div>

          {/* Légende */}
          <div className="absolute bottom-6 left-4 right-4 text-center">
            <p style={{ fontFamily: 'var(--font-opensans)', color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>
              {photo.alt} — {lightbox + 1}/{photos.length}
            </p>
          </div>

          {/* Navigation */}
          <button onClick={(e) => { e.stopPropagation(); prevPhoto(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: 'rgba(14,103,109,0.7)', border: 'none', cursor: 'pointer' }} aria-label="Photo précédente" id="lightbox-prev">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button onClick={(e) => { e.stopPropagation(); nextPhoto(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: 'rgba(14,103,109,0.7)', border: 'none', cursor: 'pointer' }} aria-label="Photo suivante" id="lightbox-next">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
          </button>
          <button ref={boutonFermer} onClick={closeLightbox} className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer' }} aria-label="Fermer" id="lightbox-close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}
