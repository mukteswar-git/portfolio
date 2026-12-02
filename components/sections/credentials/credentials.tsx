import Link from "next/link";
import { ArrowUpRight, GraduationCap, Award } from "lucide-react";

import { Reveal } from "@/components/animations";
import { Section } from "@/components/common/section";

import { CREDENTIALS } from "./credentials.data";

export function Credentials() {
  const { education, certifications } = CREDENTIALS;

  return (
    <Section id="credentials" className="flex items-center">
      <div className="w-full space-y-12">
        <Reveal>
          <header className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              {CREDENTIALS.badge}
            </p>

            <h2 className="font-heading max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
              {CREDENTIALS.title}
            </h2>
          </header>
        </Reveal>

        <div className="max-w-5xl space-y-8">
          <Reveal>
            <article className="rounded-xl border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg sm:p-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    <GraduationCap className="size-4" />
                    <span>{education.duration}</span>
                  </div>

                  <span className="rounded-full border px-3 py-1 text-xs font-medium">
                    {education.score}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-semibold sm:text-xl">
                    {education.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {education.institution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border px-3 py-1 text-xs sm:text-sm"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <Reveal key={cert.title} delay={index * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-xl border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-primary">
                      <span className="flex items-center gap-1.5">
                        <Award className="size-3.5" />
                        {cert.issuer}
                      </span>
                      <span className="text-muted-foreground">{cert.date}</span>
                    </div>

                    <h3 className="text-base font-semibold sm:text-lg">
                      {cert.title}
                    </h3>

                    <p className="text-sm leading-6 text-muted-foreground">
                      {cert.description}
                    </p>
                  </div>

                  {"verifyUrl" in cert && cert.verifyUrl && (
                    <div className="pt-4">
                      <Link
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
                      >
                        Verify Credential
                        <ArrowUpRight className="size-4" />
                      </Link>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
