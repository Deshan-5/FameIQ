import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tighter">
              FAMEIQ
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Premium AI-first marketing agency scaling modern brands through technology and creativity.
            </p>
          </div>
          <div className="flex flex-wrap gap-12">
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider">Company</h4>
              <Link href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link href="/process" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Process</Link>
              <Link href="/portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Portfolio</Link>
              <Link href="/why-us" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Why Us</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-sm font-semibold uppercase tracking-wider">Connect</h4>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FAMEIQ. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
