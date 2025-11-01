import Navigation from "@/components/Navigation";
import TeamCard from "@/components/TeamCard";
import Footer from "@/components/Footer";
import sanjanaImg from '../assets/sanjana.jpg';
import abhin from '../assets/abhin.png';
import aditya from '../assets/aditya.png';
import divesh from '../assets/divesh.png';
import gandharv from '../assets/gandharv.png';
import gauri from '../assets/gauri.png';
import kaustubh from '../assets/kaustubh.png';
import piyush from '../assets/piyush.png';
import pranali from '../assets/pranali.png';
import riya from '../assets/riya.png';
import sanjana from '../assets/sanjana.jpg';
import shekhar from '../assets/shekhar.png';
import shriram from '../assets/shriram.png';
import swara from '../assets/swara.png';
import vedant from '../assets/vedant.png';


const Index = () => {
  // Team members data - Add name and position for each member
  const teamMembers = [
    { id: 1, name: "SANJANA SAW", position: "Chairperson", image: sanjanaImg, linkedin: "https://linkedin.com/in/member1", email: "member1@example.com" },
    { id: 2, name: "ABHIN SHETTY", position: "Co-Chairperson (IR)", image: abhin, linkedin: "", email: "" },
    { id: 3, name: "SHEKHAR SINGH", position: "Co-Chairperson (OPS)", image: shekhar, linkedin: "", email: "" },
    { id: 4, name: "ADITYA DONGRE", position: "Initiative Head (ALUMNI)", image: aditya, linkedin: "", email: "" },
    { id: 5, name: "RIYA PEREIRA", position: "Initiative Head (INCUBATION)", image: riya, linkedin: "", email: "" },
    { id: 6, name: "SHRIRAM NALAWADE", position: "Initiative Head (NEC)", image: shriram, linkedin: "", email: "" },
    { id: 7, name: "GAURI PACHPOL", position: "Initiative Head (ENSPIRE)", image: gauri, linkedin: "", email: "" },
    { id: 8, name: "VEDANT SALUNKHE", position: "Creative Head", image: vedant, linkedin: "", email: "" },
    { id: 9, name: "SWARA SHIVANKAR", position: "Creative Head", image: swara, linkedin: "", email: "" },
    { id: 10, name: "GANDHARV PATIL", position: "Social Media Head", image: gandharv, linkedin: "", email: "" },
    { id: 11, name: "KAUSTUBH RANE", position: "Social Media Head", image: kaustubh, linkedin: "", email: "" },
    { id: 12, name: "PRANALI MANDVE", position: "PR Head", image: pranali, linkedin: "", email: "" },
    { id: 13, name: "DIVESH PRASAD", position: "Documentation Head", image: divesh, linkedin: "", email: "" },
    { id: 14, name: "PIYUSH BARDE", position: "Tech Head", image: piyush, linkedin: "", email: "" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Meet Our Team Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-center text-accent mb-16 tracking-wide">
              MEET OUR TEAM
            </h1>
            
            {/* Team Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {teamMembers.map((member) => (
                <TeamCard
                  key={member.id}
                  name={member.name}
                  position={member.position}
                  image={member.image}
                  linkedin={member.linkedin}
                  email={member.email}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
