import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useAuth } from "@/hooks/use-auth";
import { ArrowRight, GraduationCap, Loader2, Mail, UserX } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

interface AuthProps {
  redirectAfterAuth?: string;
}

function resolveRedirectAfterAuth(
  returnTo: string | null,
  fallback = "/app",
) {
  if (returnTo?.startsWith("/") && !returnTo.startsWith("//")) {
    return returnTo;
  }
  return fallback;
}

function Auth({ redirectAfterAuth }: AuthProps = {}) {
  const { isLoading: authLoading, isAuthenticated, signIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = resolveRedirectAfterAuth(
    searchParams.get("returnTo"),
    redirectAfterAuth,
  );
  const [step, setStep] = useState<"signIn" | { email: string }>("signIn");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate(redirect);
    }
  }, [authLoading, isAuthenticated, navigate, redirect]);

  const handleEmailSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      await signIn("email-otp", formData);
      setStep({ email: formData.get("email") as string });
      setIsLoading(false);
    } catch (error) {
      console.error("Email sign-in error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Failed to send verification code. Please try again.",
      );
      setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData(event.currentTarget);
      await signIn("email-otp", formData);
      navigate(redirect);
    } catch (error) {
      console.error("OTP verification error:", error);
      setError("The verification code you entered is incorrect.");
      setIsLoading(false);
      setOtp("");
    }
  };

  const handleGuestLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await signIn("anonymous");
      navigate(redirect);
    } catch (error) {
      console.error("Guest login error:", error);
      setError(
        `Failed to sign in as guest: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="paper-dots flex min-h-screen flex-col items-center justify-center bg-cream px-4 py-10 text-charcoal">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="mb-8 flex items-center gap-2.5"
        aria-label="Back to Campus AI home"
      >
        <span className="flex size-10 items-center justify-center rounded-2xl border border-charcoal/10 bg-terracotta-soft text-terracotta-deep shadow-clay-sm">
          <GraduationCap className="size-5" />
        </span>
        <span className="text-left leading-tight">
          <span className="block font-serif text-lg font-bold tracking-tight">
            Campus AI
          </span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal-soft/70">
            student support
          </span>
        </span>
      </button>

      <div className="clay w-full max-w-md p-6 sm:p-8">
        {step === "signIn" ? (
          <>
            <div className="text-center">
              <h1 className="font-serif text-2xl font-bold tracking-tight">
                Get started
              </h1>
              <p className="mt-1.5 text-sm text-charcoal-soft">
                Enter your email to log in or sign up. No password needed.
              </p>
            </div>
            <form onSubmit={handleEmailSubmit} className="mt-6">
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-charcoal-soft" />
                <Input
                  name="email"
                  placeholder="name@example.com"
                  type="email"
                  className="h-11 rounded-2xl border-charcoal/15 bg-ivory pl-10 shadow-clay-inner focus-visible:border-terracotta focus-visible:ring-terracotta/20"
                  disabled={isLoading}
                  required
                />
              </div>
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="clay-press mt-4 w-full rounded-2xl bg-terracotta text-ivory shadow-clay-btn hover:bg-terracotta-deep"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending code…
                  </>
                ) : (
                  <>
                    Continue with email
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
              {error && (
                <p className="mt-3 text-sm font-medium text-destructive">{error}</p>
              )}
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-charcoal/10" />
              <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-soft/70">
                Or
              </span>
              <span className="h-px flex-1 bg-charcoal/10" />
            </div>

            <Button
              type="button"
              variant="outline"
              size="lg"
              className="clay-press w-full rounded-2xl border-charcoal/15 bg-ivory text-charcoal-soft hover:text-charcoal"
              onClick={handleGuestLogin}
              disabled={isLoading}
            >
              <UserX className="size-4" />
              Continue as Guest
            </Button>
          </>
        ) : (
          <>
            <div className="text-center">
              <h1 className="font-serif text-2xl font-bold tracking-tight">
                Check your email
              </h1>
              <p className="mt-1.5 text-sm text-charcoal-soft">
                We sent a 6-digit code to{" "}
                <span className="font-semibold text-charcoal">{step.email}</span>
              </p>
            </div>
            <form onSubmit={handleOtpSubmit} className="mt-6">
              <input type="hidden" name="email" value={step.email} />
              <input type="hidden" name="code" value={otp} />

              <div className="flex justify-center">
                <InputOTP
                  value={otp}
                  onChange={setOtp}
                  maxLength={6}
                  disabled={isLoading}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && otp.length === 6 && !isLoading) {
                      const form = (e.target as HTMLElement).closest("form");
                      if (form) form.requestSubmit();
                    }
                  }}
                >
                  <InputOTPGroup>
                    {Array.from({ length: 6 }).map((_, index) => (
                      <InputOTPSlot key={index} index={index} />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
              </div>
              {error && (
                <p className="mt-3 text-center text-sm font-medium text-destructive">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={isLoading || otp.length !== 6}
                className="clay-press mt-6 w-full rounded-2xl bg-terracotta text-ivory shadow-clay-btn hover:bg-terracotta-deep"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Verifying…
                  </>
                ) : (
                  <>
                    Verify code
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
              <p className="mt-4 text-center text-sm text-charcoal-soft">
                Didn't receive a code?{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 text-terracotta-deep"
                  onClick={() => setStep("signIn")}
                >
                  Try again
                </Button>
              </p>
            </form>
          </>
        )}
      </div>

      <p className="mt-6 text-xs text-charcoal-soft/70">
        Secured by{" "}
        <a
          href="https://freebuff.com"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-charcoal"
        >
          freebuff.com
        </a>
      </p>
    </div>
  );
}

export default function AuthPage(props: AuthProps) {
  return (
    <Suspense>
      <Auth {...props} />
    </Suspense>
  );
}
