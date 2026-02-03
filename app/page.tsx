import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FaServer, FaCogs, FaSitemap, FaBolt, FaCheckCircle } from "react-icons/fa";

export default function LandingPage() {
  return (
    <div className="flex flex-col gap-16">
      
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight text-slate-900 dark:text-white">
            Understand Cloud Services
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Learn the differences between IaaS, PaaS, SaaS and FaaS through
            simple explanations and practical examples.
          </p>
          <div className="flex gap-3 flex-col sm:flex-row w-full sm:w-auto">
            <Button className="h-12 px-6 text-base font-bold shadow-lg shadow-blue-500/20">
              Start Learning Free
            </Button>
            <Button variant="outline" className="h-12 px-6 text-base font-bold">
              Explore Models
            </Button>
          </div>
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <FaCheckCircle className="text-primary" />
            <span className="text-sm">No credit card required</span>
          </div>
        </div>
        <div className="w-full flex justify-center lg:justify-end">
          <figure className="relative w-full max-w-xl aspect-video overflow-hidden rounded-2xl">
            <Image
              src="/cloud_image.png"
              alt="Cloud learning illustration"
              fill
              className="object-cover drop-shadow-xl"
              priority
            />
          </figure>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Explore
          </p>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">
            Cloud Service Models
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="group hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader className="flex-row items-center gap-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FaServer className="text-xl" />
              </div>
              <div>
                <CardTitle className="text-lg">IaaS</CardTitle>
                <CardDescription className="uppercase tracking-wider text-xs">Infrastructure</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-slate-600 dark:text-slate-400">
              Provision virtualized computing resources like servers, storage, and networking on demand.
            </CardContent>
          </Card>

          <Card className="group hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader className="flex-row items-center gap-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FaCogs className="text-xl" />
              </div>
              <div>
                <CardTitle className="text-lg">PaaS</CardTitle>
                <CardDescription className="uppercase tracking-wider text-xs">Platform</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-slate-600 dark:text-slate-400">
              Build, run, and manage applications without dealing with underlying infrastructure.
            </CardContent>
          </Card>

          <Card className="group hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader className="flex-row items-center gap-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FaSitemap className="text-xl" />
              </div>
              <div>
                <CardTitle className="text-lg">SaaS</CardTitle>
                <CardDescription className="uppercase tracking-wider text-xs">Software</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-slate-600 dark:text-slate-400">
              Access software over the internet with no installation or maintenance required.
            </CardContent>
          </Card>

          <Card className="group hover:border-primary/50 transition-all hover:shadow-lg">
            <CardHeader className="flex-row items-center gap-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <FaBolt className="text-xl" />
              </div>
              <div>
                <CardTitle className="text-lg">FaaS</CardTitle>
                <CardDescription className="uppercase tracking-wider text-xs">Function</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-slate-600 dark:text-slate-400">
              Run functions in response to events without provisioning servers. Pay only for execution time.
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="rounded-xl border bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 p-8 md:p-10 flex flex-col items-center text-center gap-6">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">
            Ready to dive deeper?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Join thousands mastering cloud architecture with our interactive learning paths.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button className="min-w-[160px] h-12 px-6 text-base font-bold shadow-lg shadow-blue-500/20">
            Start Learning Free
          </Button>
          <Button variant="outline" className="min-w-[160px] h-12 px-6 text-base font-bold">
            Contact Sales
          </Button>
        </div>
      </section>
    </div>
  )
}
