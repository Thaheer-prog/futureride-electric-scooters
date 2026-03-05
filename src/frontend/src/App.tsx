import { CheckCircle, Leaf, Menu, Sofa, ThumbsUp, X, Zap } from "lucide-react";
import { useState } from "react";
import { useActor } from "./hooks/useActor";

export default function App() {
  const { actor } = useActor();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    address: "",
  });
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name || !formData.address) return;
    setFormStatus("loading");
    try {
      if (actor) {
        await actor.submitContactForm(
          formData.name,
          formData.email,
          formData.address,
        );
      }
      setFormStatus("success");
      setFormData({ email: "", name: "", address: "" });
    } catch {
      setFormStatus("error");
    }
  };

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-teal-500" />,
      title: "Fully Customizable",
      desc: "A good design is not only aesthetically pleasing but also functional. It must be able to solve problems.",
    },
    {
      icon: <Leaf className="w-8 h-8 text-teal-500" />,
      title: "Fully Sustainable",
      desc: "A good design is not only aesthetically pleasing but also functional. It must be able to solve problems.",
    },
    {
      icon: <Sofa className="w-8 h-8 text-teal-500" />,
      title: "Fully Comfortable",
      desc: "A good design is not only aesthetically pleasing but also functional. It must be able to solve problems.",
    },
    {
      icon: <ThumbsUp className="w-8 h-8 text-teal-500" />,
      title: "Fully Appreciable",
      desc: "A good design is not only aesthetically pleasing but also functional. It must be able to solve problems.",
    },
  ];

  const pricingPlans = [
    {
      id: "standard",
      name: "Model Pricings",
      price: "$70",
      ocid: "pricing.item.1",
      btnOcid: "pricing.select_button.1",
      features: [
        "Electric Motor 500W",
        "Range 60km",
        "Max Speed 45km/h",
        "Smart Display",
        "USB Charging",
      ],
      featured: false,
    },
    {
      id: "basic",
      name: "Model Pricings",
      price: "$40",
      ocid: "pricing.item.2",
      btnOcid: "pricing.select_button.2",
      features: [
        "Electric Motor 250W",
        "Range 40km",
        "Max Speed 35km/h",
        "Basic Display",
        "LED Lights",
      ],
      featured: true,
    },
    {
      id: "premium",
      name: "Model Pricings",
      price: "$120",
      ocid: "pricing.item.3",
      btnOcid: "pricing.select_button.3",
      features: [
        "Electric Motor 1000W",
        "Range 100km",
        "Max Speed 70km/h",
        "Smart GPS",
        "Premium Sound",
      ],
      featured: false,
    },
  ];

  return (
    <div
      className="min-h-screen font-sans"
      style={{
        background:
          "linear-gradient(160deg, #c5eef2 0%, #daf5f7 40%, #e8fafb 100%)",
      }}
    >
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-white/20 backdrop-blur-md border-b border-white/30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            FutureRide
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {["HOME", "PRODUCTS", "GALLERY", "CONTACT"].map((item) => (
            <button
              key={item}
              type="button"
              data-ocid={`nav.${item.toLowerCase()}_link`}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-xs font-semibold text-gray-700 hover:text-teal-600 tracking-widest transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <button
          type="button"
          data-ocid="nav.login_button"
          className="hidden md:block bg-gray-900 text-white text-xs font-semibold px-5 py-2 rounded-full hover:bg-gray-700 transition-colors tracking-wider"
        >
          LOGIN
        </button>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-white/90 backdrop-blur-md shadow-lg py-4 px-8 flex flex-col gap-4 md:hidden">
          {["HOME", "PRODUCTS", "GALLERY", "CONTACT"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-sm font-semibold text-gray-700 hover:text-teal-600 tracking-widest text-left"
            >
              {item}
            </button>
          ))}
          <button
            type="button"
            className="bg-gray-900 text-white text-xs font-semibold px-5 py-2 rounded-full w-fit"
          >
            LOGIN
          </button>
        </div>
      )}

      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen flex items-center px-8 md:px-20 pt-20 relative overflow-hidden"
      >
        {/* Decorative spheres */}
        <div
          className="absolute top-20 right-10 w-24 h-24 rounded-full opacity-60"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffffff, #a8d8e8)",
          }}
        />
        <div
          className="absolute top-40 right-60 w-12 h-12 rounded-full opacity-50"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffffff, #7ec8d8)",
          }}
        />
        <div
          className="absolute bottom-20 left-10 w-16 h-16 rounded-full opacity-40"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffffff, #a8d8e8)",
          }}
        />
        <div
          className="absolute top-32 left-1/3 w-8 h-8 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle at 35% 35%, #ffffff, #b8e8f0)",
          }}
        />

        <div className="flex flex-col md:flex-row items-center w-full max-w-7xl mx-auto gap-8">
          {/* Left content */}
          <div className="flex-1 z-10">
            <p className="text-sm font-medium text-gray-600 tracking-widest uppercase mb-1">
              Let's Ride The
            </p>
            <h1 className="text-7xl md:text-9xl font-black text-gray-900 leading-none tracking-tighter mb-4">
              FUTURE
            </h1>
            <p className="text-sm text-gray-600 max-w-xs mb-8 leading-relaxed">
              Experience the next generation of urban mobility. Sleek, smart,
              and sustainable electric scooters built for the modern rider.
            </p>
            <button
              type="button"
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("products")}
              className="bg-gray-900 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-gray-700 transition-colors tracking-wider"
            >
              RIDE NOW
            </button>
          </div>

          {/* Right - Scooter image */}
          <div className="flex-1 flex justify-center relative">
            <img
              src="/assets/generated/electric-scooter-hero-polished-transparent.dim_600x500.png"
              alt="Electric Scooter"
              className="w-full max-w-lg object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-12 bg-white/30 backdrop-blur-sm rounded-2xl px-8 py-4 border border-white/40">
          {[
            { label: "Speed", value: "70km/h" },
            { label: "Range", value: "100km" },
            { label: "Charge", value: "2hrs" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-sm font-bold text-gray-900">
                {stat.value}
              </div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* BOOK TEST DRIVE SECTION */}
      <section
        id="gallery"
        className="py-20 px-8 text-center"
        style={{
          background: "linear-gradient(180deg, #e8fafb 0%, #f5fdfe 100%)",
        }}
      >
        <p className="text-xs font-semibold tracking-widest text-teal-600 uppercase mb-2">
          Book Test Drive
        </p>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-12">
          ACROSS WORLD
        </h2>
        <div className="max-w-4xl mx-auto">
          <img
            src="/assets/generated/world-map-dots-transparent.dim_800x400.png"
            alt="World Map"
            className="w-full object-contain opacity-80"
          />
        </div>
      </section>

      {/* FEATURE BOXES SECTION */}
      <section
        id="products"
        className="py-20 px-8"
        style={{ background: "#f5fdfe" }}
      >
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-3">
            Feature Boxes
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            A good design is not only aesthetically pleasing but also
            functional. It must be able to solve the problem.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex gap-4 items-start"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section
        className="py-20 px-8"
        style={{
          background: "linear-gradient(180deg, #f5fdfe 0%, #e4f8fb 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-3">
            Our Best Prices
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            A good design is not only aesthetically pleasing but also
            functional. It must be able to solve the problem.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              data-ocid={plan.ocid}
              className={`rounded-2xl p-6 flex flex-col gap-4 ${
                plan.featured
                  ? "bg-gray-900 text-white shadow-2xl scale-105"
                  : "bg-white text-gray-900 shadow-sm border border-gray-100"
              }`}
            >
              <div>
                <p
                  className={`text-xs font-semibold tracking-widest uppercase mb-1 ${plan.featured ? "text-teal-400" : "text-teal-500"}`}
                >
                  {plan.name}
                </p>
                <div
                  className={`text-4xl font-black ${plan.featured ? "text-white" : "text-gray-900"}`}
                >
                  {plan.price}
                </div>
                <p className="text-xs text-gray-400">per month</p>
              </div>
              <ul className="flex flex-col gap-2 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle
                      className={`w-4 h-4 flex-shrink-0 ${plan.featured ? "text-teal-400" : "text-teal-500"}`}
                    />
                    <span
                      className={
                        plan.featured ? "text-gray-300" : "text-gray-600"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                data-ocid={plan.btnOcid}
                className={`w-full py-2.5 rounded-full text-sm font-semibold tracking-wider transition-colors ${
                  plan.featured
                    ? "bg-teal-500 text-white hover:bg-teal-400"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}
              >
                SELECT
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="py-20 px-8"
        style={{
          background: "linear-gradient(180deg, #e4f8fb 0%, #d0f2f6 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          {/* Form */}
          <div className="flex-1">
            <h2 className="text-3xl font-black text-gray-900 mb-8">
              To contact
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                data-ocid="contact.input"
                type="email"
                placeholder="Your Mail"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full bg-white/70 border border-white/50 rounded-xl px-5 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 backdrop-blur-sm"
              />
              <input
                data-ocid="contact.name_input"
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-white/70 border border-white/50 rounded-xl px-5 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 backdrop-blur-sm"
              />
              <input
                data-ocid="contact.address_input"
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full bg-white/70 border border-white/50 rounded-xl px-5 py-3.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400 backdrop-blur-sm"
              />

              {formStatus === "loading" && (
                <p
                  data-ocid="contact.loading_state"
                  className="text-sm text-teal-600"
                >
                  Sending your message...
                </p>
              )}
              {formStatus === "success" && (
                <p
                  data-ocid="contact.success_state"
                  className="text-sm text-green-600 font-medium"
                >
                  Message sent successfully! We'll be in touch.
                </p>
              )}
              {formStatus === "error" && (
                <p
                  data-ocid="contact.error_state"
                  className="text-sm text-red-500"
                >
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                data-ocid="contact.submit_button"
                type="submit"
                disabled={formStatus === "loading"}
                className="bg-gray-900 text-white text-sm font-semibold px-8 py-3 rounded-full hover:bg-gray-700 transition-colors w-fit tracking-wider disabled:opacity-50"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>

          {/* Scooter image */}
          <div className="flex-1 flex justify-center">
            <img
              src="/assets/generated/electric-scooter-hero-polished-transparent.dim_600x500.png"
              alt="Electric Scooter"
              className="w-full max-w-sm object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-8 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">
                FutureRide
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              A good design is not only aesthetically pleasing but also
              functional. It takes functionality to solve the problem.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {["Home", "Products", "Gallery", "Contact"].map((link) => (
                <li key={link}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.toLowerCase())}
                    className="text-sm text-gray-300 hover:text-teal-400 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-4">
              Contact
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-300">
              <li>info@futureride.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Electric Ave</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} FutureRide. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
