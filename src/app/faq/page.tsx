import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FAQComponent from "@/components/FAQ";
import CTA from "@/components/CTA";

export default function FAQPage() {
  return (
    <main className="min-h-screen flex flex-col pt-20">
      <Header />
      <div className="flex-grow bg-white">
        <div className="py-20 text-center px-4 bg-slate-50 border-b border-slate-100">
            <h1 className="text-5xl md:text-6xl font-heading font-extrabold text-slate-900 tracking-tight mb-6">How can we help?</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">Find answers to common questions about NexFlow&apos;s features, pricing, and capabilities.</p>
        </div>
        <div className="py-12">
            <FAQComponent />
        </div>
      </div>
      <CTA />
      <Footer />
    </main>
  );
}
