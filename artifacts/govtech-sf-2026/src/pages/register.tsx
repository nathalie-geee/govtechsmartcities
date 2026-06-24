import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Valid email is required"),
  organization: z.string().min(2, "Organization is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  country: z.string().min(2, "Country is required"),
  ticketTier: z.string().min(1, "Please select a ticket tier"),
  dietaryRequirements: z.string().optional(),
  accessibilityNeeds: z.string().optional(),
});

export default function Register() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      organization: "",
      jobTitle: "",
      country: "",
      ticketTier: "",
      dietaryRequirements: "",
      accessibilityNeeds: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Registration Submitted!",
      description: "We've sent a confirmation email to " + values.email,
    });
    setStep(4); // Success step
  }

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) {
      fieldsToValidate = ['firstName', 'lastName', 'email', 'organization', 'jobTitle', 'country'];
    } else if (step === 2) {
      fieldsToValidate = ['ticketTier'];
    }
    
    const isStepValid = await form.trigger(fieldsToValidate);
    if (isStepValid) setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black font-serif text-sidebar mb-4">Attendee Registration</h1>
          <p className="text-muted-foreground">Secure your spot at GovTech SF 2026</p>
        </div>

        {step < 4 && (
          <div className="flex justify-between items-center mb-8 relative">
            <div className="absolute left-0 top-1/2 w-full h-1 bg-border -z-10 -translate-y-1/2 rounded-full"></div>
            <div className="absolute left-0 top-1/2 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300" style={{ width: `${((step - 1) / 2) * 100}%` }}></div>
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= i ? 'bg-primary text-white' : 'bg-white text-muted-foreground border-2 border-border'}`}>
                {i}
              </div>
            ))}
          </div>
        )}

        <Card className="shadow-lg border-0">
          <CardContent className="p-6 md:p-10">
            {step === 4 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="text-3xl font-bold font-serif mb-4">You're All Set!</h2>
                <p className="text-muted-foreground mb-8">We've received your registration and sent a confirmation email. We look forward to welcoming you to San Francisco.</p>
                <Button onClick={() => window.location.href = "/"} className="bg-sidebar hover:bg-sidebar/90">Return to Home</Button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Step 1: Personal Info */}
                  <div className={step === 1 ? 'block' : 'hidden'}>
                    <h2 className="text-2xl font-bold font-serif mb-6">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl><Input placeholder="Jane" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="lastName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl><Input placeholder="Doe" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem className="col-span-1 md:col-span-2">
                          <FormLabel>Email Address</FormLabel>
                          <FormControl><Input placeholder="jane.doe@example.gov" type="email" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="organization" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization</FormLabel>
                          <FormControl><Input placeholder="Ministry of Technology" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="jobTitle" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Job Title</FormLabel>
                          <FormControl><Input placeholder="Director of Digital" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="country" render={({ field }) => (
                        <FormItem className="col-span-1 md:col-span-2">
                          <FormLabel>Country</FormLabel>
                          <FormControl><Input placeholder="United States" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Step 2: Ticket & Details */}
                  <div className={step === 2 ? 'block' : 'hidden'}>
                    <h2 className="text-2xl font-bold font-serif mb-6">Ticket & Requirements</h2>
                    <div className="space-y-6">
                      <FormField control={form.control} name="ticketTier" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Select Ticket Tier</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a ticket type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="student">Student / Academic ($199)</SelectItem>
                              <SelectItem value="gov">Government / NGO ($499)</SelectItem>
                              <SelectItem value="standard">Standard Delegate ($899)</SelectItem>
                              <SelectItem value="vip">VIP / Premium ($1,499)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="dietaryRequirements" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dietary Requirements (Optional)</FormLabel>
                          <FormControl><Input placeholder="Vegetarian, Vegan, Gluten-free, etc." {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="accessibilityNeeds" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Accessibility Needs (Optional)</FormLabel>
                          <FormControl><Textarea placeholder="Please let us know if you require any specific accommodations" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* Step 3: Payment */}
                  <div className={step === 3 ? 'block' : 'hidden'}>
                    <h2 className="text-2xl font-bold font-serif mb-6">Payment Details</h2>
                    <div className="bg-slate-100 p-6 rounded-xl border border-border mb-6">
                      <p className="text-center text-muted-foreground font-medium mb-4">Secure Payment Gateway Placeholder</p>
                      <div className="space-y-4 max-w-sm mx-auto opacity-50 pointer-events-none select-none">
                        <Input placeholder="Card Number" />
                        <div className="flex gap-4">
                          <Input placeholder="MM/YY" />
                          <Input placeholder="CVC" />
                        </div>
                        <Input placeholder="Name on Card" />
                      </div>
                    </div>
                    <p className="text-sm text-center text-muted-foreground">By completing registration, you agree to our Terms of Service and Privacy Policy.</p>
                  </div>

                  <div className="flex justify-between pt-6 border-t border-border mt-8">
                    {step > 1 ? (
                      <Button type="button" variant="outline" onClick={prevStep}>Back</Button>
                    ) : (
                      <div></div>
                    )}
                    
                    {step < 3 ? (
                      <Button type="button" onClick={nextStep} className="bg-primary hover:bg-primary/90">Continue</Button>
                    ) : (
                      <Button type="submit" className="bg-primary hover:bg-primary/90">Complete Registration</Button>
                    )}
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
