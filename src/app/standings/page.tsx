import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const standingsData = [
  { pos: 1, team: "Galactic FC", p: 10, w: 8, d: 1, l: 1, gd: "+25", pts: 25, form: ["W", "W", "W", "L", "W"] },
  { pos: 2, team: "Cosmic Rovers", p: 10, w: 7, d: 2, l: 1, gd: "+18", pts: 23, form: ["W", "D", "W", "W", "W"] },
  { pos: 3, team: "Starlight Strikers", p: 10, w: 6, d: 2, l: 2, gd: "+12", pts: 20, form: ["L", "W", "D", "W", "W"] },
  { pos: 4, team: "Meteor United", p: 10, w: 5, d: 3, l: 2, gd: "+8", pts: 18, form: ["D", "W", "D", "W", "L"] },
  { pos: 5, team: "Nebula Nomads", p: 10, w: 4, d: 4, l: 2, gd: "+5", pts: 16, form: ["W", "D", "D", "L", "W"] },
  { pos: 6, team: "Supernova SC", p: 10, w: 4, d: 2, l: 4, gd: "0", pts: 14, form: ["L", "L", "W", "D", "W"] },
  { pos: 7, team: "Orion Athletic", p: 10, w: 3, d: 3, l: 4, gd: "-5", pts: 12, form: ["D", "L", "W", "D", "L"] },
  { pos: 8, team: "Andromeda Albion", p: 10, w: 2, d: 2, l: 6, gd: "-15", pts: 8, form: ["L", "W", "L", "L", "D"] },
  { pos: 9, team: "Pulsar City", p: 10, w: 1, d: 1, l: 8, gd: "-22", pts: 4, form: ["L", "L", "L", "D", "L"] },
  { pos: 10, team: "Quasar Wanderers", p: 10, w: 0, d: 2, l: 8, gd: "-26", pts: 2, form: ["L", "D", "L", "L", "L"] },
];


function FormBadge({ result }: { result: string }) {
  if (result === 'W') {
    return <Badge className="bg-accent text-accent-foreground hover:bg-accent/90 border-transparent w-6 h-6 flex items-center justify-center">W</Badge>;
  }
  if (result === 'D') {
    return <Badge variant="secondary" className="w-6 h-6 flex items-center justify-center">D</Badge>;
  }
  return <Badge variant="destructive" className="w-6 h-6 flex items-center justify-center">L</Badge>;
}

export default function StandingsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">
        League Standings
      </h1>
      <Card className="overflow-hidden shadow-lg">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[50px] text-center">Pos</TableHead>
              <TableHead>Team</TableHead>
              <TableHead className="text-center hidden sm:table-cell">P</TableHead>
              <TableHead className="text-center hidden sm:table-cell">W</TableHead>
              <TableHead className="text-center hidden sm:table-cell">D</TableHead>
              <TableHead className="text-center hidden sm:table-cell">L</TableHead>
              <TableHead className="text-center hidden md:table-cell">GD</TableHead>
              <TableHead className="text-center">Pts</TableHead>
              <TableHead className="text-right w-[150px] hidden md:table-cell">Form</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {standingsData.map((row) => (
              <TableRow key={row.pos}>
                <TableCell className="font-medium text-center">{row.pos}</TableCell>
                <TableCell className="font-medium">{row.team}</TableCell>
                <TableCell className="text-center hidden sm:table-cell">{row.p}</TableCell>
                <TableCell className="text-center hidden sm:table-cell">{row.w}</TableCell>
                <TableCell className="text-center hidden sm:table-cell">{row.d}</TableCell>
                <TableCell className="text-center hidden sm:table-cell">{row.l}</TableCell>
                <TableCell className="text-center hidden md:table-cell">{row.gd}</TableCell>
                <TableCell className="font-bold text-center">{row.pts}</TableCell>
                <TableCell className="text-right hidden md:table-cell">
                    <div className="flex justify-end gap-1">
                        {row.form.map((f, i) => <FormBadge key={i} result={f} />)}
                    </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
