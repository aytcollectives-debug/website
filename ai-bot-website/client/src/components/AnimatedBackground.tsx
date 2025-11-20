export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Large animated gradient orbs */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-transparent rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/25 via-blue-500/20 to-transparent rounded-full blur-3xl animate-float-delayed" />
      <div className="absolute bottom-1/4 left-1/3 w-[550px] h-[550px] bg-gradient-to-br from-purple-500/20 via-blue-600/25 to-transparent rounded-full blur-3xl animate-float-slow" />
      
      {/* Additional smaller orbs for depth */}
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-br from-cyan-500/15 to-transparent rounded-full blur-2xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/3 w-[350px] h-[350px] bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-2xl animate-float-reverse" />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-[10%] w-32 h-32 border border-primary/20 rounded-lg rotate-12 animate-float-geometric" />
      <div className="absolute top-40 right-[15%] w-24 h-24 border border-blue-400/20 rounded-full animate-float-geometric-delayed" />
      <div className="absolute bottom-32 left-[20%] w-28 h-28 border border-purple-400/20 rounded-lg rotate-45 animate-float-geometric-slow" />
      <div className="absolute bottom-48 right-[25%] w-20 h-20 border border-indigo-400/20 rounded-full animate-float-geometric" />
      
      {/* Particle dots */}
      <div className="absolute top-[15%] left-[30%] w-2 h-2 bg-primary/40 rounded-full animate-particle-1" />
      <div className="absolute top-[25%] right-[35%] w-2 h-2 bg-blue-400/40 rounded-full animate-particle-2" />
      <div className="absolute top-[45%] left-[15%] w-2 h-2 bg-purple-400/40 rounded-full animate-particle-3" />
      <div className="absolute top-[60%] right-[20%] w-2 h-2 bg-indigo-400/40 rounded-full animate-particle-4" />
      <div className="absolute bottom-[20%] left-[40%] w-2 h-2 bg-cyan-400/40 rounded-full animate-particle-1" />
      <div className="absolute bottom-[35%] right-[45%] w-2 h-2 bg-blue-500/40 rounded-full animate-particle-2" />
      
      {/* Gradient overlay with animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background animate-gradient-shift" />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px] animate-grid-flow" />
      
      {/* Radial gradient spotlight effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-radial-gradient from-primary/5 via-transparent to-transparent animate-pulse-slow" />
    </div>
  );
}
