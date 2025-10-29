import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-muted-foreground/20">404</h1>
        <h2 className="mt-4 text-3xl font-semibold" data-testid="text-not-found-title">
          Página não encontrada
        </h2>
        <p className="mt-2 text-muted-foreground">
          A página que você está procurando não existe.
        </p>
        <Button asChild className="mt-6" data-testid="button-home">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Voltar ao Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
