import { useState } from "react";
import {
  Backdrop,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Spinner,
} from "@steward-apps/ui";

/** contained covers the nearest parent with position: relative. */
export function OverACard() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="space-y-4 text-center">
      <Card className="relative w-72 text-left">
        <CardHeader>
          <CardTitle>March statement</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          482 gifts, 3 funds, 1 campus.
        </CardContent>
        <Backdrop open={busy} contained blur>
          <Spinner size="lg" label="Preparing statement" />
          <span aria-hidden="true" className="text-sm">
            Preparing statement…
          </span>
        </Backdrop>
      </Card>
      <Button variant="outline" size="sm" onClick={() => setBusy(!busy)}>
        {busy ? "Finish" : "Start again"}
      </Button>
    </div>
  );
}

/** Covers the screen for two seconds. */
export function FullScreen() {
  const [open, setOpen] = useState(false);
  const start = () => {
    setOpen(true);
    setTimeout(() => setOpen(false), 2000);
  };
  return (
    <>
      <Button variant="outline" onClick={start}>
        Switch campus
      </Button>
      <Backdrop open={open}>
        <Spinner size="xl" label="Switching campus" />
      </Backdrop>
    </>
  );
}
