import MainTemplate from "@/components/MainTemplate/MainTemplate";
import Container from "@/components/ui/Container";
import ContentSwitcher from "@/components/ui/contentSwitcher";

import {
  AboutSection,
  CoordinationSection,
  HistorySection,
} from "@/components/Sobre/index";

const sections = [
  {
    id: "about",
    label: "Quem Somos Nós?",
    content: <AboutSection />,
  },
  {
    id: "history",
    label: "Nossa História",
    content: <HistorySection />,
  },
  {
    id: "coordination",
    label: "Nossa Coordenação",
    content: <CoordinationSection />,
  },
];

export default function SobrePage() {
  return (
    <MainTemplate>
      <section>
        <img src="/public/assets/sobre/banner.png" alt="" />

        <Container className="flex flex-col gap-24 p-4 overflow-hidden">
          <ContentSwitcher items={sections} defaultActive="about" />
        </Container>
      </section>
    </MainTemplate>
  );
}
