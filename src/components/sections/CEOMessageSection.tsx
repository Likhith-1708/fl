import ceoBoardroom from '@/assets/ceo-boardroom.jpg';

const CEOMessageSection = () => {
  return (
    <section id="ceo-message" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-4xl font-bold text-foreground mb-8">
              Leading by Design, Growing with Nature
            </h2>
            
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p>
                The future is shaped by the choices we make today.
                At Featherlite, our commitment is simple: create products that bring value to people while caring for the planet that supports us all.
              </p>
              
              <p>
                We design with intention, source responsibly, and manufacture with cleaner energy and smarter processes. Circularity and durability guide our products, ensuring they serve workplaces for years while reducing their impact on the environment.
              </p>
              
              <p>
                As India becomes a hub for global innovation, we are proud to support businesses in building inclusive, sustainable, and inspiring workspaces. Together with our partners, we are moving towards our goal of net-zero emissions by 2040.
              </p>
              
              <p>
                Our furniture supports a new generation of professionals who value wellness, creativity, and clarity. Each design encourages movement, good posture, and healthier routines. By blending beauty with function, we bring joy into workspaces while caring for the environment that supports us all.
              </p>
            </div>
            
            
          </div>
          
          <div className="animate-scale-in">
            <div className="relative">
              <img
                src={ceoBoardroom}
                alt="Modern boardroom representing Featherlite's commitment to sustainable design"
                className="w-full h-[600px] object-cover rounded-2xl shadow-strong"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CEOMessageSection;