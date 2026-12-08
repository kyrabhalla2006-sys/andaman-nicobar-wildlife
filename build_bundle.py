#!/usr/bin/env python3
"""
Builds dist/app.bundle.js from the modular ES modules under ./src/
so index.html can be opened directly by double-clicking in Finder (file://)
WITHOUT hitting browser ES-module CORS restrictions — while keeping ./src/
100% modular and maintainable.
"""

import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_DIR = ROOT / "src"
OUT_FILE = ROOT / "dist" / "app.bundle.js"

IMPORT_RE = re.compile(
    r'import\s*\{([^}]+)\}\s*from\s*["\']([^"\']+)["\']\s*;?',
    re.MULTILINE | re.DOTALL,
)


def transform_module(filepath: Path) -> str:
    code = filepath.read_text(encoding="utf-8")
    exported_names = []

    def replace_import(match):
        names_raw = match.group(1)
        rel_path = match.group(2)
        resolved = (filepath.parent / rel_path).resolve()
        mod_id = str(resolved.relative_to(ROOT)).replace("\\", "/")
        parts = [p.strip() for p in names_raw.split(",") if p.strip()]
        destructured = ", ".join(p.replace(" as ", ": ") for p in parts)
        return f'const {{ {destructured} }} = __req("{mod_id}");'

    code = IMPORT_RE.sub(replace_import, code)

    # Transform `export async function name(` or `export function name(`
    def replace_export_fn(match):
        prefix = match.group(1) or ""  # "async " or ""
        name = match.group(2)
        exported_names.append(name)
        return f"{prefix}function {name}("

    code = re.sub(r"export\s+(async\s+)?function\s+([A-Za-z0-9_$]+)\s*\(", replace_export_fn, code)

    # Transform `export const|let|var name =`
    def replace_export_var(match):
        kind = match.group(1)
        name = match.group(2)
        exported_names.append(name)
        return f"{kind} {name} ="

    code = re.sub(r"export\s+(const|let|var)\s+([A-Za-z0-9_$]+)\s*=", replace_export_var, code)

    export_lines = "\n".join(f"  __exp.{n} = {n};" for n in exported_names)
    return f"{code}\n{export_lines}\n"


def build():
    js_files = sorted(
        f for f in SRC_DIR.rglob("*.js") if not f.name.endswith(".example.js")
    )
    chunks = [
        "/* AUTO-GENERATED STANDALONE BUNDLE FOR DIRECT DOUBLE-CLICK (file://) & HTTP SUPPORT */\n",
        "/* Source modules live in /src/. Re-run `python3 build_bundle.py` after editing /src/. */\n",
        "(function () {\n",
        "  'use strict';\n",
        "  const __mods = {};\n",
        "  const __cache = {};\n",
        "  function __req(id) {\n",
        "    if (__cache[id]) return __cache[id];\n",
        "    if (!__mods[id]) throw new Error('Module not found in bundle: ' + id);\n",
        "    const exp = {};\n",
        "    __cache[id] = exp;\n",
        "    __mods[id](exp, __req);\n",
        "    return exp;\n",
        "  }\n\n",
    ]

    for f in js_files:
        mod_id = str(f.relative_to(ROOT)).replace("\\", "/")
        body = transform_module(f)
        chunks.append(f'  __mods["{mod_id}"] = function (__exp, __req) {{\n{body}\n  }};\n\n')

    chunks.append('  __req("src/main.js");\n')
    chunks.append("})();\n")

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text("".join(chunks), encoding="utf-8")
    print(f"Built {OUT_FILE} ({len(js_files)} modules bundled).")


if __name__ == "__main__":
    build()
