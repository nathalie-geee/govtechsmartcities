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
import { BadgeCheck, Users, Megaphone, Laptop, CalendarCheck } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  availability: z.string().min(1, "Please select availability"),
  preferredRole: z.string().min(1, "Please select a preferred role"),
  skills: z.string().optional(),
  motivation: z.string().min(10, "Please share why you want to volunteer"),
});

export default function Volunteer() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      availability: "",
      preferredRole: "",
      skills: "",
      motivation: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Application Received!",
      description: "Thank you for volunteering. Our team will be in touch.",
    });
    form.reset();
  }

  const roles = [
    { icon: BadgeCheck, title: "Registration Desk", desc: "Welcome delegates, hand out badges, and provide initial orientation." },
    { icon: Users, title: "Session Support", desc: "Assist speakers, manage Q&A microphones, and ensure rooms run smoothly." },
    { icon: Laptop, title: "Tech Support", desc: "Help with the conference app, Wi-Fi, and basic technical queries." },
    { icon: Megaphone, title: "Social Media", desc: "Capture moments, write live updates, and help manage the digital conversation." },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Volunteer with Us</h1>
          <p className="text-xl text-muted-foreground">
            Be part of the team that makes GovTech SF 2026 happen. Gain invaluable experience, free access to sessions, and incredible networking opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold font-serif text-sidebar mb-6">Available Roles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {roles.map((role, idx) => (
                <Card key={idx} className="border border-border">
                  <CardContent className="p-6">
                    <role.icon className="text-primary mb-4" size={32} />
                    <h3 className="font-bold mb-2">{role.title}</h3>
                    <p className="text-sm text-muted-foreground">{role.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 bg-primary/10 p-6 rounded-xl border border-primary/20">
              <h3 className="font-bold font-serif text-sidebar text-xl mb-3 flex items-center gap-2">
                <CalendarCheck className="text-primary" /> Commitment & Perks
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sidebar/80 text-sm">
                <li>Minimum commitment of one half-day shift during the conference.</li>
                <li>Mandatory 2-hour orientation on Oct 5.</li>
                <li>Free access to all sessions when not on duty.</li>
                <li>Exclusive GovTech SF volunteer apparel.</li>
                <li>Meals provided during your shifts.</li>
                <li>Certificate of appreciation.</li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-50 p-8 rounded-2xl border border-border">
            <h2 className="text-2xl font-bold font-serif text-sidebar mb-6">Application Form</h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="Alex Taylor" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl><Input placeholder="alex@example.com" type="email" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField control={form.control} name="availability" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Availability</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="full">Full Day</SelectItem>
                          <SelectItem value="morning">Morning Shift</SelectItem>
                          <SelectItem value="afternoon">Afternoon Shift</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="preferredRole" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Role</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="registration">Registration</SelectItem>
                          <SelectItem value="session">Session Support</SelectItem>
                          <SelectItem value="tech">Tech Support</SelectItem>
                          <SelectItem value="social">Social Media</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="skills" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Relevant Skills/Languages (Optional)</FormLabel>
                    <FormControl><Input placeholder="e.g. Fluent in Spanish, Photography skills" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="motivation" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Why do you want to volunteer?</FormLabel>
                    <FormControl><Textarea placeholder="I'm passionate about civic tech because..." className="min-h-[100px]" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">Submit Application</Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
