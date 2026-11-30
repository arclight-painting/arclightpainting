import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { customerReferralSchema, referralServices, type CustomerReferralInput } from "@/lib/customerReferralForm";

export default function CustomerReferralForm() {
  const [saved, setSaved] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const { register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting } } = useForm<CustomerReferralInput>({
    resolver: zodResolver(customerReferralSchema),
    defaultValues: { referrer_name: "", referrer_email: "", referrer_phone: "", project_details: "", website: "" },
  });
  const fieldError = (name: keyof CustomerReferralInput) => errors[name] && <p id={`${name}-error`} className="mt-2 text-sm text-destructive" role="alert">{errors[name]?.message}</p>;
  const submit = async (values: CustomerReferralInput) => {
    setSubmitError("");
    try {
      const { data, error } = await supabase.functions.invoke("submit-customer-referral", { body: values });
      if (error || data?.ok !== true) {
        setSubmitError("Your referral couldn't be saved. Please try again or call (425) 757-1199.");
        return;
      }
      reset();
      setSaved(true);
    } catch {
      setSubmitError("Your referral couldn't be saved. Please try again or call (425) 757-1199.");
    }
  };

  return <section className="bg-secondary py-16" aria-labelledby="referral-form-heading">
    <div className="container mx-auto max-w-3xl px-4">
      <h2 id="referral-form-heading" className="mb-10 text-center text-3xl md:text-4xl font-bold">Submit a <span className="text-accent">Referral</span></h2>
      {saved ? <div className="text-center" role="status">
        <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-accent" />
        <h3 className="mb-3 text-2xl font-bold">Thank you for your referral.</h3>
        <p className="mb-6 text-muted-foreground">Your referral has been received.</p>
        <Button variant="outline" onClick={() => setSaved(false)}>Submit another referral</Button>
      </div> : <form onSubmit={handleSubmit(submit)} noValidate className="space-y-6">
        <fieldset disabled={isSubmitting} className="grid min-w-0 gap-6 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="referrer_name">Referrer's Name</Label>
            <Input className="mt-2" id="referrer_name" autoComplete="name" maxLength={100} required aria-invalid={!!errors.referrer_name} aria-describedby={errors.referrer_name ? "referrer_name-error" : undefined} {...register("referrer_name")} />
            {fieldError("referrer_name")}
          </div>
          <div>
            <Label htmlFor="referrer_email">Referrer's Email</Label>
            <Input className="mt-2" id="referrer_email" type="email" autoComplete="email" maxLength={255} required aria-invalid={!!errors.referrer_email} aria-describedby={errors.referrer_email ? "referrer_email-error" : undefined} {...register("referrer_email")} />
            {fieldError("referrer_email")}
          </div>
          <div>
            <Label htmlFor="referrer_phone">Referrer's Contact Number</Label>
            <Input className="mt-2" id="referrer_phone" type="tel" autoComplete="tel" maxLength={30} required aria-invalid={!!errors.referrer_phone} aria-describedby={errors.referrer_phone ? "referrer_phone-error" : undefined} {...register("referrer_phone")} />
            {fieldError("referrer_phone")}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="project_service">Nature of Project</Label>
            <Select value={watch("project_service") ?? ""} onValueChange={value => setValue("project_service", value as CustomerReferralInput["project_service"], { shouldValidate: true })} disabled={isSubmitting}>
              <SelectTrigger className="mt-2" id="project_service" aria-required="true" aria-invalid={!!errors.project_service} aria-describedby={errors.project_service ? "project_service-error" : undefined}><SelectValue placeholder="Select a service" /></SelectTrigger>
              <SelectContent>{referralServices.map(service => <SelectItem key={service} value={service}>{service}</SelectItem>)}</SelectContent>
            </Select>
            {fieldError("project_service")}
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="project_details">Project Details</Label>
            <Textarea className="mt-2 min-h-36" id="project_details" maxLength={5000} required aria-invalid={!!errors.project_details} aria-describedby={errors.project_details ? "project_details-error" : undefined} {...register("project_details")} />
            {fieldError("project_details")}
          </div>
          <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" aria-label="Leave empty" {...register("website")} /></div>
        </fieldset>
        {submitError && <p role="alert" className="text-sm text-destructive">{submitError}</p>}
        <Button size="lg" type="submit" disabled={isSubmitting} className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto">
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" /> : <Send className="h-4 w-4" />}
          {isSubmitting ? "Submitting…" : "Submit Referral"}
        </Button>
      </form>}
    </div>
  </section>;
}