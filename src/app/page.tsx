import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import RegistrationForm from "@/components/RegistrationForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-navy-900">
      <Hero />
      <Problem />
      <Features />
      <Testimonials />
      <RegistrationForm />
      <Footer />
    </main>
  );
}
