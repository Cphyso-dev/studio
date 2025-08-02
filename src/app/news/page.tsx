import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";

const newsData = [
  {
    title: "Galactic FC Secures Top Spot with a Stunning Victory",
    date: "2024-10-26",
    category: "Match Report",
    summary: "A thrilling 3-0 win against Supernova SC puts Galactic FC firmly at the top of the table. The match was a display of tactical genius and flawless execution.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "soccer action"
  },
  {
    title: "Player Spotlight: Leo 'The Comet' Martinez",
    date: "2024-10-25",
    category: "Interview",
    summary: "We sit down with Cosmic Rovers' star striker, Leo Martinez, to talk about his journey, ambitions, and the secret behind his incredible goal-scoring record this season.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "soccer player"
  },
  {
    title: "League Transfer Window Heats Up",
    date: "2024-10-24",
    category: "League News",
    summary: "With the mid-season transfer window now open, several teams are looking to bolster their squads. We analyze the biggest potential moves.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "soccer manager"
  },
  {
    title: "Youth Academy Showcase: The Stars of Tomorrow",
    date: "2024-10-22",
    category: "Community",
    summary: "League Hub is proud to announce the annual youth academy showcase. A look at the promising young talent that will shape the future of the league.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "youth soccer"
  },
  {
    title: "Andromeda Albion's Unlikely Draw",
    date: "2024-10-21",
    category: "Match Report",
    summary: "In a surprising turn of events, bottom-table Andromeda Albion held Meteor United to a 2-2 draw, showcasing immense defensive resilience.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "soccer celebration"
  },
  {
    title: "New Sponsorship Deal Announced",
    date: "2024-10-20",
    category: "Sponsors",
    summary: "League Hub is excited to welcome 'Nova Energy' as the official sponsor for the current season, a partnership that promises to bring more resources to the community.",
    imageUrl: "https://placehold.co/600x400.png",
    aiHint: "business handshake"
  },
];

export default function NewsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">
        League News
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {newsData.map((article, index) => (
          <Link href="#" key={index} className="block group">
            <Card className="overflow-hidden h-full flex flex-col transition-transform group-hover:scale-105 group-hover:shadow-accent/20 shadow-lg">
              <CardHeader className="p-0">
                 <Image
                    src={article.imageUrl}
                    alt={article.title}
                    data-ai-hint={article.aiHint}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover"
                  />
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <Badge variant="secondary" className="mb-2">{article.category}</Badge>
                <CardTitle className="font-headline text-xl mb-2 group-hover:text-accent transition-colors">{article.title}</CardTitle>
                <CardDescription>{article.summary}</CardDescription>
              </CardContent>
              <CardFooter>
                 <p className="text-sm text-muted-foreground">{article.date}</p>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
