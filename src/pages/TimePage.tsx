import MainTemplate from "@/components/MainTemplate/MainTemplate";
import TimeComponent from "@/components/Time/TimeComponent";
import Container from "@/components/ui/Container";

export default function Time() {
  return (
    <>
      <section>
        <MainTemplate>
          <Container>
            <TimeComponent />
          </Container>
        </MainTemplate>
      </section>
    </>
  );
}
