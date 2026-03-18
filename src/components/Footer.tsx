import { Hexagon, Twitter, Linkedin, Github, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 group mb-6 inline-flex">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-primary-400 flex items-center justify-center text-white">
                <Hexagon className="fill-current w-5 h-5" />
              </div>
              <span className="font-heading font-bold text-xl text-white">
                NexFlow
              </span>
            </a>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              Designed to help remote and hybrid teams do their best work.
              Beautifully simple, yet incredibly powerful.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Twitter className="w-5 h-5 fill-current border-none" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5 fill-current border-none" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5 fill-current border-none" />
              </a>
            </div>
          </div>

          <div>
            <h6 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">
              Product
            </h6>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Changelog</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Docs</a></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">
              Company
            </h6>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">
              Legal
            </h6>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Security</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} NexFlow Inc. All rights reserved.</p>
          <p className="mt-4 md:mt-0 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 fill-rose-500 text-rose-500 mx-1" /> by TopTier UI
          </p>
        </div>
      </div>
    </footer>
  );
}
