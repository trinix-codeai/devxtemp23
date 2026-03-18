import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PricingComponent from "@/components/Pricing";
import CTA from "@/components/CTA";

export default function PricingPage() {
  return (
    <main className="min-h-screen flex flex-col pt-20">
      <Header />
      <div className="flex-grow flex flex-col justify-center bg-slate-50">
        <div className="py-20 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-slate-900 tracking-tight mb-6">Plans that scale with your team</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Whether you&apos;re a startup of one or an enterprise of thousands, we have a plan designed to help you do your best work.</p>
        </div>
        <PricingComponent />
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
