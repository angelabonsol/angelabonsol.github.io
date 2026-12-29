import type { ComponentType } from "react";
import { AccordionItem } from "@/components/ui/AccordionItem";
import { Section } from "@/components/ui/Section";
import { journeyCategories } from "@/content/journey";
import { getSection } from "@/content/sections";
import type { JourneyCategoryId } from "@/types/content";
import { Floramorie } from "./Floramorie";
import { SoftwareEngineering } from "./SoftwareEngineering";
import { WomenInTech } from "./WomenInTech";

const panels: Record<JourneyCategoryId, ComponentType> = {
  "software-engineering": SoftwareEngineering,
  floramorie: Floramorie,
  "women-in-tech": WomenInTech,
};

export function Journey() {
  return (
    <Section {...getSection("journey")}>
      <div>
        {journeyCategories.map(({ id, title, subtitle }, index) => {
          const Panel = panels[id];
          return (
            <AccordionItem key={id} title={title} subtitle={subtitle} defaultOpen={index === 0}>
              <Panel />
            </AccordionItem>
          );
        })}
      </div>
    </Section>
  );
}
