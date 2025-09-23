"use client";

const racas = [
  {
    nome: "Siamês",
    descricao: "A aparência de um gato Siamês é o que mais chama atenção: olhos bem azuis e pelos claros com extremidades mais escuras (rosto, orelhas, patas e rabo). Com postura elegante, esta raça era comum em companhias para reis na Tailândia. Já o temperamento da raça de gato Siamês pode ser imprevisível. Na maioria das vezes, são tranquilos, amáveis e fiéis, mas algumas vezes, de repente, o comportamento muda, e eles podem ficar mais quietos e apáticos. ",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/Gato-siames-INOVA-2048x1365.jpg"
  },
  {
    nome: "Persa e Himalaia",
    descricao: "O gato Persa é, para muitos, sinônimo de gato de luxo, com seu porte tranquilo e pelagem longa. Por isso, é considerado o “rei das exposições”, por ser uma raça de gato peludo e majestosa com focinho plano. Possui temperamento tranquilo e é amável, ótimo para pessoas que possuem outros pets, crianças ou que são tutores pela primeira vez de um felino. Já o Himalaia é uma variação do Persa, com a mesma pelagem longa, porém com coloração diferente, semelhante à do Siamês.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/Gato-persa-INOVA-2048x1362.jpg"
  },
  {
    nome: "Maine Coon",
    descricao: "Também conhecido como o Gato Gigante, os gatos da raça Maine Coon são enormes, chegando a pesar até 13kg e ter um porte semelhante ao de um poodle médio. A coloração da pelagem é bem variada, e os pelos são longos, principalmente na região do rabo. São brincalhões, ativos, companheiros e amigáveis. Por ser bem diferente e única, esta raça de gato gigante necessita de cuidados e atenção especiais. Por isso, existe a ração específica para a raça de gato Maine Coon.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/Maine-Coon-INOVA-2048x1365.jpg"
  },
  {
    nome: "Sphynx",
    descricao: "Exótica e diferente, a raça Sphynx é a mais rara dos felinos. Também conhecido como Pelado Canadense, o gato desta raça possui o visual totalmente sem pelos! Os gatos Sphynx são extremamente dóceis e apegados aos donos, adoram carinho, companhia e brinquedos, seja para se entreter sozinho ou de preferência com seu dono. Além da ausência de pelos, os grandes olhos e orelhas são características marcantes. Eles também não possuem bigodes, o que os tornam um pouco desajeitados.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/sphynx-INOVA-2048x1463.jpg"
  },
  {
    nome: "Angorá",
    descricao: "Fofo, elegante e independente, o gato Angorá pertence a uma raça de gatos domésticos que veio da Turquia. De pelos longos que necessitam de escovação frequente e olhos claros e marcantes, o gato Angorá adora brincar e é ótimo para fazer companhia a crianças. Sua pelagem pode ter diversas cores, do branco ao preto, passando pelo vermelho e por misturas. E é nesta raça que mais surgem gatos com heterocromia, ou seja, que possuem um olho de cada cor, sendo normalmente um amarelo esverdeado e outro azul. Outros gatos da raça podem ter também os dois olhos da mesma cor, como amarelos e azuis. Além disso, alguns gatos dessa raça podem sofrer de Ataxia hereditária, que é uma doença rara que afeta a coordenação motora deixando o felino sem equilíbrio.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/portrait-two-white-american-longhair-cats-black-white-background.jpg"
  },
  {
    nome: "Ragdoll",
    descricao: "Seu nome, que significa “boneca de trapos”, indica uma característica: relaxar completamente quando o pegamos no colo. É tão dócil que permite ser colocado de um lado para o outro, algo com que nem todos os gatos concordam. É uma raça de gato grande, que pode chegar a pesar até 9 kg. Os olhos são sempre azuis e formam um rosto característico e harmonioso com as bochechas e o focinho. Por se tratar de uma raça extremamente mansa e caseira, o Ragdoll tem uma predisposição a desenvolver obesidade, já que alguns não são tão fãs de praticar exercícios físicos. A obesidade é um quadro clínico bastante perigoso, pois pode desencadear outras doenças como diabetes mellitus, artrite, lipidose hepática, doença do trato urinário inferior, constipação, dermatites, problemas cardiovasculares e respiratórios.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/white-ragdoll-puppy-sofa.jpg"
  },
  {
    nome: "Ashera",
    descricao: "De raça rara e também a mais cara do mundo, os gatos Ashera também são gatos gigantes, pois são geneticamente criados e modificados. Esta raça foi criada pela mistura de gato doméstico com selvagens híbridos, como o africano serval e o gato leopardo asiático. Aparentemente, se parecem bastante com um leopardo. Eles podem atingir até 14 kg e 1 m de comprimento. Por serem gatos considerados gigantes, necessitam de rações específicas para seu porte e que oferecem todos os nutrientes para uma vida saudável. Os amantes de gatos sabem da predisposição da espécie em sofrer com problemas no trato urinário. Infelizmente, algumas raças têm ainda mais chances de serem acometidas por esse problema, como é o caso do Ashera.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/thailand-cute-cat-resting-habits-of-cute-pets-cat-breeds-thailand-2048x1365.jpg"
  },
  {
    nome: "American Shorthair",
    descricao: "Chamada também de Pelo Curto Americano, é uma verdadeira raça de trabalho, pois é conhecida pela sua longevidade, saúde, docilidade com crianças e cães, além da sua beleza e temperamento quieto. Sua característica única é o pelo curto, que deve ser penteado com escovas específicas para seu tipo, garantindo o brilho natural da pelagem. Gatos desta raça são simpáticos, com grandes olhos, sempre alertas e pelagem em cores variadas.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/Shorthair-cat-INOVA-2048x1365.jpg"
  },
  {
    nome: "Exótico",
    descricao: "Com a intenção de ter um gato com temperamento do Persa mas com pelo mais curto e de fácil manutenção com escovas adequadas, como o American Shorthair, realizaram o cruzamento entre estas duas raças, resultando no gato Exótico. Extremamente dócil, brincalhão, calmo e leal, este gato é ótimo para ser companhia de crianças. Os pelos não são os mais curtos, mas são mais fáceis de cuidar do que o do Persa. Possuem cabeça achatada e olhos afastados. São compactos e de ossadura forte.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/exotic-shorthair-on-wooden-floor-2048x1367.jpg"
  },
  {
    nome: "SRD (Sem Raça Definida)",
    descricao: "Os gatos Sem Raça Definida são bem antigos, pois há milhares de anos já cruzavam raças diferentes entre si. Por serem misturas, os gatos SRD podem ter diversas cores e tipos de pelagem, além de tamanhos, formatos e aparências. Não há um temperamento pré-definido, pois estes gatos possuem características de várias raças, mas sabe-se que são gatos saudáveis, carinhosos e amigáveis. Os gatos SRD podem desenvolver problemas renais, causando falta de apetite, vômito, apatia, falta ou excesso de urina, por isso é muito importante que sejam estimulados a beber bastante água.",
    imagem: "https://inovaveterinaria.com.br/wp-content/uploads/2016/01/an-unknown-girl-is-holding-a-mongrel-cat-in-her-arms-2048x1367.jpg"
  }
];

export default function Home() {
  return (
    <section style={{ padding: "0 1rem" }}>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 auto", maxWidth: 800 }}>
        {racas.map((raca, idx) => (
          <li
            key={idx}
            style={{
              background: "var(--card-bg)",
              boxShadow: "var(--card-shadow)",
              borderRadius: 16,
              marginBottom: "2rem",
              padding: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "2rem",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={raca.imagem}
              alt={raca.nome}
              style={{
                width: 180,
                height: 180,
                objectFit: "cover",
                borderRadius: 12,
                border: "3px solid var(--accent)",
                background: "var(--accent)",
                boxShadow: "0 2px 8px 0 rgba(154, 140, 152, 0.08)",
              }}
            />
            <div>
              <h2 style={{ fontSize: "1.5rem", color: "var(--secondary)", marginBottom: "0.5rem" }}>
                {raca.nome}
              </h2>
              <p style={{ color: "var(--foreground)", fontSize: "1.1rem", lineHeight: 1.6, margin: 0 }}>
                {raca.descricao}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}