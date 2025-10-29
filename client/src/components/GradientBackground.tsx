export default function GradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-0 -right-4 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }} />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary/5 rounded-full mix-blend-multiply blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
    </div>
  );
}
