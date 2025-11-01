import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MapPin, Mail, Phone, Instagram, Linkedin, Facebook } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    "Archive",
    "Events", 
    "Gallery",
    "Team",
    "Contact"
  ];

  const resources = [
    "FAQ",
    "Resources",
    "Volunteer"
  ];

  const legal = [
    "Privacy Policy",
    "Terms & Conditions"
  ];

  return (
    <footer className="bg-footer border-t border-primary/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Contact Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded"></div>
              <span className="text-xl font-bold text-accent">ECELL</span>
            </div>
            
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Location: Datta Meghe<br />
                College of Engineering, Sector 3<br />
                Navi Mumbai</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <Button 
                    variant="ghost" 
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-accent font-normal justify-start"
                  >
                    {link}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-2">
              {resources.map((resource) => (
                <li key={resource}>
                  <Button 
                    variant="ghost" 
                    className="h-auto p-0 text-sm text-muted-foreground hover:text-accent font-normal justify-start"
                  >
                    {resource}
                  </Button>
                </li>
              ))}
            </ul>
            
            <div className="mt-4">
              <h4 className="font-medium text-foreground mb-2">Legal</h4>
              <ul className="space-y-1">
                {legal.map((item) => (
                  <li key={item}>
                    <Button 
                      variant="ghost" 
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-accent font-normal justify-start"
                    >
                      {item}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>contact@dmceecell.com</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Instagram className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">@DMCE.ECELL</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Linkedin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">@ECELL DMCE</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Facebook className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">@ECELL DMCE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-primary/20" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>© 2023 ECELL | E-CELL DMCE. All Rights Reserved</p>
          <Button 
            size="icon" 
            variant="ghost" 
            className="mt-4 sm:mt-0 h-8 w-8 rounded-full border border-primary/20 hover:bg-primary/10"
          >
            ?
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;