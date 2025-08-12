export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-2 border-gray-600"></div>
        <div className="w-12 h-12 rounded-full border-2 border-electric-cyan border-t-transparent absolute top-0 left-0 animate-spin"></div>
        <div className="w-8 h-8 rounded-full border-2 border-neon-green border-t-transparent absolute top-2 left-2 animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.5s" }}></div>
      </div>
    </div>
  );
}