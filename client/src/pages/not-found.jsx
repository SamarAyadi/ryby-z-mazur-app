import { Link } from "wouter";
import { Fish, Home } from "lucide-react";
import { Button } from "@/components/ui/button.jsx";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="text-center px-6">
        <Fish className="w-16 h-16 mx-auto text-primary mb-6" />
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
          404
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          This page seems to have swum away...
        </p>
        <Link href="/">
          <Button size="lg" data-testid="button-go-home">
            <Home className="w-5 h-5 mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
