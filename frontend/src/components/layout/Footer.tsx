export function Footer() {
  return (
    <footer className="border-t border-border py-6 mt-auto" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-text-tertiary text-xs">
          &copy; {new Date().getFullYear()} SpeedCube Timer. Built for cubers, by cubers.
        </p>
        <div className="flex items-center gap-4">
          <a href="https://www.worldcubeassociation.org" target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-text-secondary text-xs transition-colors">
            WCA
          </a>
          <span className="text-text-tertiary text-xs">v1.0.0</span>
        </div>
      </div>
    </footer>
  );
}
