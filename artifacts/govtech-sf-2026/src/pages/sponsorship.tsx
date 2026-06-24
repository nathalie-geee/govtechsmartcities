import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Check } from "lucide-react";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Valid email is required"),
  package: z.string().min(1, "Please select a package"),
  message: z.string().optional(),
});

export default function Sponsorship() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      package: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Inquiry Sent!",
      description: "Our sponsorship team will contact you shortly.",
    });
    form.reset();
  }

  const packages = [
    {
      name: "Platinum",
      price: "$50,000",
      features: ["Main Stage Speaking Slot", "Premium 6x6m Booth", "20 Delegate Passes", "VIP Gala Table", "Lead Branding on all materials"]
    },
    {
      name: "Gold",
      price: "$25,000",
      features: ["Panel Speaking Slot", "Premium 6x3m Booth", "10 Delegate Passes", "Gala Tickets (4)", "Prominent Branding"]
    },
    {
      name: "Silver",
      price: "$10,000",
      features: ["Workshop Sponsorship", "Standard 3x3m Booth", "5 Delegate Passes", "Gala Tickets (2)", "Standard Branding"]
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Sponsorship Opportunities</h1>
          <p className="text-xl text-muted-foreground">
            Position your organization at the forefront of global government technology innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg, idx) => (
            <Card key={idx} className={`border ${idx === 0 ? 'border-primary shadow-xl' : 'border-border'}`}>
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-2xl font-bold font-serif mb-2">{pkg.name}</CardTitle>
                <div className="text-4xl font-black text-sidebar mb-2">{pkg.price}</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {pkg.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <Check className="text-primary shrink-0 mt-0.5" size={16} />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-slate-50 p-8 md:p-12 rounded-2xl border border-border">
          <h2 className="text-3xl font-bold font-serif text-sidebar mb-6 text-center">Inquire About Sponsorship</h2>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="companyName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl><Input placeholder="Acme Corp" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="contactName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl><Input placeholder="john@example.com" type="email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="package" render={({ field }) => (
                <FormItem>
                  <FormLabel>Interested Package</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a package" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="platinum">Platinum</SelectItem>
                      <SelectItem value="gold">Gold</SelectItem>
                      <SelectItem value="silver">Silver</SelectItem>
                      <SelectItem value="bronze">Bronze ($5,000)</SelectItem>
                      <SelectItem value="custom">Custom Partnership</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Message (Optional)</FormLabel>
                  <FormControl><Textarea placeholder="Tell us about your objectives..." {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 h-12 text-lg">Submit Inquiry</Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
