import { useState } from 'react';
import { PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

import bengaluruFactoryImage from '@/assets/Ultratech@Mumbai_DSC4394HD.jpg';
import greencoAwardImage from '@/assets/Chairs.jpeg';
import chennaiFactoryImage from '@/assets/Board Room.jpeg';

import heightAdjustableImage from '@/assets/Height_Adjust_1608.jpg';
import amazeChairImage from '@/assets/Amaze-45.jpg';

import aiotaImage from '@/assets/certification/AIOTA.png';
import bifmaImage from '@/assets/certification/bifma.png';
import declareImage from '@/assets/certification/DECLARE.png';
import epdImage from '@/assets/certification/EPD.png';
import igbcImage from '@/assets/certification/FOS - IGBC.jpeg';
import greenCoImage from '@/assets/certification/FP GreenCO.png';
import greenGuardImage from '@/assets/certification/GreenGuard.png';
import greenProImage from '@/assets/certification/GreenPro.jpeg';
import grihaImage from '@/assets/certification/GRIHA.png';
import iso14001Image from '@/assets/certification/ISO 14001.png';
import iso45001Image from '@/assets/certification/ISO 45001.png';
import iso50001Image from '@/assets/certification/ISO 50001.png';
import iso9001Image from '@/assets/certification/ISO 9001.png';
import levelImage from '@/assets/certification/Level.png';

const productDescriptions = {
  'Height Adjustable Table': `The Height Adjustable Table is designed with people and the planet in mind. Its adaptability goes beyond ergonomics, From locally sourced materials to modular construction, HAT is built to last, to be reused, and to reduce its footprint across its lifecycle.

Materials with Purpose:
1. Steel frames with up to 20% recycled content
2. Work surfaces crafted from FSC® CoC certified wood
3. Boards containing up to 50% recycled content
4. Finishes designed to minimize emissions

Durable & Modular:
1. Engineered for long-term use in dynamic workplaces
2. Replaceable components extend life and reduce waste
3. Designed to adapt to evolving workspace needs

Wellness + Planet:
1. Ergonomic adjustability supports healthier ways of working
2. Energy-efficient actuators minimize standby power draw
3. 96.74% of raw materials (by weight) are sourced within 400 km, supporting local supply chains and reducing transport emissions

Certified for Transparency:
1. EPD certified to demonstrate verified environmental impacts
2. Declare LBC Red List Approved, confirming the product is free from harmful substances
3. GreenGuard Gold Certified
4. GreenPro Certified`,

  'Amaze Chair': `The Amaze Chair shows how ergonomics and sustainability can sit side by side. Every detail, from material choices to replaceable parts, is designed for durability, recyclability, and user well-being. Built to perform in demanding workplaces, it’s a chair that supports both people and the planet.

Smart Ergonomics:
1. AIOTA Certified design for posture and comfort
2. Self-calibrating recline mechanism with no manual adjustments

Durability You Can Trust:
1. BIFMA compliant, tested for intensive use
2. Built for longevity with minimal maintenance

Healthier Workspaces:
1. GreenGuard Gold Certified for low chemical emissions, ensuring better indoor air quality
2. Manufactured in a GreenCo-rated facility following sustainable practices
3. GreenPro Certified for verified lifecycle sustainability
4. Compliant with EMS & OHSMS standards`,
};

export default function MakingItRightSection() {
  const [modalProduct, setModalProduct] = useState<string | null>(null);

  const videoLinks = {
    'Bengaluru Factory Tour': 'https://www.youtube.com/watch?v=JKj34tfLO7Y',
    'GreenCo Award': 'https://www.youtube.com/watch?v=JKj34tfLO7Y',
    'Chennai Factory': 'https://youtu.be/OLsBpVS910?si=xWdKFCicsOGUf5se',
  };

  const factoryVideos = [
    { title: 'Bengaluru Factory Tour', image: bengaluruFactoryImage, videoKey: 'Bengaluru Factory Tour' },
    { title: 'GreenCo Award', image: greencoAwardImage, videoKey: 'GreenCo Award' },
    { title: 'Chennai Factory Tour', image: chennaiFactoryImage, videoKey: 'Chennai Factory' },
  ];

  const factoryCertifications = [
    { name: 'IGBC Gold', image: igbcImage },
    { name: 'GreenCo Gold', image: greenCoImage },
    { name: 'ISO 9001', image: iso9001Image },
    { name: 'ISO 14001', image: iso14001Image },
    { name: 'ISO 45001', image: iso45001Image },
    { name: 'ISO 50001', image: iso50001Image },
  ];

  const certifiedProducts = [
    { name: 'GREENGUARD GOLD', count: 41, description: 'Certified Products', image: greenGuardImage },
    { name: 'GreenPro', count: 157, description: 'Certified Products', image: greenProImage },
    { name: 'BIFMA Level', count: 6, description: 'Certified Products', image: levelImage },
    { name: 'BIFMA Compliant', count: 22, description: 'Products', image: bifmaImage },
    { name: 'GRIHA', count: 17, description: 'Certified Products', image: grihaImage },
    { name: 'Declare', count: 1, description: 'LBC Red List Approved', image: declareImage },
    { name: 'EPD', count: null, description: 'Height Adjustable Table', image: epdImage },
    { name: 'AIOTA', count: null, description: 'Ergonomic Chairs', image: aiotaImage },
  ];

  return (
    <section id="making-it-right" className="py-20 bg-secondary-30">
      <div className="max-w-[1600px] mx-auto px-6">

        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">Manufacturing in Balance with Nature</h2>
          <p className="text-xl text-black max-w-4xl mx-auto">
            Manufacturing is at our core, balancing productivity and responsibility.
          </p>
        </div>

        {/* Factory Videos */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 text-center">Featherlite Factory</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {factoryVideos.map(({ title, image, videoKey }, idx) => (
              <Card key={idx} className="bg-gradient-card shadow-md">
                <CardContent className="p-6 relative">
                  <img src={image} alt={title} className="w-full h-48 object-cover rounded-lg" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 rounded-lg bg-black/40">
                    <h4 className="mb-2 text-lg text-white text-center">{title}</h4>
                    <Button
                      onClick={() => window.open(videoLinks[videoKey], '_blank', 'noopener')}
                      className="backdrop-blur-sm border border-white/30 bg-white/20 text-white hover:bg-white/30"
                    >
                      <PlayCircle className="mr-2" /> Watch Video
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h3 className="mb-8 text-center text-2xl font-semibold">Factory Certifications</h3>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {factoryCertifications.map(({ name, image }, idx) => (
              <div key={idx} className="flex flex-col items-center rounded-lg bg-gradient-card p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                <img src={image} alt={name} className="mb-2 h-20 w-auto" />
                <div className="text-sm font-semibold">{name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Products */}
        <div className="mb-16">
          <h3 className="mb-8 text-center text-2xl font-semibold">Certified for People and the Planet</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certifiedProducts.map(({ name, count, description, image }, idx) => {
              const isSmallImage = name === 'BIFMA Compliant' || name === 'Declare';
              return (
                <div key={idx} className="flex flex-col items-center rounded-lg bg-gradient-card p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <img
                    src={image}
                    alt={name}
                    className={`mb-2 w-auto ${isSmallImage ? 'small-cert-image' : 'h-20'}`}
                  />
                  {count !== null && <div className="mb-1 text-lg font-bold text-primary">{count}</div>}
                  <div className="text-sm font-semibold">{name}</div>
                  <div className="text-xs">{description}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Product Showcase */}
<div className="mb-16">
  <h3 className="mb-8 text-center text-2xl font-semibold">Sustainable Products</h3>
  <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
    <Card className="flex flex-col items-center rounded-xl bg-white p-6 shadow-md">
      <h4 className="mb-4 text-xl font-semibold">Height Adjustable Table</h4>
      <img
        src={heightAdjustableImage}
        alt="Height Adjustable Table"
        className="mb-4 w-full rounded-lg object-contain"
      />
      <Button
        className="text-lg px-10 py-4 bg-gradient-to-r from-[#6FA842] to-[#A4D974] hover:opacity-90 text-white transition-all duration-300 shadow-strong hover:shadow-stronger hover:scale-105"
        onClick={() => setModalProduct("Height Adjustable Table")}
      >
        Learn More
      </Button>
    </Card>
    <Card className="flex flex-col items-center rounded-xl bg-white p-6 shadow-md">
      <h4 className="mb-4 text-xl font-semibold">Amaze Chair</h4>
      <img
        src={amazeChairImage}
        alt="Amaze Chair"
        className="mb-4 w-full rounded-lg object-contain"
      />
      <Button
        className="text-lg px-10 py-4 bg-gradient-to-r from-[#6FA842] to-[#A4D974] hover:opacity-90 text-white transition-all duration-300 shadow-strong hover:shadow-stronger hover:scale-105"
        onClick={() => setModalProduct("Amaze Chair")}
      >
        Learn More
      </Button>
    </Card>
  </div>
</div>


        {/* Product Modal */}
        <Dialog open={!!modalProduct} onOpenChange={() => setModalProduct(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>{modalProduct}</DialogTitle>
            </DialogHeader>
            <div className="my-4 whitespace-pre-line max-h-[400px] overflow-auto text-black">
              {modalProduct ? productDescriptions[modalProduct] : ""}
              {/* Certification images displayed below description */}
              {modalProduct === 'Height Adjustable Table' && (
                <div className="flex flex-wrap gap-4 mt-4 justify-center">
                  <img src={epdImage} alt="EPD" className="h-16 w-auto" />
                  <img src={greenProImage} alt="GreenPro" className="h-16 w-auto" />
                  <img src={greenGuardImage} alt="GreenGuard" className="h-16 w-auto" />
                  <img src={declareImage} alt="Declare" className="h-16 w-auto" />
                </div>
              )}
              {modalProduct === 'Amaze Chair' && (
                <div className="flex flex-wrap gap-4 mt-4 justify-center">
                  <img src={aiotaImage} alt="AIOTA" className="h-16 w-auto" />
                  <img src={greenProImage} alt="GreenPro" className="h-16 w-auto" />
                  <img src={greenGuardImage} alt="GreenGuard" className="h-16 w-auto" />
                  <img src={bifmaImage} alt="BIFMA" className="h-16 w-auto" />
                  <img src={grihaImage} alt="GRIHA" className="h-16 w-auto" />
                </div>
              )}
            </div>
            <div className="text-right">
              <Button onClick={() => setModalProduct(null)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}

