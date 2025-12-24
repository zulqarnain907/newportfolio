import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { bio } from "../data/portfolio";
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare } from "lucide-react";

const ContactPage = () => {
  const contactMethods = [
    {
      icon: Mail,
      label: "Email",
      value: bio.email,
      href: `mailto:${bio.email}`,
      color: "primary",
    },
    {
      icon: Phone,
      label: "Phone",
      value: bio.phone,
      href: `tel:${bio.phone.replace(/\s/g, "")}`,
      color: "accent",
    },
    {
      icon: MapPin,
      label: "Location",
      value: bio.location,
      href: "#",
      color: "primary",
    },
  ];

  const socialLinks = [
    { icon: Github, label: "GitHub", href: bio.github },
    { icon: Linkedin, label: "LinkedIn", href: bio.linkedin },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-primary font-mono text-sm mb-2">// let's connect</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have a project in mind or want to discuss collaboration? I'd love to hear from you.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Contact Methods */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  className="glass-card p-6 rounded-xl hover:border-primary/50 transition-all group text-center"
                >
                  <method.icon
                    className={`w-10 h-10 mx-auto mb-4 group-hover:scale-110 transition-transform ${
                      method.color === "primary" ? "text-primary" : "text-accent"
                    }`}
                  />
                  <p className="text-muted-foreground text-sm mb-1">{method.label}</p>
                  <p className="font-medium">{method.value}</p>
                </a>
              ))}
            </div>

            {/* Message Section */}
            <div className="glass-card p-8 rounded-xl mb-12">
              <div className="text-center mb-8">
                <MessageSquare className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
                <p className="text-muted-foreground">
                  Drop me a line and I'll get back to you as soon as possible.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a href={`mailto:${bio.email}`}>
                  <Button size="lg" className="glow-primary font-mono w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Email
                  </Button>
                </a>
                <a href={`tel:${bio.phone.replace(/\s/g, "")}`}>
                  <Button variant="outline" size="lg" className="font-mono w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Me
                  </Button>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Or connect with me on social media</p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card p-4 rounded-xl hover:border-primary/50 transition-all group"
                  >
                    <link.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                    <span className="sr-only">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;
