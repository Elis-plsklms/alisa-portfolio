import { Card, CardContent } from "./ui/card";
import { Code2, Palette, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code following best practices and industry standards."
  },
  {
    icon: Palette,
    title: "Design First",
    description: "Creating intuitive user experiences with attention to detail and aesthetic excellence."
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and efficiency without compromising functionality."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with teams to deliver projects on time and exceed expectations."
  }
];

export function About() {
  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm a passionate developer with 5+ years of experience building web applications. 
            I love turning complex problems into simple, beautiful, and intuitive solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="text-center">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
