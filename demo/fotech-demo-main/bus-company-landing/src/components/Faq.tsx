import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { company } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq" className="section-y border-t">
      <div className="wrap max-w-3xl">
        <h2>Câu hỏi thường gặp</h2>
        <Accordion className="mt-4">
          {company.faq.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="py-4 text-base">{question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
