import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ThreadGrid from '../components/ThreadGrid';
import HeroSection from '../components/HeroSection';

import MarqueeStrip from '../components/MarqueeStrip';
import CollectionSection from '../components/CollectionSection';
import PhilosophySection from '../components/PhilosophySection';
import MaterialsSection from '../components/MaterialsSection';
import MakingSection from '../components/MakingSection';
import CommissionSection from '../components/CommissionSection';
import ProductDetailModal from '../components/ProductDetailModal';
import Footer from '../components/Footer';

const MAKING_IMAGE = 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/b32ced426_generated_5810f491.png';
const CRAFT_IMAGE = 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/d160bca06_generated_c7e5dde5.png';

const products = [
  {
    id: 1,
    number: '01 of 05',
    name: 'Nest',
    subtitle: 'Pendant Necklace · 18K White Gold',
    material: '18K White Gold',
    weight: '11.4g',
    price: 'AED 90,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/e9190504b_new-project7.png',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/e9190504b_new-project7.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/472e0b62c_remove_the_marble_q02qm8bayusa50x8wlsg.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/4b3036974_change_the_background_to_white_table_and_studio_light_keep_the_same_side__03kyzu7k2p642gf462ht.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/06734fa03_add_the_bracelete_to_a_model_hand_hsuc7mrdb5qby9pjgg8i.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/da61a3206_model-hand-on-face1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/27979c540_new-project6.png',
    ],
    description: 'The nest is an act of structural intuition — concentric rings of white gold that enclose space without enclosing air. Seven arches in graduated scale, each one thinner than the last, redirecting weight into form.',
    specs: [
      { label: 'Material', value: '18K White Gold' },
      { label: 'Weight', value: '11.4g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Archetype', value: 'The Nest — enclosing form' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
  {
    id: 2,
    number: '02 of 05',
    name: 'Nest',
    subtitle: 'Pendant Necklace · 18K Yellow Gold',
    material: '18K Yellow Gold',
    weight: '12.8g',
    price: 'AED 72,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/f44883e7e_second-image.png',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/f44883e7e_second-image.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/abb20547c_white-table1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/9f2e05b45_neckless-view.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/1f4309a2d_remove-freccia.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/a4dc5997a_remove-freccia1.png',
    ],
    description: 'The Nest Necklace is a study in enclosed space — a pendant built from interlocking arched forms in yellow gold, suspended at the collarbone on a hand-drawn chain. Where the first Nest forms a bracelet, this one drapes. The same structural logic, read differently by the body. Seven concentric arches, each one thinner than the last. The chain is part of the architecture.',
    customDescription: `A nest is not a container. It is a structural event — a system of interlocking tension built around empty space, held together by the precision of its own geometry. At full scale, worn at the throat, that logic becomes something else entirely: architecture enclosing the body.

The collar wraps in open weave — a lattice of white gold strands that carries its own weight through form, not mass. At the front, two wing-like structures meet and cross, each one a field of pavé diamonds set along the load paths, densest at the structural junctions, thinning as the members reach their span. The piece does not rest on the chest. It holds itself there — the way a nest holds itself in the fork of a branch. Tension, not support.

"The throat is the site. The necklace is the structure built around it."`,
    specs: [
      { label: 'Material', value: '18K Yellow Gold' },
      { label: 'Weight', value: '12.8g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Archetype', value: 'The Nest — pendant form' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
  {
    id: 3,
    number: '03 of 05',
    name: 'Lattice',
    subtitle: '18K Yellow Gold · Diamond · 14g',
    material: '18K Yellow Gold · Diamond',
    weight: '14g',
    price: 'AED 38,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/19101ecdc_king-arthurs-knights1.png',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/80b61192d_approaching-them2.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/879ea3b3e_light-choker-necklace.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/50d675af6_approaching-them.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/14a892b5c_empty-room.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/486befc3c_king-arthurs-knights.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/06640098f_king-arthurs-knights1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/037cfb953_descending.png',
    ],
    description: 'The lattice is the structural logic of interlocking nodes — a woven grid of yellow gold with diamond set at key structural intersections. Weight distributed through geometry.',
    customDescription: `The Nest Lattice Series · 18k White Gold · Diamonds

A nest is not built by instinct alone. It is engineered — each strand placed to carry the next, the whole held by tension rather than mass. This is the structural logic The Nest begins with.

Two radiating lattice frameworks sweep from the ear, each one a field of open negative space — the kind of void that only holds its shape because the surrounding structure has been resolved correctly. The feather-like elements are not decorative. They are load paths, drawn in white gold, that distribute the weight of the piece across the entire form.

The diamonds do not fill the lattice. They follow it — set along the radiating members in a density that thins toward the outer edge, the way light behaves when it passes through something structural. The result is a piece that reads differently at every distance: architectural from across a room, intimate when worn.

"Structure that catches light rather than reflects it. The nest as wearable shelter."`,
    specs: [
      { label: 'Material', value: '18K Yellow Gold · Diamond' },
      { label: 'Weight', value: '14g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Archetype', value: 'The Lattice — grid system' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
  {
    id: 4,
    number: '04 of 05',
    name: 'Web',
    subtitle: 'Sterling Silver Oxidised · 6.8g',
    material: 'Sterling Silver Oxidised',
    weight: '6.8g',
    price: 'AED 9,200',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/365bec469_generated_08acd04d.png',
    description: 'The web is the fundamental De Arana archetype — radial tension lines extending from a central node, each strand calibrated for structural integrity. Oxidised silver darkened by time.',
    customDescription: `A nest is not a container. It is a structural event — a system of interlocking tension built around empty space, held together by the precision of its own geometry. At full scale, worn at the throat, that logic becomes something else entirely: architecture enclosing the body.

The collar wraps in open weave — a lattice of white gold strands that carries its own weight through form, not mass. At the front, two wing-like structures meet and cross, each one a field of pavé diamonds set along the load paths, densest at the structural junctions, thinning as the members reach their span. The piece does not rest on the chest. It holds itself there — the way a nest holds itself in the fork of a branch. Tension, not support.

"The throat is the site. The necklace is the structure built around it."`,
    specs: [
      { label: 'Material', value: 'Sterling Silver Oxidised' },
      { label: 'Weight', value: '6.8g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Archetype', value: 'The Web — tensile network' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
];

const waveProducts = [
  {
    id: 6,
    number: '01 of 03',
    name: 'Wave Ring',
    subtitle: '18K White Gold · 10g',
    material: '18K White Gold',
    weight: '10g',
    price: 'AED 45,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/70f940683_white-background.png',
    video: 'https://media.base44.com/videos/public/69faf9bf22b66c1b2ecc7063/25f2986bd_make_her_move_her_hand_to_show_the_ring_3dp0mdw4i8whpkjlg49g_1.mp4',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/b6a78ec3c_ring-with-logo-engraving3.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/2a5282d35_new-project7.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/6fec5ee3c_ring-with-logo-engraving1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/e886fb620_new-project9.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/91957705b_ring-on-table.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/7650a29f1_ring-on-table2.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/e3723508f_ring-on-table3.png',
    ],
    description: 'This is what a wave looks like when it decides to stay. The Wave Ring was born from the moment a wave reaches its fullest form — not breaking, not retreating, but suspended at the peak of its own power. The generative algorithm traced the internal skeleton of that force: the ribbed lattice you see is not decoration, it is structure made visible — the hidden mathematics of water, rendered in 18K gold and diamonds. It doesn\'t sit on the finger. It crests over it.',
    specs: [
      { label: 'Material', value: '18K White Gold' },
      { label: 'Weight', value: '10g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
  {
    id: 7,
    number: '02 of 03',
    name: 'Wave Earcuff',
    subtitle: '18K Rose Gold · 8g',
    material: '18K Rose Gold',
    weight: '8g',
    price: 'AED 48,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/1d894cdd9_logo-over-photo.png',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/1d894cdd9_logo-over-photo.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/05dd14717_logo-over-photo1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/de7c4fb31_logo-over-photo2.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/35c80d278_approaching-them.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/b58498824_approaching-them1.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/866fc4c0e_approaching-them2.png',
    ],
    description: 'The ocean doesn\'t move in straight lines — and neither does this. Designed through generative simulation of natural wave behavior, Wave 02 captures the precise tension between rise and collapse. The ribbed lattice structure mimics the internal force lines of water mid-motion — lines that no hand could draw, only an algorithm could trace. A single diamond rests at the tail, still — like the last drop held before the wave surrenders to the shore. Limited to 20 numbered pieces. Because no two waves are ever the same.',
    specs: [
      { label: 'Material', value: '18K Rose Gold' },
      { label: 'Weight', value: '8g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
  {
    id: 8,
    number: '03 of 03',
    name: 'Wave Necklace',
    subtitle: '18K Rose Gold · Pavé Diamonds · 14g',
    material: '18K Rose Gold · Pavé Diamonds',
    weight: '14g',
    price: 'AED 200,000',
    image: 'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/da557c256_white-studio-background2.png',
    images: [
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/da557c256_white-studio-background2.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/cb903f93a_remove-logo-white-background.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/928b7e96c_neckless-poses2.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/11a506c54_white-studio-background.png',
      'https://media.base44.com/images/public/69faf9bf22b66c1b2ecc7063/1498deb31_white-studio-background1.png',
    ],
    description: 'Some forces don\'t arrive as one wave. They arrive as many. The ocean builds in multiples — each wave carrying the memory of the last. The Wave Necklace captures that conversation: three algorithmically generated forms, each tracing its own force line, interlocking at the collarbone the way water interlocks with itself. Seamlessly. Inevitably. The ribbed lattice exposes the skeleton of the wave — the hidden mathematics of motion, set in gold. Diamonds follow the edges the way light follows water: because there is no other place they belong. It doesn\'t sit on the body. It lands on it.  18K Rose Gold · Pavé Diamonds · Limited to 20 numbered pieces',
    specs: [
      { label: 'Material', value: '18K Rose Gold · Pavé Diamonds' },
      { label: 'Weight', value: '14g' },
      { label: 'Edition', value: '20 numbered pieces' },
      { label: 'Lead time', value: '8–12 weeks' },
    ],
  },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="relative min-h-screen bg-background">
      <ThreadGrid />
      <Navbar />

      <HeroSection />
      <MarqueeStrip />
      <PhilosophySection />
      <CollectionSection
        products={products}
        onProductSelect={setSelectedProduct}
        videoUrl="https://media.base44.com/videos/public/69faf9bf22b66c1b2ecc7063/bbf120e03_rotate_the_image_from_left_to_write__wb8fdqjfgbg2bfe2l8jq_1.mp4"
      />
      <CollectionSection
        products={waveProducts}
        onProductSelect={setSelectedProduct}
        collectionNum="Collection II"
        collectionTitle="The Wave"
        collectionSubtitle="Collection"
        collectionMeta="3 Pieces · Dubai · 2026"
        collectionTagline="Nature simulated. Motion made permanent. Energy you can wear."
        videoUrl="https://media.base44.com/videos/public/69faf9bf22b66c1b2ecc7063/077f8d150_no_rotation_only_up_or_down__r9ie64ljbdcqr440776y_1.mp4"
      />
      <MaterialsSection craftImage={CRAFT_IMAGE} />
      <MakingSection makingImage={MAKING_IMAGE} />
      <CommissionSection />
      <Footer />

      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}