# Beautyhaus — Beauty Studio Booking

**Nome sugerido para o repositório:** `beautyhaus-studio-booking`

Landing page responsiva para um estúdio de beleza, com catálogo de serviços, preços e um fluxo visual de agendamento em etapas. O projeto foi criado com Next.js e mantém a interface organizada em componentes reutilizáveis.

## Funcionalidades

- Landing page com apresentação do estúdio, serviços, depoimento e contactos.
- Catálogo de serviços com duração e preços em kwanzas (AOA).
- Agendamento em cinco etapas: serviço, data e horário, dados do cliente, revisão e confirmação.
- Experiência em tela cheia no mobile e em modal com barra lateral de etapas no desktop.
- Calendário interativo, horários selecionáveis e transições animadas.
- Comprovativo de agendamento em PDF A6, com código de barras Code 39.
- Imagens dos serviços fornecidas para o projeto guardadas localmente em `public/images`.

## Serviços apresentados

Manicure, pedicure com gel, tatuagem fine line, aplicação de peruca, aplicação de pestanas, tranças africanas, maquiagem, corte signature e tratamento capilar.

## Tecnologias

- Next.js 14 com App Router
- React 18 e TypeScript
- Tailwind CSS
- Framer Motion
- jsPDF
- Lucide React

## Requisitos

- Node.js 18.17 ou superior
- npm

## Instalação e execução

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

Para criar e iniciar uma build de produção:

```bash
npm run build
npm run start
```

## Estrutura

```text
app/
  globals.css
  layout.tsx
  page.tsx                 # importa a landing page
components/
  cores/
    landing/
      index.tsx            # composição da página pública
      About.tsx
      BookingModal.tsx     # fluxo do agendamento em etapas
      BookingShells.tsx    # apresentação mobile e desktop
      Hero.tsx
      ModernCalendar.tsx
      Navbar.tsx
      Services.tsx
      data.ts              # serviços, preços e duração
      receipt.ts           # geração do PDF A6 e do código de barras
public/
  images/                  # imagens locais dos serviços
```

O diretório `app/` é mantido simples: as páginas importam a composição correspondente de `components/cores`. Dados e lógica relacionados ao agendamento e ao comprovativo ficam separados da composição visual.

## Personalização

- Edite nomes, descrições, preços, duração e imagens em `components/cores/landing/data.ts`.
- Atualize nome, telefone, localização, horário e redes sociais em `components/cores/landing/Navbar.tsx` e `components/cores/landing/About.tsx`.
- Substitua as imagens em `public/images` mantendo os caminhos indicados no catálogo.
- Atualize título e descrição para a identidade final em `app/layout.tsx`.

## Estado do agendamento

O fluxo atual é uma demonstração de interface executada no navegador. A confirmação e o código são gerados no cliente; os horários são opções estáticas e os agendamentos não são gravados nem enviados a um serviço. Antes de aceitar reservas reais, integre uma API e um banco de dados, valide disponibilidade no servidor e configure os horários de funcionamento. O comprovativo PDF representa a seleção feita na sessão atual.

## Licença e imagens

Este repositório não inclui atualmente um ficheiro `LICENSE`. Tornar o repositório público não define, por si só, uma licença de reutilização. Escolha e adicione uma licença antes de convidar terceiros a reutilizar o código. Confirme também os direitos de uso das imagens antes de publicar ou redistribuir o projeto.



```
Try demo
Beautyhaus : [https://beautyhaus-woad.vercel.app/]
```