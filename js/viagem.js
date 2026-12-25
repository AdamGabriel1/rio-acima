// O conteúdo da viagem. Os textos vêm do portfólio principal e dos repositórios.
const G = 'https://github.com/AdamGabriel1/', P = 'https://adamgabriel1.github.io/';
const site = r => ['Abrir o site', P + r + '/'], codigo = r => ['Ver o código', G + r];
export const TRECHOS = [
  { id: 'porto', nome: 'Rio acima', paradas: [{ casa: 'letreiro', largura: 900, nome: 'Adam Gabriel Garcia de Souza', texto: 'Desenvolvedor full stack e técnico em Informática pelo IFAM Campus Maués, no Amazonas. Cada casa nesta margem é um projeto. Role para navegar e mova a luz para ver.' }] },
  { id: 'laboratorio', nome: 'O laboratório', paradas: [{ casa: 'laboratorio', largura: 760, nome: 'De 840 para 120 minutos', texto: 'Na minha pesquisa do curso, preparar 10 computadores com NixOS levou 85,7% menos tempo que à mão. Compare: aqui, uma hora passa em um segundo.', links: [['Ler a pesquisa', P + 'projeto-nix-showcase/'], codigo('projeto-nix')] }] },
  { id: 'maues', nome: 'Maués', paradas: [
    { casa: 'escola', nome: 'Maués em dados', texto: 'As escolas do município desde 2007, com dados do Censo Escolar que se atualizam sozinhos.', links: [site('maues-em-dados'), codigo('maues-em-dados')] },
    { casa: 'relogio', nome: 'Maués no tempo', texto: 'A história da cidade em uma linha do tempo, com a fonte de cada informação. Ainda é um rascunho.', links: [site('maues-no-tempo'), codigo('maues-no-tempo')] }] },
  { id: 'vila', nome: 'Para abrir e usar', paradas: [
    { casa: 'oficina', nome: 'Caixa de ferramentas', texto: 'Ferramentas de imagem, PDF, JSON e regex que rodam no navegador, sem enviar nada e até sem internet.', links: [site('caixa-de-ferramentas'), codigo('caixa-de-ferramentas')] },
    { casa: 'planetario', nome: 'Sistema solar', texto: 'Meus repositórios do GitHub viram planetas em 3D.', links: [site('sistema-solar'), codigo('sistema-solar')] },
    { casa: 'arena', nome: 'Central de Xtreinos', texto: 'Resultados e rankings dos treinos da Underground e da Devils. O placar é a zona do battle royale.', links: [site('central-xtreinos'), codigo('central-xtreinos')] },
    { casa: 'biblioteca', nome: 'Biblioteca fullstack', texto: 'Uma biblioteca completa: API, painel e publicação automática.', links: [site('biblioteca-fullstack'), codigo('biblioteca-fullstack')] }] },
  { id: 'linguagens', nome: 'Linguagens e máquinas', paradas: [
    { casa: 'farol', nome: 'Lumina', texto: 'Uma linguagem de programação de sistemas, com tipos estáticos, inferência e código gerado por LLVM.', links: [codigo('Lumina')] },
    { casa: 'obsidiana', nome: 'Ecossistema OFS', texto: 'Bibliotecas, extensão para VS Code, verificador e outras ferramentas para a linguagem Obsidian Fault Script.', links: [['Abrir a central', P + 'ofs-central/'], codigo('ofs-libs')] },
    { casa: 'escavacao', nome: 'Ofsplay', texto: 'Dez aulas para aprender OFS cavando, camada por camada, sem instalar nada.', links: [site('ofsplay'), codigo('ofsplay')] },
    { casa: 'caixinha', nome: 'CPU de caixinha', texto: 'Um processador RISC-V, escrito em Go, tocado como caixinha de música.', links: [site('rv32emu'), codigo('rv32emu')] },
    { casa: 'forja', nome: 'Forge', texto: 'Linter e formatador para Python, escrito em Rust, com 16 regras e adoção aos poucos em projetos antigos.', links: [codigo('Forge')] },
    { casa: 'concha', nome: 'rsh', texto: 'Um shell para Linux em Rust, com leitura e execução próprias, feito para estudar.', links: [codigo('rsh')] }] },
  { id: 'motores', nome: 'Casa de motores', paradas: [
    { casa: 'gavetas', nome: 'minidb', texto: 'Um banco de dados embarcado em Go, com B+Tree, recuperação de falhas e um pedaço do SQL.', links: [codigo('minidb')] },
    { casa: 'comporta', nome: 'edgegate', texto: 'Um proxy reverso em Go, com login único, balanceamento e limite de acessos.', links: [codigo('edgegate')] },
    { casa: 'mostradores', nome: 'Monitor do sistema', texto: 'Processos, memória, GPU e temperatura em um aplicativo para Linux, em Rust com GTK4.', links: [codigo('rust-system-monitor')] },
    { casa: 'flutuante', nome: 'Os programas menores', texto: 'Vinte e seis deles, reunidos em quatro repositórios: terminal em Rust, linha de comando e serviços em Go, e aplicativos em Python.', links: [['Rust', G + 'rust-terminal-tools'], ['Go, terminal', G + 'go-devtools'], ['Go, serviços', G + 'go-web-services'], ['Python', G + 'python-apps']] }] },
  { id: 'regua', nome: 'O caminho até aqui', paradas: [
    { casa: 'regua1', largura: 380, nome: 'Dezembro de 2023', texto: 'Uma maratona de cursos na DIO: 190 certificados com data do mesmo mês, de cibersegurança a TypeScript.' },
    { casa: 'regua2', largura: 380, nome: 'Setembro a dezembro de 2024', texto: 'Aluno monitor bolsista no IFAM, com 165 horas no curso técnico em Informática.' },
    { casa: 'regua3', largura: 380, nome: 'Abril de 2025', texto: 'Curso de introdução ao RISC-V, da Linux Foundation. A CPU de caixinha veio depois.' },
    { casa: 'regua4', largura: 380, nome: '2025, formatura', texto: 'Conclusão do técnico integrado no IFAM Campus Maués, com a pesquisa sobre NixOS.' },
    { casa: 'regua5', largura: 380, nome: 'Fevereiro de 2026', texto: 'APIs com Node.js, fundamentos de segurança e agentes de inteligência artificial.', links: [['Ver a trajetória completa', P + 'portfolio/trajetoria.html']] }] },
  { id: 'manha', nome: 'Amanheceu', paradas: [
    { casa: 'banca', nome: 'Blog', texto: 'Textos em português sobre NixOS, infraestrutura como código e escola.', links: [['Ler o blog', P + 'blog/']] },
    { casa: 'trapiche', largura: 760, nome: 'Pode encostar', texto: 'A viagem acaba aqui, e a conversa pode começar.', links: [['Falar comigo', P + 'portfolio/#contato'], ['LinkedIn', 'https://www.linkedin.com/in/adam-gabriel-b9479b2a6/'], ['GitHub', 'https://github.com/AdamGabriel1'], ['Portfólio clássico', P + 'portfolio/']] }] },
];
/** Põe cada parada no rio. x é o centro da casa. */
export function medir(trechos = TRECHOS) {
  let x = 0; const paradas = [];
  for (const [t, tr] of trechos.entries()) { if (t) x += 160; for (const p of tr.paradas) { const l = p.largura ?? 580; paradas.push({ ...p, x: x + l / 2, largura: l, trecho: t, n: paradas.length }); x += l; } }
  return { paradas, fim: x, manha: paradas.find(p => trechos[p.trecho].id === 'regua').x };
}
export const perto = (paradas, x) => paradas.reduce((m, p) => Math.abs(p.x - x) < Math.abs(m.x - x) ? p : m);
