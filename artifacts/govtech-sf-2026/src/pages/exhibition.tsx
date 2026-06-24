import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { LayoutGrid, Maximize, BoxSelect } from "lucide-react";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Valid email is required"),
  boothPreference: z.string().min(1, "Please select a booth type"),
  industrySector: z.string().min(2, "Industry sector is required"),
  productDescription: z.string().min(10, "Please provide a brief description"),
});

export default function Exhibition() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      boothPreference: "",
      industrySector: "",
      productDescription: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Application Received!",
      description: "We'll review your booth application and send the floor plan.",
    });
    form.reset();
  }

  const booths = [
    { icon: BoxSelect, type: "Standard Booth", size: "3x3m", price: "$4,500", includes: "Shell scheme, fascia board, 1 table, 2 chairs, power socket, 2 exhibitor passes" },
    { icon: Maximize, type: "Premium Booth", size: "6x3m", price: "$8,500", includes: "Shell scheme, premium fascia, 2 tables, 4 chairs, dual power, 4 exhibitor passes, prime location" },
    { icon: LayoutGrid, type: "Island Space", size: "6x6m", price: "$15,000", includes: "Space only for custom build, 4 open sides, power drop, 8 exhibitor passes, premium floor placement" }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Exhibition Floor</h1>
          <p className="text-xl text-muted-foreground">
            Showcase your solutions to thousands of global government decision-makers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {booths.map((booth, idx) => (
            <Card key={idx} className="border border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <booth.icon size={48} className="mx-auto mb-6 text-primary" />
                <h3 className="text-2xl font-bold font-serif mb-2 text-sidebar">{booth.type}</h3>
                <p className="text-lg font-bold text-muted-foreground mb-2">{booth.size}</p>
                <div className="text-3xl font-black text-sidebar mb-6">{booth.price}</div>
                <p className="text-sm text-muted-foreground text-left bg-slate-50 p-4 rounded-xl">
                  <strong>Includes:</strong> {booth.includes}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-slate-50 p-8 md:p-12 rounded-2xl border border-border">
          <h2 className="text-3xl font-bold font-serif text-sidebar mb-6 text-center">Book Your Space</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="companyName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl><Input placeholder="InnovateTech" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="industrySector" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry Sector</FormLabel>
                    <FormControl><Input placeholder="Smart Infrastructure, Cyber, etc." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="contactName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Name</FormLabel>
                    <FormControl><Input placeholder="Jane Smith" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl><Input placeholder="jane@example.com" type="email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="boothPreference" render={({ field }) => (
                <FormItem>
                  <FormLabel>Booth Preference</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select booth type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="standard">Standard Booth (3x3m)</SelectItem>
                      <SelectItem value="premium">Premium Booth (6x3m)</SelectItem>
                      <SelectItem value="island">Island Space (6x6m)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="productDescription" render={({ field }) => (
                <FormItem>
                  <FormLabel>Product/Service Description</FormLabel>
                  <FormControl><Textarea placeholder="Briefly describe what you will be showcasing..." className="min-h-[100px]" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 text-lg">Submit Application</Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
