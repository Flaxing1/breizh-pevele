// app/galerie/photos.ts

export type Photo = {
  src: string;
  alt: string;
  srcSet?: string;
  width?: number;
  height?: number;
  /** Place occupée dans la grille de la galerie (à partir de 500 px de large). */
  format?: 'grand' | 'large';
};

const tailles = (nom: string, largeurs: number[]) =>
  largeurs.map((l) => `/photos/${nom}-${l}.webp ${l}w`).join(', ');

// Photos ajoutées par le code : affichées en tête, en plus de celles de Firebase.
export const NOUVELLES_PHOTOS: Photo[] = [
  {
    src: '/photos/noel-groupe-salle-1204.webp',
    srcSet: tailles('noel-groupe-salle', [480, 960, 1204]),
    width: 1204,
    height: 1600,
    alt: 'Photo de groupe dans la salle de danse, avec bonnets de Noël et serre-têtes de fête — dernier cours de 2026, samedi 12 décembre, Salle Marypomme',
    format: 'grand',
  },
  {
    src: '/photos/noel-gouter-vestiaire-1600.webp',
    srcSet: tailles('noel-gouter-vestiaire', [480, 960, 1600]),
    width: 1600,
    height: 900,
    alt: 'Pause gourmande de Noël dans le vestiaire, à côté du sapin — samedi 12 décembre 2026, Salle Marypomme',
    format: 'large',
  },
];

export const ALL_PHOTOS: Photo[] = [
  { src: '/photos/766feb11-f386-414f-b919-2b5cd684af45.webp', alt: 'Fest-Noz Breizh Pévèle' },
  { src: '/photos/d710c95e-a6be-401b-83d5-80094f47df9c.webp', alt: 'Danse bretonne en cercle' },
  { src: '/photos/38f45ba9-cd83-4e6e-9fbe-f7d585b6552c.webp', alt: 'Breizh Pévèle en action' },
  { src: '/photos/455576cf-1d28-452b-8119-1ec806e1eae9.webp', alt: 'Moment de partage breton' },
  { src: '/photos/8877c57e-e0b2-46c7-a801-49cfc22b76ef.webp', alt: 'Ronde bretonne à Orchies' },
  { src: '/photos/95db3996-ded5-41b3-95b5-2ce9321565a1.webp', alt: 'Association Breizh Pévèle' },
  { src: '/photos/b06e1302-e18d-4622-991c-4dd174315055.webp', alt: 'Danse en pévèle' },
  { src: '/photos/3a384d9d-fbd3-4c86-96f3-f67ff5c3cba2.webp', alt: 'Cours danse bretonne 59' },
  { src: '/photos/8ce3ab5f-0f85-426d-b61d-906ec9cc8a4c.webp', alt: 'Breizh Pévèle - cours hebdomadaire' },
  { src: '/photos/906ee8fc-8dff-4c01-bf4b-63934aa32994.webp', alt: 'Musique et danse bretonne' },
  { src: '/photos/998672c4-d583-47f7-b81c-06731917daf6.webp', alt: 'Association culturelle Orchies' },
  { src: '/photos/b4d076fa-9033-4177-976a-f634fc3e908e.webp', alt: 'Danse traditionnelle nord' },
  { src: '/photos/f65c9329-3e72-4416-ac69-a5b5cd04c769.webp', alt: 'Breizh Pévèle - convivialité' },
  { src: '/photos/460f9095-cd83-4640-9c3f-24b3b53281fa.webp', alt: 'Ronde musicale bretonne' },
  { src: '/photos/83777a53-a664-4b79-be89-29fe0c451cb0.webp', alt: 'Cours de gavotte' },
  { src: '/photos/912c8e65-bbc6-4a5a-a7f5-c72b445bdf88.webp', alt: 'Hanter Dro ensemble' },
  { src: '/photos/9034f98b-8ba7-4c81-b9ac-ec5a7c6ed168.webp', alt: 'Breizh Pévèle en fête' },
  { src: '/photos/abd52bba-c4fa-4111-b5f2-f20c82f7fecf.webp', alt: 'Stage danse bretonne' },
  { src: '/photos/44ec328b-9b3a-4067-8c5d-5994f05c18ac.webp', alt: 'Soirée Fest-noz 59' },
  { src: '/photos/3b095b22-f321-4085-916e-2f5cb4e3030b.webp', alt: 'An Dro cercle dansant' },
  { src: '/photos/6b8c6748-63db-43e8-9f90-b0f204d72f21.webp', alt: 'Danse bretonne conviviale' },
  { src: '/photos/732aa89b-ff73-4dc6-b8dd-4db03495da93.webp', alt: 'Breizh Pévèle - ambiance' },
  { src: '/photos/4e0445d3-02d9-42e6-a33d-1b008ee6ab56.webp', alt: 'Orchies danse tradition' },
  { src: '/photos/95c936eb-b705-4141-ac85-5046d1f3707c.webp', alt: 'Pévèle bretonne' },
  { src: '/photos/8d71672c-8da3-453f-a412-2e7137ab53fb.webp', alt: 'Festivité bretonne nord' },
  { src: '/photos/ad074d29-b3f4-4706-9eee-9dd82ce40e90.webp', alt: 'Breizh Pévèle - liens' },
  { src: '/photos/c684eb3c-a2e5-4231-a0b6-5f94c1916212.webp', alt: 'Plinn danse groupe' },
  { src: '/photos/d4ed72c2-b6f1-46be-92c9-1064215d53c0.webp', alt: 'Cours breton hebdo' },
  { src: '/photos/e44737ff-cb1e-4bd5-96a6-713aa6334d15.webp', alt: 'Fest-noz en Pévèle' },
  { src: '/photos/f90821f6-491b-42f3-95d3-adb4e6945ec2.webp', alt: 'Danse collective Breizh' },
  { src: '/photos/98747d4a-9069-43b3-8333-b1e610a86df9.webp', alt: 'Breizh Pévèle 2024' },
  { src: '/photos/20bceb06-687b-4a41-a3e9-962192b9bc72.webp', alt: 'Breton dance Orchies' },
  { src: '/photos/2f16900b-63aa-4c7a-bd8f-c493adaba342.webp', alt: 'Danse en pévèle 59' },
  { src: '/photos/544a477b-92fa-4bc2-886f-b95eaee56ab6.webp', alt: 'Cours Breizh Pévèle' },
  { src: '/photos/16b764e6-9afd-4801-bb6d-051d1e9afffc.webp', alt: 'Association bretonne nord' },
  { src: '/photos/b0f84fff-a8d0-4b3b-857c-2e2f634fbd30.webp', alt: 'Breizh Pévèle - partage' },
  { src: '/photos/d376bbe4-29c5-49b4-b88c-dd7b4b0c1526.webp', alt: 'Gavotte Orchies nord' },
];
