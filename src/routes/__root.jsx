import { Link, Outlet, createRootRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";

export const Route = createRootRoute({
  component: () => (
    <>
      <Navbar />
      <Outlet />
    </>
  ),
  notFoundComponent: () => (
    <main className="mx-auto grid w-[min(100%-2.5rem,880px)] justify-items-center gap-4 py-32 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">That page doesn’t exist.</p>
      <Link to="/" className="underline underline-offset-4">
        Back to Proxima
      </Link>
    </main>
  ),
});
