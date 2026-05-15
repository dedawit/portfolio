import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Phone, FileText, Send } from "lucide-react";

const ContactPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);

  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(() => {
      setNotification(null);
      setSuccess(null);
    }, 4000);
    return () => clearTimeout(t);
  }, [notification]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotification(null);

    const form = e.target as HTMLFormElement;
    const data = new FormData(form);
    data.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY as string);
    data.append("subject", `Portfolio contact from ${data.get("name")}`);
    data.append("from_name", "Dawit Portfolio");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (result.success) {
        setSuccess(true);
        setNotification("Message sent! I'll get back to you soon.");
        form.reset();
      } else {
        setSuccess(false);
        setNotification(result.message ?? "Failed to send. Please try again.");
      }
    } catch {
      setSuccess(false);
      setNotification("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const contacts = [
    {
      icon: <Phone size={16} />,
      label: "Phone",
      value: "+251 970 713 033",
      href: "tel:+251970713033",
    },
    {
      icon: <Mail size={16} />,
      label: "Email",
      value: "realdavis7779@gmail.com",
      href: "mailto:realdavis7779@gmail.com",
    },
    {
      icon: <Github size={16} />,
      label: "GitHub",
      value: "github.com/dedawit",
      href: "https://github.com/dedawit",
    },
    {
      icon: <Linkedin size={16} />,
      label: "LinkedIn",
      value: "linkedin.com/in/dawit-girma-7b8867228",
      href: "https://linkedin.com/in/dawit-girma-7b8867228/",
    },
    {
      icon: <FileText size={16} />,
      label: "Dev.to",
      value: "dev.to/dedawit",
      href: "https://dev.to/dedawit",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Get In Touch
          </h1>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl">
            Have a project in mind or want to talk backend? I'm open to
            freelance projects, collaborations, volunteering, and counseling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl">
          {/* Contact info */}
          <div>
            <h2 className="text-sm font-semibold text-accent-500 uppercase tracking-wider mb-5">
              Contact Information
            </h2>
            <div className="space-y-4">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300 hover:text-accent-500 transition-colors group"
                >
                  <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30 text-accent-500 shrink-0 group-hover:bg-accent-500 group-hover:text-white transition-colors">
                    {c.icon}
                  </span>
                  <div>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {c.label}
                    </p>
                    <p className="font-medium">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-sm font-semibold text-accent-500 uppercase tracking-wider mb-5">
              Send a Message
            </h2>

            {notification && (
              <div
                className={`mb-4 p-3 text-sm rounded-lg ${success ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400" : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"}`}
              >
                {notification}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-white dark:bg-charcoal-800 border border-gray-300 dark:border-charcoal-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2.5 text-sm bg-white dark:bg-charcoal-800 border border-gray-300 dark:border-charcoal-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-2.5 text-sm bg-white dark:bg-charcoal-800 border border-gray-300 dark:border-charcoal-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 resize-none"
                  placeholder="Tell me about your project…"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 disabled:opacity-60 text-white px-6 py-3 rounded-lg font-medium text-sm transition-colors"
              >
                <Send size={15} /> {loading ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
