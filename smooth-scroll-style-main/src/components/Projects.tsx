import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    title: "Chatbot",
    description: "Built an interactive chatbot that answers questions about AI",
    image: "/projects/chatbot.jpeg",
    technologies: ["AI", "Natural Language Processing", "Web Development"],
    liveUrl: "https://ai-tutor-e1cbfabd.base44.app/",
    
  },
  {
    title: "Figma Prototype",
    description: "Designed a mobile app prototype that helps gardeners keep their plants healthy and thriving",
    image: "/projects/chatbot.jpeg",
    technologies: ["UI/UX Design", "Figma", "Mobile App Design", "Prototyping"],
    liveUrl: "https://www.figma.com/proto/3U1FB1X9exUrRMmNffGmfg/Plant-Guard?node-id=18-81&t=DUHIa7OwLHP8HE8m-1",
    
  },
  {
    title: "Resume Builder",
    description: "Developed a tool that creates professional resumes quickly and easily",
    image: "/projects/resume-builder.jpeg",
    technologies: ["React", "Web Development", "Document Generation"],
    liveUrl: "https://app--resume-craft-pro-8348b480.base44.app/",
    
  },
  {
    title: "Content Generator",
    description: "Created a generator that produces code, images, or articles using AI",
    image: "/projects/content-generator.jpeg",
    technologies: ["AI", "Content Generation", "Web Development"],
    liveUrl: "https://app--content-forge-ai-8827c77f.base44.app/",
    
  },
  {
    title: "Analysis Dashboard",
    description: "Built a dashboard that visualizes emotions and opinions hidden in text data",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    technologies: ["Data Analysis", "Streamlit", "Sentiment Analysis", "Python"],
    liveUrl: "https://devbybyron-sentiment-analysis-dashboard-app-wjrvks.streamlit.app/",
    
  },
  {
    title: "Bias Audit Report (Titanic Dataset)",
    description: "Conducted a bias audit on the Titanic dataset to highlight fairness and ethical issues in AI",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    technologies: ["Data Science", "Ethics in AI", "Python", "Research"],
    liveUrl: "https://colab.research.google.com/drive/1Ko6NcWUhURONCSAYbRxiWqvs3Yg_GCAH?usp=sharing",
    
  },
  {
    title: "ReadEasy",
    description: "Designed an accessibility-focused app that helps visually impaired users read, listen to, and extract text from documents",
    image: "/projects/ReadEasy.jpeg",
    technologies: ["Accessibility", "Text-to-Speech", "Web Development", "Inclusive Design"],
    liveUrl: "https://readeazy.netlify.app/",
    
  },
  {
    title: "Author Portfolio",
    description: "Created a clean and engaging portfolio website to showcase an author's work and achievements",
    image: "/projects/Author-Portfolio.png",
    technologies: ["Web Development", "Portfolio Design", "React", "Responsive Design"],
    liveUrl: "https://nicholas-sparks-book-showcase.netlify.app/",
    
  },
];

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);
  const displayedProjects = showAll ? projects : projects.slice(0, 2);

  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          My <span className="text-primary">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {displayedProjects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">{project.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 border-primary hover:bg-primary hover:text-primary-foreground"
                >
                  
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {projects.length > 2 && (
          <div className="flex justify-center mt-12">
            <Button
              onClick={() => setShowAll(!showAll)}
              variant="outline"
              size="lg"
              className="border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  Show More <ChevronDown className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};
