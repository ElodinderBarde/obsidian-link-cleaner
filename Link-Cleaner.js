// cleanVault.js — Obsidian-kompatible Version

// 🔧 Konfiguration
const UNWANTED_TAGS = ["theorie", "aufgaben", "übungsaufgaben", "projekt", "projekte"];

// Hauptfunktion
async function cleanVault() {
    const files = app.vault.getMarkdownFiles();
    let cleanedCount = 0;

    for (const file of files) {
        let content = await app.vault.read(file);
        const original = content;

        // --- 1️⃣ YAML Frontmatter isolieren ---
        const yamlMatch = content.match(/^---\n([\s\S]*?)\n---/);
        if (yamlMatch) {
            let yaml = yamlMatch[1];
            let newYaml = yaml
                // Entferne tote [[links]] in YAML
                .replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (m, target, _, alias) => {
                    const exists = app.metadataCache.getFirstLinkpathDest(target, file.path);
                    return exists ? m : "";
                })
                // Entferne unerwünschte Tags
                .replace(/tags:\s*\[([^\]]*)\]/gi, (m, list) => {
                    const tags = list.split(",").map(t => t.trim().replace(/^#/, ""));
                    const filtered = tags.filter(t => {
                        const lower = t.toLowerCase();
                        const unwanted = UNWANTED_TAGS.some(w => lower.includes(w));
                        return !unwanted && t.length > 0;
                    });
                    return filtered.length ? `tags: [${filtered.join(", ")}]` : "";
                });
            content = content.replace(/^---\n[\s\S]*?\n---/, `---\n${newYaml.trim()}\n---`);
        }

        // --- 2️⃣ Entferne tote Links im Haupttext ---
        content = content.replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (m, target, _, alias) => {
            const exists = app.metadataCache.getFirstLinkpathDest(target, file.path);
            return exists ? m : (alias || target);
        });

        // --- 3️⃣ Inline #tags nicht antasten ---
        // Kein Regex nötig – wir rühren '#' gar nicht an.

        if (content !== original) {
            await app.vault.modify(file, content);
            console.log(`✅ Bereinigt: ${file.path}`);
            cleanedCount++;
        }
    }

    new Notice(`Vault Cleanup abgeschlossen (${cleanedCount} Dateien geändert).`);
}

// QuickAdd-kompatible Exportform
module.exports = cleanVault;
