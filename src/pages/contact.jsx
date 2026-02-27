import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import emailjs from "@emailjs/browser";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeader } from "@/components/ui/section-header";
import { cn } from "@/lib/utils";

import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Linkedin,
} from "lucide-react";

/* ======================
   VALIDATION SCHEMA
====================== */
const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty("Please enter name")
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name must be less than 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Name should contain only letters"),
  email: z
    .string()
    .trim()
    .nonempty("Please enter email")
    .email("Invalid email format"),
  subject: z
    .string()
    .trim()
    .nonempty("Please enter subject")
    .min(5, "Subject too short")
    .max(100, "Subject too long"),
  message: z
    .string()
    .trim()
    .nonempty("Please enter message")
    .min(10, "Message too short")
    .max(1000, "Message too long"),
});

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | success | error
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const result = await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          title: data.subject,
          message: data.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error?.text || error?.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitStatus("idle");
        setErrorMessage("");
      }, 7000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-purple/5 blur-[150px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Get In Touch"
          subtitle="Ready to start your next project? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* FORM */}
          <div className="lg:col-span-2">
            <Card className="glass-neon-border glass shadow-[0_0_50px_rgba(0,0,0,0.3)]">
              <CardHeader>
                <CardTitle className="text-3xl font-bold text-gradient">
                  Send a Message
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground/80">
                        Full Name
                      </label>
                      <Input
                        {...register("name")}
                        disabled={isSubmitting}
                        className={cn(
                          "glass h-14 border-white/10",
                          errors.name && "border-red-500/50",
                        )}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400">
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-foreground/80">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        {...register("email")}
                        disabled={isSubmitting}
                        className={cn(
                          "glass h-14 border-white/10",
                          errors.email && "border-red-500/50",
                        )}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400">
                          {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/80">
                      Subject
                    </label>
                    <Input
                      {...register("subject")}
                      disabled={isSubmitting}
                      className={cn(
                        "glass h-14 border-white/10",
                        errors.subject && "border-red-500/50",
                      )}
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-400">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground/80">
                      Message
                    </label>
                    <Textarea
                      rows={6}
                      {...register("message")}
                      disabled={isSubmitting}
                      className={cn(
                        "glass border-white/10 resize-none",
                        errors.message && "border-red-500/50",
                      )}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    variant="neon"
                    size="lg"
                    className="w-full h-16"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-6 w-6 mr-3 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-6 w-6 mr-3" />
                        Reach Out
                      </>
                    )}
                  </Button>

                  {submitStatus === "success" && (
                    <div className="flex items-center gap-4 glass text-green-400 p-5 rounded-2xl border-green-500/20">
                      <CheckCircle2 className="h-7 w-7" />
                      <span className="font-bold">
                        Message sent! I’ll get back to you shortly.
                      </span>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div className="flex flex-col gap-2 glass text-red-400 p-5 rounded-2xl border-red-500/20">
                      <div className="flex items-center gap-3 font-bold">
                        <AlertCircle className="h-6 w-6" />
                        <span>Failed to send message</span>
                      </div>
                      {errorMessage && (
                        <p className="text-sm opacity-80 pl-9">
                          {errorMessage}
                        </p>
                      )}
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-col gap-6">
            {[
              {
                icon: Mail,
                label: "Email",
                val: "ankity9790@gmail.com",
                href: "mailto:ankity9790@gmail.com",
                color: "neon-purple",
              },
              {
                icon: Phone,
                label: "Phone",
                val: "9755771590",
                href: "tel:9755771590",
                color: "neon-cyan",
              },
            ].map((item, i) => (
              <Card
                key={i}
                className="glass group hover:bg-white/5 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-center gap-6">
                    <div className={`p-4 rounded-2xl bg-${item.color}/10`}>
                      <item.icon className={`h-8 w-8 text-${item.color}`} />
                    </div>

                    {/* FIXED TEXT WRAP */}
                    <div className="max-w-[220px] sm:max-w-none">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        {item.label}
                      </h3>
                      <a
                        href={item.href}
                        className="text-xl font-bold text-foreground hover:text-gradient transition break-all sm:break-words"
                      >
                        {item.val}
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <div className="glass p-8 rounded-3xl text-center border-white/5 opacity-70">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 group"
              >
                <Linkedin className="text-cyan-400 group-hover:scale-110 transition" />
                <p className="text-sm font-medium italic group-hover:text-cyan-400 transition">
                  Looking for a developer? Let’s connect!
                </p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
