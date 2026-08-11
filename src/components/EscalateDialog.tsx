import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import { CheckCircle2, Loader2, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

export function EscalateDialog({
  open,
  onOpenChange,
  defaultTopic,
  defaultMessage,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTopic?: string;
  defaultMessage?: string;
}) {
  const createRequest = useMutation(api.support.createRequest);
  const [topic, setTopic] = useState(defaultTopic ?? "");
  const [message, setMessage] = useState(defaultMessage ?? "");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Re-seed from the latest defaults each time the dialog opens
  useEffect(() => {
    if (open) {
      setTopic(defaultTopic ?? "");
      setMessage(defaultMessage ?? "");
      setSubmitting(false);
      setSubmitted(false);
      setError(null);
    }
  }, [open, defaultTopic, defaultMessage]);

  const reset = () => {
    setSubmitting(false);
    setSubmitted(false);
    setError(null);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      reset();
    }
    onOpenChange(next);
  };

  const handleSubmit = async () => {
    if (topic.trim().length < 3) {
      setError("Please add a short topic (e.g. 'Hostel fee refund').");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await createRequest({ topic: topic.trim(), message: message.trim() });
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not submit the request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="clay max-w-md border-charcoal/10 sm:rounded-[1.5rem]">
        {submitted ? (
          <>
            <DialogHeader className="items-center text-center">
              <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-sage-soft text-sage-deep">
                <CheckCircle2 className="size-6" />
              </div>
              <DialogTitle className="text-xl">Request submitted</DialogTitle>
              <DialogDescription className="max-w-xs text-center">
                Someone from Student Services will look into it and reply within
                1–2 business days.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="sm:justify-center">
              <Button
                className="clay-press"
                onClick={() => handleOpenChange(false)}
              >
                Done
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="mb-1 flex size-11 items-center justify-center rounded-2xl border border-charcoal/10 bg-peach-soft text-peach-deep">
                <UserRound className="size-5" />
              </div>
              <DialogTitle className="text-xl">Talk to a human</DialogTitle>
              <DialogDescription>
                If the knowledge base doesn't cover your situation, raise a
                request and a staff member will take it from here.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="esc-topic">What's it about?</Label>
                <Input
                  id="esc-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Scholarship disbursement delay"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="esc-message">Details</Label>
                <Textarea
                  id="esc-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your situation — dates, documents you've tried, anything relevant."
                  rows={4}
                />
              </div>
              {error && (
                <p className="text-sm font-medium text-destructive">{error}</p>
              )}
            </div>
            <DialogFooter className="gap-2 sm:justify-between">
              <Button
                variant="ghost"
                onClick={() => handleOpenChange(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                className="clay-press"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting && <Loader2 className="size-4 animate-spin" />}
                Submit request
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
