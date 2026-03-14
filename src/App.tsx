/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  Cpu, 
  Globe2, 
  Layers, 
  Rocket, 
  ShieldCheck, 
  Users2, 
  Zap,
  Mail,
  ChevronRight,
  Clock,
  Briefcase,
  TrendingUp
} from 'lucide-react';
import { motion } from 'motion/react';

const TECHNOLOGIES = [
  { name: 'SAP', icon: <Layers className="w-6 h-6" /> },
  { name: 'Salesforce', icon: <ShieldCheck className="w-6 h-6" /> },
  { name: 'ServiceNow', icon: <Zap className="w-6 h-6" /> },
  { name: 'ERPNext', icon: <Cpu className="w-6 h-6" /> },
  { name: 'Shopify', icon: <Briefcase className="w-6 h-6" /> },
  { name: 'WooCommerce', icon: <Briefcase className="w-6 h-6" /> },
  { name: 'Full Stack Development', icon: <Code2 className="w-6 h-6" /> },
  { name: 'DevOps', icon: <Rocket className="w-6 h-6" /> },
  { name: 'Cloud Engineers', icon: <Globe2 className="w-6 h-6" /> },
];

const INDUSTRIES = [
  'SaaS', 'FinTech', 'Ecommerce', 'Healthcare', 'Insurance', 'Manufacturing'
];

const STEPS = [
  { title: 'Share your requirement', desc: 'Tell us about the skills and experience you need.' },
  { title: 'Get matched with vetted developers', desc: 'We handpick the best talent from our pre-vetted pool.' },
  { title: 'Start a 1-week trial', desc: 'Test the developer in your real workflow, risk-free.' },
  { title: 'Scale the team', desc: 'Seamlessly integrate and grow your offshore unit.' },
];

const WHY_US = [
  { title: 'Affordable offshore talent', icon: <TrendingUp className="text-emerald-500" /> },
  { title: '1 week trial', icon: <Clock className="text-emerald-500" /> },
  { title: 'Work in US, UK, Australia time zones', icon: <Globe2 className="text-emerald-500" /> },
  { title: 'Bench resources available', icon: <Users2 className="text-emerald-500" /> },
  { title: 'Scale teams quickly', icon: <Zap className="text-emerald-500" /> },
];

export default function App() {
  const handleHiringRequest = (tech: string) => {
    const email = 'kollinear.consultants@zohomail.in';
    const subject = `Hiring Request – ${tech}`;
    const body = `Hi Team,

We are looking for resources with the following details:

Technology: ${tech}
Experience Required: 
Budget Range: 
Location: 
Contract Duration: 

Please share available profiles so we can connect.

Thanks`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Users2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Kollinear</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">How It Works</a>
              <a href="#technologies" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Technologies</a>
              <a href="#why-choose-us" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Why Us</a>
              <button 
                onClick={() => handleHiringRequest('General')}
                className="bg-indigo-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
              >
                Hire Developers
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 rounded-full">
                Global Tech Staffing
              </span>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]">
                Build Your Global Tech Team from India — <span className="text-indigo-600">Faster & Affordable</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                Hire pre-vetted developers, consultants, and architects with a 1-week risk-free trial. Scale your startup with elite talent from India.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={() => handleHiringRequest('General')}
                  className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2 group"
                >
                  Hire Developers
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border-2 border-slate-200 rounded-2xl font-bold text-lg hover:border-indigo-600 hover:text-indigo-600 transition-all">
                  Start 1 Week Trial
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-600">Our streamlined process to get you the best talent in record time.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {STEPS.map((step, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="text-6xl font-black text-indigo-600">{idx + 1}</span>
                </div>
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 font-bold text-xl mb-6">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section id="technologies" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Technologies We Provide</h2>
            <p className="text-slate-600">Specialized expertise across the most in-demand tech stacks.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECHNOLOGIES.map((tech, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="group p-6 bg-white border border-slate-200 rounded-2xl hover:border-indigo-600 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => handleHiringRequest(tech.name)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    {tech.icon}
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{tech.name}</h3>
                <p className="text-sm text-slate-500 mb-4">Hire top-tier {tech.name} experts for your next project.</p>
                <button className="text-sm font-semibold text-indigo-600 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Hire {tech.name} <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500 rounded-full blur-[120px]"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">Why Startups Choose <span className="text-indigo-400">Kollinear</span></h2>
              <div className="space-y-6">
                {WHY_US.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="mt-1 p-1 bg-white/10 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 lg:p-12 rounded-[2rem]">
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="text-4xl font-bold text-indigo-400">98%</div>
                  <div className="text-slate-400 text-sm">Client satisfaction rate across US & UK startups.</div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-4xl font-bold text-indigo-400">48h</div>
                  <div className="text-slate-400 text-sm">Average time to match with a pre-vetted developer.</div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-4xl font-bold text-indigo-400">40%</div>
                  <div className="text-slate-400 text-sm">Average cost savings compared to local hiring.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Industries We Serve</h2>
            <p className="text-slate-600">Deep domain expertise across various business sectors.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {INDUSTRIES.map((industry, idx) => (
              <span 
                key={idx}
                className="px-8 py-4 bg-slate-50 text-slate-700 font-semibold rounded-2xl border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 hover:bg-white transition-all cursor-default"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8">Start Your Offshore Team in 7 Days</h2>
          <p className="text-indigo-100 text-xl mb-10 max-w-2xl mx-auto">
            Ready to scale? Get matched with elite developers from India today. No upfront costs, 1-week risk-free trial.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => handleHiringRequest('General')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition-all shadow-xl"
            >
              Hire Developers Now
            </button>
            <button className="w-full sm:w-auto px-10 py-5 bg-indigo-700 text-white rounded-2xl font-bold text-xl hover:bg-indigo-800 transition-all border border-indigo-500">
              Schedule a Call
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Users2 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">Kollinear</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition-colors">
              <Mail className="w-5 h-5" />
              <a href="mailto:kollinear.consultants@zohomail.in" className="font-medium">
                kollinear.consultants@zohomail.in
              </a>
            </div>
            <p className="text-slate-400 text-sm">
              © {new Date().getFullYear()} Kollinear Consultants. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
