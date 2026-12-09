import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { subscribeNewsletter } from "@/lib/inquiry.functions";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const subscribe = useServerFn(subscribeNewsletter);
  const mutation = useMutation({ mutationFn: subscribe });
  const done = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    mutation.mutate({ data: { email } });
  }

  if (done) {
    return (
      <p role="status" className="text-sm text-gold">
        Thank you — you’re on the list.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2">
      <div className="flex gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address for newsletter
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          maxLength={255}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-sm border border-primary-foreground/25 bg-transparent px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus-visible:border-gold focus-visible:outline-hidden"
        />
        <button
          type="submit"
          disabled={mutation.isPending}
          className="shrink-0 rounded-sm bg-gold px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {mutation.isPending ? "Joining…" : "Subscribe"}
        </button>
      </div>
      {failed ? (
        <p role="alert" className="text-sm text-primary-foreground/80">
          We couldn’t add you just now. Please try again.
        </p>
      ) : null}
    </form>
  );
}
