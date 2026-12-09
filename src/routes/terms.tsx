import { createFileRoute, Link } from "@tanstack/react-router";

import { btn } from "@/components/site/buttons";
import { Container, PageHero } from "@/components/site/sections";
import { seo } from "@/lib/seo";
import { site } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: seo("Terms of Service | AMSAL Marketing", "Terms of Service for the AMSAL Marketing website."),
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        text="This page will hold AMSAL Marketing’s Terms of Service."
      />
      <Container className="max-w-3xl py-20">
        <p className="text-lg leading-relaxed text-muted-foreground">
          The full text is being finalized and will be published here. In the meantime, send any
          questions to{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-primary underline">
            {site.email}
          </a>
          .
        </p>
        <Link to="/contact" className={`${btn.navy} mt-10`}>
          Contact AMSAL Marketing
        </Link>
      </Container>
    </>
  );
}
