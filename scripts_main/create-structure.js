const fs = require("fs");
const path = require("path");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.clear();

console.log(`
📁 Structure Creator

Cole abaixo sua estrutura de diretórios e arquivos.

Exemplo:

my_skills/
├── README.md
├── docs/
│   ├── vision.md
│   └── architecture.md
`);

const lines = [];

rl.on("line", (line) => {
  if (line.trim() === "") {
    console.log("\n🚀 Iniciando processamento...\n");
    rl.close();
    return;
  }

  lines.push(line);

  process.stdout.write(
    `\r📥 Linhas capturadas: ${lines.length}`
  );
});

rl.on("close", () => {
  processTree(lines);
});

function processTree(lines) {
  const startTime = Date.now();

  const createdFiles = [];
  const createdDirectories = [];
  const skipped = [];
  const errors = [];

  const validLines = lines.filter(
    (line) => line.trim() !== ""
  );

  if (!validLines.length) {
    console.log("\n⚠️ Nenhuma estrutura informada.");
    return;
  }

  const spinnerFrames = [
    "⠋",
    "⠙",
    "⠹",
    "⠸",
    "⠼",
    "⠴",
    "⠦",
    "⠧",
    "⠇",
    "⠏",
  ];

  let spinnerIndex = 0;
  let currentItem = 0;

  const spinner = setInterval(() => {
    process.stdout.write(
      `\r${spinnerFrames[spinnerIndex++ % spinnerFrames.length]} Processando ${currentItem}/${validLines.length}`
    );
  }, 80);

  const stack = [];

  let rootFolder = null;

  const firstLine = validLines[0]
    .replace(/[│├└─]/g, "")
    .trim();

  if (
    firstLine.endsWith("/") &&
    validLines.length > 1
  ) {
    rootFolder = firstLine.slice(0, -1);
  }

  for (let i = 0; i < validLines.length; i++) {
    currentItem++;

    const rawLine = validLines[i];

    try {
      let cleanLine = rawLine
        .replace(/[│├└─]/g, "")
        .trim();

      if (!cleanLine) continue;

      // Ignora a pasta raiz
      if (
        i === 0 &&
        rootFolder &&
        cleanLine === `${rootFolder}/`
      ) {
        continue;
      }

      const depth =
        (rawLine.match(/│   /g) || []).length +
        (rawLine.match(/    /g) || []).length;

      while (stack.length > depth) {
        stack.pop();
      }

      const isDirectory = cleanLine.endsWith("/");

      if (isDirectory) {
        cleanLine = cleanLine.slice(0, -1);
      }

      const targetPath = path.join(
        process.cwd(),
        ...stack,
        cleanLine
      );

      if (isDirectory) {
        if (fs.existsSync(targetPath)) {
          skipped.push({
            path: path.relative(process.cwd(), targetPath),
            reason: "Diretório já existe",
          });
        } else {
          fs.mkdirSync(targetPath, {
            recursive: true,
          });

          createdDirectories.push(
            path.relative(process.cwd(), targetPath)
          );
        }

        stack.push(cleanLine);
      } else {
        if (fs.existsSync(targetPath)) {
          skipped.push({
            path: path.relative(process.cwd(), targetPath),
            reason: "Arquivo já existe",
          });
        } else {
          fs.mkdirSync(
            path.dirname(targetPath),
            { recursive: true }
          );

          fs.writeFileSync(targetPath, "");

          createdFiles.push(
            path.relative(process.cwd(), targetPath)
          );
        }
      }
    } catch (error) {
      errors.push({
        path: rawLine,
        reason: error.message,
      });
    }
  }

  clearInterval(spinner);

  process.stdout.write(
    "\r✅ Estrutura processada com sucesso!                              \n"
  );

  const executionTime = (
    (Date.now() - startTime) /
    1000
  ).toFixed(2);

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("📊 RESUMO");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  console.log(
    `📁 Diretórios criados: ${createdDirectories.length}`
  );

  console.log(
    `📄 Arquivos criados:   ${createdFiles.length}`
  );

  console.log(
    `⏭️ Ignorados:          ${skipped.length}`
  );

  console.log(
    `❌ Erros:              ${errors.length}`
  );

  console.log(
    `⏱️ Tempo total:        ${executionTime}s`
  );

  if (createdDirectories.length) {
    console.log("\n📁 DIRETÓRIOS CRIADOS");
    console.log("──────────────────────");

    createdDirectories.forEach((item) => {
      console.log(`✅ ${item}`);
    });
  }

  if (createdFiles.length) {
    console.log("\n📄 ARQUIVOS CRIADOS");
    console.log("──────────────────────");

    createdFiles.forEach((item) => {
      console.log(`✅ ${item}`);
    });
  }

  if (skipped.length) {
    console.log("\n⏭️ ITENS IGNORADOS");
    console.log("──────────────────────");

    skipped.forEach((item) => {
      console.log(`• ${item.path}`);
      console.log(`  ↳ ${item.reason}`);
    });
  }

  if (errors.length) {
    console.log("\n❌ ERROS");
    console.log("──────────────────────");

    errors.forEach((item) => {
      console.log(`• ${item.path}`);
      console.log(`  ↳ ${item.reason}`);
    });
  }

  console.log("\n🎉 Processo finalizado.");

  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("💡 DICA");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  console.log(
    "Na próxima execução, após colar a estrutura, pressione ENTER duas vezes para iniciar a criação."
  );

  console.log(
    "• O primeiro ENTER finaliza a última linha da estrutura."
  );

  console.log(
    "• O segundo ENTER envia uma linha vazia e inicia o processamento."
  );
}