import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "./ui/button";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl mb-2">Jane Doe</h3>
            <p className="text-gray-400">Full-Stack Developer & UI/UX Enthusiast</p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="ghost" size="icon" className="text-white hover:text-blue-400">
              <Github className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-blue-400">
              <Linkedin className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-blue-400">
              <Mail className="h-5 w-5" />
            </Button>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
          <p className="flex items-center justify-center gap-2">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by Jane Doe © 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
