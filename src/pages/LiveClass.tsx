import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const recordedVideos = [
  { id: 1, title: "Sunrise Hatha Flow", duration: "45 min", trainer: "Aria Sharma", thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400" },
  { id: 2, title: "Deep Vinyasa Strength", duration: "60 min", trainer: "Vikram Mehta", thumbnail: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400" },
  { id: 3, title: "Evening Sound Bath", duration: "30 min", trainer: "Sanya Iyer", thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400" },
  { id: 4, title: "Gentle Morning Stretch", duration: "40 min", trainer: "Aria Sharma", thumbnail: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&q=80&w=400" },
];

const LiveClass = () => {
  const [isPro, setIsPro] = useState(false);

  return (
    <>
      <Helmet>
        <title>Live Class | Shanthipath – 24/7 Yoga Studio</title>
      </Helmet>
      <Layout>
        <div className="bg-cream min-h-screen">
          {/* Live Section */}
          <section className="section-padding bg-warm-white">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                    Live 24/7
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
                    Join Our <span className="text-primary">Ever-Flowing</span> Studio
                  </h1>
                  <p className="text-lg text-muted-foreground mb-8 max-w-lg">
                    Experience peace anytime, anywhere. Our Zoom collective is always on, 
                    connecting seekers from around the globe in a continuous circle of wellness.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Button size="xl" className="bg-primary hover:bg-sage-dark text-white px-8">
                      Join Free Live Class
                    </Button>
                    <Link to="/pricing" className="contents">
                      <Button variant="outline" size="xl">
                        View Pro Benefits
                      </Button>
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {["No registration required for free sessions", "Access from any device", "World-class instructors worldwide"].map((text) => (
                      <div key={text} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 size={18} className="text-primary" />
                        {text}
                      </div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative aspect-video rounded-2xl overflow-hidden shadow-elevated border-8 border-white"
                >
                  <img
                    src="https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&q=80&w=1200"
                    alt="Yoga class in progress"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-charcoal/30 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <Play className="text-white fill-current translate-x-1" size={32} />
                    </div>
                  </div>
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="text-sm font-medium opacity-80">Currently Streaming</p>
                    <p className="text-xl font-serif">Morning Sun Salutations</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Recorded Sessions Section */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                  <h2 className="text-3xl md:text-4xl mb-4">Recorded Sessions</h2>
                  <p className="text-muted-foreground">Access our library of past sessions (Pro Users Only)</p>
                </div>
                <div className="flex items-center gap-4 bg-white p-1 rounded-lg border border-border">
                   <button 
                    onClick={() => setIsPro(false)}
                    className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all", !isPro ? "bg-primary text-white shadow-sm" : "text-muted-foreground")}
                   >
                     Guest
                   </button>
                   <button 
                    onClick={() => setIsPro(true)}
                    className={cn("px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2", isPro ? "bg-primary text-white shadow-sm" : "text-muted-foreground")}
                   >
                     <Lock size={14} /> Pro Mode
                   </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recordedVideos.map((video) => (
                  <div key={video.id} className="group relative">
                    <div className="aspect-video rounded-xl overflow-hidden mb-4 shadow-soft">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title} 
                        className={cn("w-full h-full object-cover transition-all duration-300", !isPro && "grayscale blur-[2px]")}
                      />
                      {!isPro && (
                        <div className="absolute inset-0 bg-charcoal/40 flex items-center justify-center">
                          <div className="bg-white/90 p-3 rounded-full shadow-lg">
                            <Lock className="text-charcoal" size={20} />
                          </div>
                        </div>
                      )}
                    </div>
                    <h4 className="font-medium mb-1">{video.title}</h4>
                    <p className="text-xs text-muted-foreground flex justify-between">
                      <span>{video.trainer}</span>
                      <span>{video.duration}</span>
                    </p>
                    {!isPro && (
                      <div className="mt-4">
                        <Button variant="outline" size="sm" className="w-full text-xs">Unlock with Pro</Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!isPro && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mt-16 p-8 md:p-12 rounded-3xl bg-primary text-center text-white relative overflow-hidden"
                >
                   <div className="relative z-10 max-w-2xl mx-auto">
                    <h3 className="text-3xl mb-4 text-white">Unlock Full Studio Access</h3>
                    <p className="mb-8 opacity-90">
                      Become a Pro Member to access all recorded sessions, exclusive workshops, and downloadable wellness guides.
                    </p>
                    <Link to="/pricing">
                      <Button size="xl" className="bg-white text-primary hover:bg-cream">
                        Upgrade to Pro
                      </Button>
                    </Link>
                  </div>
                  <div className="absolute top-0 right-0 p-8- translate-x-1/2 -translate-y-1/2 opacity-10">
                    <div className="w-64 h-64 border-[40px] border-white rounded-full" />
                  </div>
                </motion.div>
              )}
            </div>
          </section>
        </div>
      </Layout>
    </>
  );
};

import { Link } from "react-router-dom";

export default LiveClass;
