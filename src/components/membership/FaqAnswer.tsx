import { FaqEntry } from "@/content/faq";
import { faqTextParts } from "@/content/faqLinks";

export function FaqText({ text }: { text: string }) {
  return <>{faqTextParts(text).map((part, index) => part.href ? (
    <a key={index} href={part.href} className="text-primary underline underline-offset-2 break-words" {...(part.href.startsWith("https://") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{part.text}</a>
  ) : <span key={index}>{part.text}</span>)}</>;
}

export function FaqAnswer({ entry }: { entry: FaqEntry }) {
  return <div className="space-y-3 text-muted-foreground leading-relaxed break-words">
    {entry.paragraphs.map((paragraph, index) => <p key={index}><FaqText text={paragraph} /></p>)}
    {entry.bullets && <ul className="list-disc pl-5 space-y-2">{entry.bullets.map((bullet, index) => <li key={index}><FaqText text={bullet} /></li>)}</ul>}
  </div>;
}