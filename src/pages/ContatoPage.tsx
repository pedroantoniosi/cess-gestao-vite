import MainTemplate from "@/components/MainTemplate/MainTemplate";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Header from "@/components/ui/Header";

export default function Contato() {
  return (
    <MainTemplate>
        
      <section id="contato" 
      className="flex w-full flex-col items-center bg-white pb-16"
      >
        <Header
          categoria="Fale conosco"
          titulo="Entre em contato"
          subtitulo="Canal destinado a consultas institucionais, ao estabelecimento de
              parcerias estratégicas e ao esclarecimento de assuntos
              relacionados às nossas áreas de pesquisa, desenvolvimento e
              inovação"
        />

        <form className="flex w-full max-w-2xl flex-col gap-5">
          <Input id="nome" name="nome" label="Nome" />

          <Input id="email" name="email" label="E-mail" />

          <Input id="assunto" name="assunto" label="Assunto" />

          <div>
            <label
              htmlFor="mensagem"
              className="text-sm font-medium text-gray-700"
            >
              Mensagem
            </label>

            <textarea
              id="mensagem"
              name="mensagem"
              rows={5}
              placeholder="Escreva sua mensagem aqui..."
              className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-3 
              text-sm text-black outline-none transition-all duration-200 placeholder:text-gray-400 
              focus:border-green-700 focus:ring-2 focus:ring-green-700/20"
            />
          </div>

          <div className="flex justify-center">
            <Button type="submit" variant="primary">
              Enviar mensagem
            </Button>
          </div>
        </form>
      </section>
    </MainTemplate>
  );
}
