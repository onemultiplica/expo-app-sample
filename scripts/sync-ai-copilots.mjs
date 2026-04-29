import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const args = new Set(process.argv.slice(2));
const checkOnly = args.has("--check");
const bootstrapFromCursor = args.has("--bootstrap-from-cursor");

const copilotRoot = path.join(root, ".copilot");
const cursorRoot = path.join(root, ".cursor");
const windsurfRoot = path.join(root, ".windsurf");
const claudeRoot = path.join(root, ".claude");

const copilotDirs = ["rules", "skills", "commands", "subagents", "templates"];
let diffCount = 0;

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath) && !checkOnly) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function listFilesRecursively(dirPath, extensions = null) {
  if (!fs.existsSync(dirPath)) return [];
  const out = [];
  const stack = [dirPath];
  while (stack.length > 0) {
    const current = stack.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (!extensions || extensions.includes(path.extname(entry.name))) {
        out.push(full);
      }
    }
  }
  return out.sort();
}

function relativeTo(base, filePath) {
  return path.relative(base, filePath).split(path.sep).join("/");
}

function readSafe(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
}

function copyFileNormalized(sourcePath, targetPath) {
  const sourceContent = readSafe(sourcePath);
  if (sourceContent === null) return;
  const targetContent = readSafe(targetPath);

  if (targetContent === sourceContent) return;
  diffCount += 1;
  if (!checkOnly) {
    ensureDir(path.dirname(targetPath));
    fs.writeFileSync(targetPath, sourceContent, "utf8");
  }
}

function syncFlatMarkdown(sourceDir, targets) {
  const files = listFilesRecursively(sourceDir, [".md", ".mdc"]).filter(
    (file) => path.dirname(file) === sourceDir
  );
  for (const sourceFile of files) {
    const fileName = path.basename(sourceFile);
    for (const target of targets) {
      const targetDir = typeof target === "string" ? target : target.dir;
      const rename = typeof target === "string" ? (name) => name : target.rename;
      const targetPath = path.join(targetDir, rename(fileName));
      copyFileNormalized(sourceFile, targetPath);
    }
  }
}

function syncSkillDirs(sourceDir, targetDirs) {
  if (!fs.existsSync(sourceDir)) return;
  const entries = fs.readdirSync(sourceDir, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const skillName = entry.name;
    const sourceSkillDir = path.join(sourceDir, skillName);
    const sourceFiles = listFilesRecursively(sourceSkillDir);
    for (const sourceFile of sourceFiles) {
      const rel = relativeTo(sourceSkillDir, sourceFile);
      for (const targetBaseDir of targetDirs) {
        copyFileNormalized(sourceFile, path.join(targetBaseDir, skillName, rel));
      }
    }
  }
}

function bootstrapCopilotFromCursor() {
  const cursorCommands = path.join(cursorRoot, "commands");
  const cursorSkills = path.join(cursorRoot, "skills");
  const cursorRules = path.join(cursorRoot, "rules");
  const cursorSubagents = path.join(cursorRoot, "subagents");

  syncFlatMarkdown(cursorCommands, [path.join(copilotRoot, "commands")]);
  syncFlatMarkdown(cursorRules, [path.join(copilotRoot, "rules")]);
  syncFlatMarkdown(cursorSubagents, [path.join(copilotRoot, "subagents")]);
  syncSkillDirs(cursorSkills, [path.join(copilotRoot, "skills")]);
}

function syncFromCopilot() {
  const commandsSource = path.join(copilotRoot, "commands");
  const rulesSource = path.join(copilotRoot, "rules");
  const subagentsSource = path.join(copilotRoot, "subagents");
  const skillsSource = path.join(copilotRoot, "skills");

  syncFlatMarkdown(commandsSource, [
    path.join(cursorRoot, "commands"),
    path.join(windsurfRoot, "workflows"),
    {
      dir: path.join(claudeRoot, "commands", "opsx"),
      rename: (name) => {
        // Claude usa commands/opsx/{propose,archive,...}.md en lugar de opsx-*.md
        if (name.startsWith("opsx-")) return `${name.slice("opsx-".length)}`;
        return name;
      },
    },
  ]);

  syncFlatMarkdown(rulesSource, [
    path.join(cursorRoot, "rules"),
    path.join(windsurfRoot, "rules"),
    path.join(claudeRoot, "rules"),
  ]);

  syncFlatMarkdown(subagentsSource, [
    path.join(cursorRoot, "subagents"),
    path.join(windsurfRoot, "subagents"),
    path.join(claudeRoot, "subagents"),
  ]);

  syncSkillDirs(skillsSource, [
    path.join(cursorRoot, "skills"),
    path.join(windsurfRoot, "skills"),
    path.join(claudeRoot, "skills"),
  ]);
}

for (const dir of copilotDirs) {
  ensureDir(path.join(copilotRoot, dir));
}

if (bootstrapFromCursor) {
  bootstrapCopilotFromCursor();
}

syncFromCopilot();

if (checkOnly && diffCount > 0) {
  console.error(`sync-ai-copilots: drift detectado (${diffCount} cambios).`);
  process.exit(1);
}

if (checkOnly) {
  console.log("sync-ai-copilots: check OK, sin drift.");
} else {
  console.log(`sync-ai-copilots: completado (${diffCount} cambios aplicados).`);
}
