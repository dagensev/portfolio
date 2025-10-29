import GradientBackground from '../GradientBackground';

export default function GradientBackgroundExample() {
  return (
    <div className="relative h-96">
      <GradientBackground />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-foreground">Content appears above the gradient</p>
      </div>
    </div>
  );
}
