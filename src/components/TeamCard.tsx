import { useState } from 'react';
import { Linkedin, Mail } from 'lucide-react';

interface TeamCardProps {
  name?: string;
  position?: string;
  image?: string;
  linkedin?: string;
  email?: string;
}

const TeamCard = ({ 
  name = "SANJANA SAW", 
  position = "Chairperson", 
  image = "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  linkedin = "https://linkedin.com/in/sanjana-saw",
  email = "sanjana.saw@example.com"
}: TeamCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleLinkedInClick = () => {
    if (linkedin) window.open(linkedin, '_blank');
  };

  const handleMailClick = () => {
    if (email) window.location.href = `mailto:${email}`;
  };

  const handleContactClick = () => {
    if (email) window.location.href = `mailto:${email}`;
  };

  return (
    <div 
      className="w-full rounded-2xl shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered ? (
        // Full profile image on hover with red frame
        <div className="relative w-full h-full">
          <div className="w-full h-full p-2" style={{
            background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%)'
          }}>
            <img 
              src={image}
              alt={`${name} Full Profile`}
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>
          {/* Bottom overlay with icons and button */}
          <div className="absolute bottom-0 left-0 right-0 bg-black p-4">
            <div className="flex items-center justify-between">
              {/* Social Icons */}
              <div className="flex space-x-3">
                <button 
                  className="bg-white text-black p-1.5 rounded hover:bg-gray-200 transition-colors"
                  onClick={handleLinkedInClick}
                >
                  <Linkedin size={16} fill="currentColor" />
                </button>
                
                <button 
                  className="text-white hover:text-yellow-400 transition-colors"
                  onClick={handleMailClick}
                >
                  <Mail size={20} />
                </button>
              </div>
              
              {/* Contact Me Button */}
              <button 
                className="text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105" 
                style={{
                  background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%)',
                  boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4), 0 0 20px rgba(220, 38, 38, 0.2)'
                }}
                onClick={handleContactClick}
              >
                Contact Me
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Original card design
        <>
          {/* Red Header Section with Profile Image */}
          <div className="h-20 relative rounded-tl-2xl" style={{
            background: 'linear-gradient(135deg, #7f1d1d 0%, #450a0a 50%, #1c0404 100%)'
          }}>
            <div className="absolute -bottom-16 left-4">
              <div className="w-32 h-32 rounded-full bg-gray-300 overflow-hidden border-4 border-white">
                <img 
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Black Content Section */}
          <div className="bg-black pt-20 pb-6 px-6 rounded-b-2xl">
            {/* Name */}
            <h2 className="text-yellow-400 text-2xl mb-1 tracking-wide text-center truncate whitespace-nowrap" style={{fontFamily: 'Oswald, sans-serif', fontWeight: 'bold'}}>
              {name}
            </h2>
            
            {/* Title */}
            <p className="text-white text-sm mb-6 text-center">
              {position}
            </p>
            
            {/* Bottom Section with Icons and Button */}
            <div className="flex items-center justify-between">
              {/* Social Icons */}
              <div className="flex space-x-3">
                <button 
                  className="bg-white text-black p-1.5 rounded hover:bg-gray-200 transition-colors"
                  onClick={handleLinkedInClick}
                >
                  <Linkedin size={16} fill="currentColor" />
                </button>
                
                <button 
                  className="text-white hover:text-yellow-400 transition-colors"
                  onClick={handleMailClick}
                >
                  <Mail size={20} />
                </button>
              </div>
              
              {/* Contact Me Button */}
              <button 
                className="text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105" 
                style={{
                  background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 50%, #7f1d1d 100%)',
                  boxShadow: '0 4px 15px rgba(220, 38, 38, 0.4), 0 0 20px rgba(220, 38, 38, 0.2)'
                }}
                onClick={handleContactClick}
              >
                Contact Me
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TeamCard;