import { Button } from "./ui/button";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mx-auto mb-6 flex items-center justify-center text-white text-5xl">
            JD
          </div>
        </div>
        
        <h1 className="mb-4">
          Hi, I'm <span className="text-blue-600">Jane Doe</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Full-Stack Developer & UI/UX Enthusiast
        </p>
        
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          I create beautiful, functional web applications that solve real-world problems. 
          With expertise in React, TypeScript, and modern web technologies, I bring ideas to life.
        </p>
        
        <div className="flex gap-4 justify-center mb-12">
          <Button size="lg">
            <Mail className="mr-2 h-4 w-4" />
            Get In Touch
          </Button>
          <Button variant="outline" size="lg">
            View My Work
          </Button>
        </div>
        
        <div className="flex gap-4 justify-center">
          <Button variant="ghost" size="icon">
            <Github className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Linkedin className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Mail className="h-5 w-5" />
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-gray-400" />
      </div>
    </section>
  );
}
