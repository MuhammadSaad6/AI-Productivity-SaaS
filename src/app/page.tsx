import Link from 'next/link';
import { ArrowRight, Sparkles, FileText, Zap, Code2, Image, Check } from 'lucide-react';
import PublicNavbar from '@/components/layout/PublicNavbar';
import ToolCard from '@/components/dashboard/ToolCard';

const features = [
  {
    icon: Sparkles,
    title: 'AI Chat',
    description: 'Instant conversations with intelligent responses'
  },
  {
    icon: FileText,
    title: 'Smart Summarizer',
    description: 'Compress content into clear, concise summaries'
  },
  {
    icon: Zap,
    title: 'Grammar Fixer',
    description: 'Polish your writing with AI-powered suggestions'
  },
  {
    icon: Code2,
    title: 'Code Explainer',
    description: 'Understand code snippets instantly'
  },
  {
    icon: Image,
    title: 'Image Generator',
    description: 'Create stunning visuals from text prompts'
  }
];

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for trying out AI tools',
    features: [
      'AI Chat (limited)',
      'Text Summarizer',
      'Grammar Fixer',
      'Local history storage',
      'Dark/light mode'
    ],
    cta: 'Get Started',
    href: '/signup',
    highlighted: false
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For serious productivity lovers',
    features: [
      'Unlimited AI Chat',
      'Advanced Summarizer',
      'Grammar Fixer Pro',
      'Code Explainer',
      'Image Generator',
      'Priority support',
      'Cloud sync (coming soon)'
    ],
    cta: 'Start Free Trial',
    href: '/signup?plan=pro',
    highlighted: true
  },
  {
    name: 'Agency',
    price: '$99',
    period: '/month',
    description: 'For teams and enterprises',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Advanced analytics',
      'Custom integrations',
      'API access',
      '24/7 dedicated support',
      'SLA guarantee'
    ],
    cta: 'Contact Sales',
    href: '/contact',
    highlighted: false
  }
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Content Creator',
    avatar: 'SC',
    quote: 'This tool turned my 2-hour writing session into 20 minutes. The AI suggestions are spot-on.'
  },
  {
    name: 'Marcus Dev',
    role: 'Software Engineer',
    avatar: 'MD',
    quote: 'Finally, a dashboard that makes sense. The code explainer saved me hours debugging.'
  },
  {
    name: 'Priya Sharma',
    role: 'Marketing Manager',
    avatar: 'PS',
    quote: 'Generate descriptions, summaries, and content in seconds. It\'s like having a personal AI assistant.'
  }
];

export default function LandingPage() {
  return (
    <main className="relative overflow-hidden">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-brand-500/20 via-transparent to-transparent blur-3xl" />
        
        <div className="relative space-y-12">
          <div className="mx-auto max-w-4xl space-y-8 text-center">
            <div className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-4 py-2 dark:border-brand-900 dark:bg-brand-950">
              <Sparkles className="h-4 w-4 text-brand-600 dark:text-brand-300" />
              <span className="ml-2 text-sm font-semibold text-brand-600 dark:text-brand-300">Powered by cutting-edge AI</span>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              Turn ideas into <span className="bg-gradient-to-r from-brand-600 to-purple-600 bg-clip-text text-transparent">viral content</span> in seconds
            </h1>

            <p className="mx-auto max-w-2xl text-xl leading-8 text-slate-600 dark:text-slate-300">
              Generate YouTube descriptions, blog posts, proposals, and viral titles using AI. One elegant dashboard for all your productivity needs.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white transition hover:bg-brand-700 hover:shadow-lg">
                Launch Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="#features" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-4 text-base font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
                Explore Features
              </Link>
            </div>

            <p className="text-sm text-slate-500 dark:text-slate-400">No credit card required • Free forever plan included</p>
          </div>

          {/* Hero Image */}
          <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-950 sm:p-6">
            <div className="aspect-video rounded-lg bg-gradient-to-br from-brand-100 to-purple-100 dark:from-brand-950 dark:to-purple-950" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="mb-20 space-y-4 text-center">
          <h2 className="text-4xl font-bold text-slate-950 dark:text-white sm:text-5xl">
            Powerful AI tools at your fingertips
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-slate-600 dark:text-slate-300">
            Five premium tools designed to supercharge your productivity
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-brand-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-950 dark:hover:border-brand-700">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/30 dark:text-brand-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">{feature.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="mb-20 space-y-4 text-center">
          <h2 className="text-4xl font-bold text-slate-950 dark:text-white sm:text-5xl">
            Simple, transparent pricing
          </h2>
          <p className="mx-auto max-w-2xl text-xl text-slate-600 dark:text-slate-300">
            Choose the plan that fits your needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl transition ${
                plan.highlighted
                  ? 'border-2 border-brand-500 bg-white shadow-2xl dark:border-brand-500 dark:bg-slate-950'
                  : 'border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              <div className="space-y-6 p-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-950 dark:text-white">{plan.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{plan.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-slate-950 dark:text-white">{plan.price}</span>
                    {plan.period && <span className="text-slate-600 dark:text-slate-400">{plan.period}</span>}
                  </div>
                </div>

                <Link
                  href="/dashboard"
                  className={`block rounded-full py-3 text-center font-semibold transition ${
                    plan.highlighted
                      ? 'bg-brand-600 text-white hover:bg-brand-700'
                      : 'border border-slate-300 text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:text-white dark:hover:bg-slate-900'
                  }`}
                >
                  Launch Dashboard
                </Link>

                <div className="space-y-3 border-t border-slate-200 pt-6 dark:border-slate-800">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 flex-shrink-0 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="mb-20 space-y-4 text-center">
          <h2 className="text-4xl font-bold text-slate-950 dark:text-white sm:text-5xl">
            Loved by creators and developers
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 font-semibold text-white">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{testimonial.role}</p>
                </div>
              </div>
              <p className="mt-4 text-slate-700 dark:text-slate-300">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-4xl px-6 py-24 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50 to-purple-50 p-12 text-center dark:border-slate-800 dark:from-brand-950/50 dark:to-purple-950/50">
          <h2 className="text-4xl font-bold text-slate-950 dark:text-white">Ready to boost your productivity?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
            Experience all the AI tools in one elegant dashboard. Start optimizing your workflow today.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/dashboard" className="inline-flex items-center justify-center rounded-full bg-brand-600 px-8 py-4 font-semibold text-white transition hover:bg-brand-700">
              Launch Dashboard Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h3 className="font-semibold text-slate-950 dark:text-white">AI Productivity</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Turn ideas into action with AI-powered tools.</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">Product</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="#features" className="hover:text-slate-900 dark:hover:text-white">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-slate-900 dark:hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Updates</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">Resources</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Documentation</Link></li>
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Help Center</Link></li>
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-950 dark:text-white">Legal</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Privacy</Link></li>
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Terms</Link></li>
                <li><Link href="#" className="hover:text-slate-900 dark:hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <p>© 2026 AI Productivity SaaS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
