'use client'

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { type GenerateHighlightReelOutput } from "@/ai/flows/generate-highlight-reel";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Sparkles, Video } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const mockClips = [
    { id: 'clip1', label: 'Goal vs. Supernova SC (2024-10-26)' },
    { id: 'clip2', label: 'Dribble past 3 players vs. Cosmic Rovers (2024-10-19)' },
    { id: 'clip3', label: 'Game-winning assist vs. Meteor United (2024-10-12)' },
    { id: 'clip4', label: 'Defensive clearance off the line vs. Starlight Strikers (2024-10-05)' },
    { id: 'clip5', label: 'Hat-trick goal #3 vs. Nebula Nomads (2024-09-28)' },
    { id: 'clip6', label: 'Long range shot vs. Orion Athletic (2024-09-21)' },
];

const formSchema = z.object({
    playerName: z.string().min(2, { message: "Player name is required." }),
    clips: z.array(z.string()).refine(value => value.some(item => item), {
        message: 'You have to select at least one clip.',
    }),
});

export function HighlightGenerator() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GenerateHighlightReelOutput | null>(null);
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            playerName: "",
            clips: [],
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        setIsLoading(true);
        setResult(null);

        try {
            // NOTE: The `generateHighlightReel` flow is a placeholder.
            // This section simulates the behavior of the AI feature for UI purposes.
            const dummyResult = {
                highlightReelUrl: "https://placehold.co/1280x720.png",
                summary: `An amazing highlight reel for ${values.playerName}, showcasing their incredible talent from the selected matches. Key moments include stunning goals, slick dribbles, and crucial plays.`
            };
            
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            setResult(dummyResult);

        } catch (error) {
            console.error(error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to generate highlight reel. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="font-headline">Create Your Reel</CardTitle>
                <CardDescription>Enter player name and select clips to generate a highlight video.</CardDescription>
            </CardHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-6">
                        <FormField
                            control={form.control}
                            name="playerName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Player Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Leo Martinez" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="clips"
                            render={() => (
                                <FormItem>
                                     <div className="mb-4">
                                        <FormLabel>Select Match Clips</FormLabel>
                                    </div>
                                    <div className="space-y-3">
                                        {mockClips.map((item) => (
                                            <FormField
                                                key={item.id}
                                                control={form.control}
                                                name="clips"
                                                render={({ field }) => {
                                                    return (
                                                        <FormItem
                                                            key={item.id}
                                                            className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 transition-colors has-[:checked]:border-accent"
                                                        >
                                                            <FormControl>
                                                                <Checkbox
                                                                    checked={field.value?.includes(item.id)}
                                                                    onCheckedChange={(checked) => {
                                                                        return checked
                                                                            ? field.onChange([...(field.value || []), item.id])
                                                                            : field.onChange(field.value?.filter((value) => value !== item.id));
                                                                    }}
                                                                />
                                                            </FormControl>
                                                            <FormLabel className="font-normal cursor-pointer flex-1">{item.label}</FormLabel>
                                                        </FormItem>
                                                    );
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <FormMessage className="pt-2" />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" disabled={isLoading} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Generate Highlight Reel
                                </>
                            )}
                        </Button>
                    </CardFooter>
                </form>
            </Form>
            
            {result && (
                <div className="p-6 pt-0">
                    <Alert>
                        <Video className="h-4 w-4" />
                        <AlertTitle className="font-headline">Your Reel is Ready!</AlertTitle>
                        <AlertDescription className="mt-2 space-y-4">
                           <p>{result.summary}</p>
                           <video
                                controls
                                className="w-full rounded-lg aspect-video"
                                poster={result.highlightReelUrl}
                                data-ai-hint="soccer highlight"
                            >
                                <source src="#" type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </AlertDescription>
                    </Alert>
                </div>
            )}
        </Card>
    );
}
