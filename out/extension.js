"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
function activate(context) {
    let disposable = vscode.commands.registerCommand('c-cast-killer.replace', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }
        const raw = editor.document;
        const code = raw.getText();
        // Регулярное выражение для поиска (type)variable
        const filter = /\(\s*([a-zA-Z0-9_:\*]+)\s*\)\s*([a-zA-Z0-9_\-\.>]+)/g;
        editor.edit(editBuilder => {
            let match;
            let count = 0;
            // Итерируемся по всем вхождениям (type)variable
            while ((match = filter.exec(code)) !== null) {
                const type = match[1].trim();
                const name = match[2].trim();
                // Определяем границы замены
                const start = raw.positionAt(match.index);
                const end = raw.positionAt(match.index + match[0].length);
                const replaced = new vscode.Range(start, end);
                // Определяем reinterpret_cast или static_case
                const cast = type.includes('*') ? 'reinterpret_cast' : 'static_cast';
                const replacement = `${cast}<${type}>(${name})`;
                editBuilder.replace(replaced, replacement);
                count++;
            }
        });
    });
    context.subscriptions.push(disposable);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map