"use client";

import { ModeToggle } from "@/components/ui/mode-toggle";
import { UserButton } from "@clerk/nextjs";
import * as React from "react";

export default function Home() {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div>
      Home
      <ModeToggle />
      {mounted && <UserButton />}
    </div>
  );
}
