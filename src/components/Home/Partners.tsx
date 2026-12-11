import Container from "../ui/Container";

const partners = [
  {
    name: "CESS",
    logo: "/assets/members/assets/logoCESS.png",
    url: "https://cess.uff.br/",
    width: "w-30",
  },
  {
    name: "UFF",
    logo: "/assets/members/assets/logoUFF.png",
    url: "https://www.uff.br/",
    width: "w-30",
  },

  {
    name: "CNPQ",
    logo: "/assets/members/assets/cnpq.png",
    url: "https://www.gov.br/cnpq/pt-br",
    width: "w-40",
  },
  {
    name: "FAPERJ",
    logo: "/assets/members/assets/faperj.png",
    url: "https://www.faperj.br/",
    width: "w-40",
  },
  {
    name: "FEQ",
    logo: "/assets/members/assets/logoFEQ.png",
    url: "https://www.uff.br/",
    width: "w-40",
  },
];

export default function Partners() {
  return (
    <section>
      <Container className="flex flex-col gap-8">
        <div className="flex justify-center items-center gap-8">
          {partners.slice(0, 2).map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={partner.logo}
                alt={`Logo ${partner.name}`}
                className={`${partner.width} object-contain`}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-8">
          {partners.slice(2).map((partner) => (
            <a
              key={partner.name}
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={partner.logo}
                alt={`Logo ${partner.name}`}
                className={`${partner.width} object-contain`}
              />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
