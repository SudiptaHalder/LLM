import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Brain, BookOpen, Award, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="border-b">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold">
            AI Learning Platform
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/courses" className="text-sm font-medium hover:text-primary">
              Courses
            </Link>
            <Link href="/login" className="text-sm font-medium hover:text-primary">
              Login
            </Link>
            <Button asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl font-bold tracking-tight mb-6">
              Master AI and LLM Development
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Learn from industry experts, build real-world projects, and get personalized guidance from our AI tutor.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/courses">
                  Browse Courses <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Our Platform
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardHeader>
                  <div className="inline-flex p-3 bg-primary/10 rounded-lg mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 mt-auto">
        <div className="container text-center text-sm text-muted-foreground">
          © 2024 AI Learning Platform. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: "AI Tutor",
    description: "Get instant help from our AI tutor trained on course content",
    icon: Brain,
  },
  {
    title: "Interactive Courses",
    description: "Learn with hands-on exercises and real-world projects",
    icon: BookOpen,
  },
  {
    title: "Certificates",
    description: "Earn certificates to showcase your skills",
    icon: Award,
  },
  {
    title: "Community",
    description: "Learn with peers and get support from instructors",
    icon: Users,
  },
];