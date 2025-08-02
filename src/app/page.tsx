import { Button } from "@/components/ui/button";
import { Award, Newspaper, Users, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full h-[80vh] relative flex items-center justify-center text-center text-white overflow-hidden">
        <Image
          src="https://placehold.co/1920x1080.png"
          alt="Soccer team celebrating a victory"
          data-ai-hint="soccer team"
          fill={true}
          objectFit="cover"
          className="absolute z-0"
        />
        <div className="absolute z-10 w-full h-full bg-black/60"></div>
        <div className="z-20 p-4 max-w-4xl animate-fade-in-down">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-4 [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
            The Ultimate Soccer League
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto mb-6">
            Join the community, showcase your skills, and compete for glory.
          </p>
          <div className="bg-accent text-accent-foreground rounded-lg p-6 inline-block mb-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <h2 className="font-headline text-2xl md:text-4xl font-bold">Grand Prize</h2>
            <p className="text-4xl md:text-6xl font-bold tracking-wider">R 50 000</p>
          </div>
          <div>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105">
              <Link href="/register">Register Your Team Now</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Why Join League Hub?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We provide a complete platform for players, fans, and coaches to connect and compete.
            </p>
          </div>
          <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-4">
            <FeatureCard
              icon={<Award className="w-8 h-8 text-accent" />}
              title="League Standings"
              description="Track your team's progress with real-time, detailed league standings."
            />
            <FeatureCard
              icon={<Newspaper className="w-8 h-8 text-accent" />}
              title="Latest News"
              description="Stay updated with the latest match results, news, and announcements."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8 text-accent" />}
              title="Community Hub"
              description="Register as a fan, player, coach, or sponsor and be part of the action."
            />
             <FeatureCard
              icon={<Video className="w-8 h-8 text-accent" />}
              title="AI Highlights"
              description="Generate personalized highlight reels of your best moments on the field."
            />
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-headline font-bold tracking-tighter md:text-4xl/tight">
              Ready to Make Your Mark?
            </h2>
            <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Don't miss out on the action. Register today and start your journey to the top of the league.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
             <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 w-full">
              <Link href="/register">Join the League</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="grid gap-4 text-center">
      <div className="flex justify-center items-center rounded-full bg-primary p-4 mx-auto">
        {icon}
      </div>
      <div className="grid gap-1">
        <h3 className="text-lg font-bold font-headline">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
