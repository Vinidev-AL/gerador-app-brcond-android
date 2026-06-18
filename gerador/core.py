# -*- coding: utf-8 -*-
"""
Núcleo do Gerador de Aplicativos White Label Android.

Toda a lógica de validação e geração fica aqui, sem dependência de interface
gráfica, para que possa ser testada de forma isolada e reutilizada.

Sem dependências externas: usa apenas a biblioteca padrão do Python.
"""

import os
import re
import shutil

# ---------------------------------------------------------------------------
# Constantes do template base
# ---------------------------------------------------------------------------

# Strings que serão substituídas no código-fonte
TOKEN_LOWER = "garantcon"          # substituído pelo "Nome minúsculo do app"
TOKEN_UPPER = "GARANTCON"          # substituído pelo "Nome do APP"
TOKEN_UUID = "E95850AB-8D71-45C6-8936-602C28EB5DC8"

# Caminhos (relativos à raiz do projeto gerado) que recebem arquivos enviados
PATH_ICON = os.path.join("resources", "icon.png")
PATH_SPLASH = os.path.join("resources", "splash-android.png")
PATH_LOGO = os.path.join("www", "icone-br.png")
PATH_MIPMAP_DIR = os.path.join("resources", "android", "icon")
PATH_LOGIN = os.path.join("www", "login.html")

# Dimensões mínimas exigidas (largura, altura) por tipo de imagem
DIM_ICON = (1024, 1024)
DIM_SPLASH = (1024, 1024)
DIM_LOGO = (76, 76)

# Itens da raiz do template que NÃO devem ser copiados para o projeto gerado
EXCLUDE_TOP_LEVEL = {
    "gerador",        # a própria ferramenta geradora
    ".git",           # histórico de versionamento
    ".gitignore",
    ".gitattributes",
    "prompt.md",      # especificação
    ".DS_Store",
}

# Assinatura de um arquivo PNG válido
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"

# Extensões tratadas como binárias (não recebem substituição de texto)
BINARY_EXTS = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".ico", ".bmp",
    ".ttf", ".otf", ".woff", ".woff2", ".eot",
    ".mp3", ".wav", ".ogg", ".mp4", ".zip", ".jar", ".keystore",
    ".so", ".aar", ".apk", ".pdf",
}

# Caracteres inválidos em nomes de pasta no Windows
_INVALID_FS = re.compile(r'[<>:"/\\|?*\x00-\x1f]')


# ---------------------------------------------------------------------------
# Validações
# ---------------------------------------------------------------------------

def png_dimensions(path):
    """Retorna (largura, altura) de um PNG, ou None se não for um PNG válido."""
    try:
        with open(path, "rb") as f:
            if f.read(8) != PNG_SIGNATURE:
                return None
            f.read(4)               # tamanho do chunk
            if f.read(4) != b"IHDR":
                return None
            width = int.from_bytes(f.read(4), "big")
            height = int.from_bytes(f.read(4), "big")
            return (width, height)
    except OSError:
        return None


def validate_png(path, min_dim, label):
    """
    Valida formato PNG e dimensões mínimas.
    Retorna (ok: bool, mensagem: str).
    """
    if not path:
        return True, ""  # campo opcional vazio
    if not os.path.isfile(path):
        return False, f"{label}: arquivo não encontrado."
    dims = png_dimensions(path)
    if dims is None:
        return False, f"{label}: o arquivo não é um PNG válido."
    w, h = dims
    mw, mh = min_dim
    if w < mw or h < mh:
        return False, (f"{label}: dimensões {w}x{h} abaixo do mínimo "
                       f"exigido de {mw}x{mh}.")
    return True, ""


def validate_uuid(value):
    """Valida o formato 8-4-4-4-12 (hexadecimal). Retorna (ok, mensagem)."""
    pattern = re.compile(
        r"^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-"
        r"[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$"
    )
    if not value:
        return False, "UUID: campo obrigatório vazio."
    if not pattern.match(value.strip()):
        return False, "UUID: formato inválido (esperado 8-4-4-4-12 hexadecimal)."
    return True, ""


def sanitize_folder_name(name):
    """Remove caracteres inválidos para nome de pasta, preservando espaços."""
    cleaned = _INVALID_FS.sub("", name).strip().rstrip(".")
    return cleaned or "app"


def validate_config(cfg):
    """
    Valida todos os campos. Retorna lista de erros (vazia = tudo ok).
    cfg: dict com chaves lower_name, app_name, uuid, output_dir,
         icon, splash, logo, mipmaps (lista).
    """
    errors = []

    if not cfg.get("lower_name", "").strip():
        errors.append("Nome minúsculo do app: campo obrigatório vazio.")
    elif cfg["lower_name"].strip() != cfg["lower_name"].strip().lower():
        errors.append("Nome minúsculo do app: deve conter apenas minúsculas.")

    if not cfg.get("app_name", "").strip():
        errors.append("Nome do APP: campo obrigatório vazio.")

    ok, msg = validate_uuid(cfg.get("uuid", ""))
    if not ok:
        errors.append(msg)

    out = cfg.get("output_dir", "").strip()
    if not out:
        errors.append("Pasta de destino: campo obrigatório vazio.")
    elif not os.path.isdir(out):
        errors.append("Pasta de destino: pasta inexistente.")

    for path, dim, label in (
        (cfg.get("icon"), DIM_ICON, "Ícone do App"),
        (cfg.get("splash"), DIM_SPLASH, "Ícone Splash"),
        (cfg.get("logo"), DIM_LOGO, "Logo Offline"),
    ):
        ok, msg = validate_png(path, dim, label)
        if not ok:
            errors.append(msg)

    for folder in cfg.get("mipmaps", []) or []:
        if not os.path.isdir(folder):
            errors.append(f"Pasta Mipmap inexistente: {folder}")

    return errors


# ---------------------------------------------------------------------------
# Substituição de texto
# ---------------------------------------------------------------------------

def _is_text_file(path):
    ext = os.path.splitext(path)[1].lower()
    if ext in BINARY_EXTS:
        return False
    return True


def replace_in_tree(root, lower_value, upper_value):
    """
    Aplica as substituições de texto em todos os arquivos de texto sob `root`.

    - 'garantcon' (minúsculo) -> lower_value
    - 'GARANTCON' (maiúsculo) -> upper_value

    A substituição é literal e sensível a maiúsculas/minúsculas, portanto
    'GarantCon', 'Garantcon' etc. permanecem intactos.

    Retorna dict com estatísticas:
      {'lower_count': int, 'upper_count': int, 'files': int, 'file_list': [...]}.
    """
    stats = {"lower_count": 0, "upper_count": 0, "files": 0, "file_list": []}

    for dirpath, _dirnames, filenames in os.walk(root):
        for fn in filenames:
            full = os.path.join(dirpath, fn)
            if not _is_text_file(full):
                continue
            try:
                with open(full, "rb") as f:
                    raw = f.read()
                text = raw.decode("utf-8")
            except (UnicodeDecodeError, OSError):
                continue  # binário ou ilegível: ignora

            n_lower = text.count(TOKEN_LOWER)
            n_upper = text.count(TOKEN_UPPER)
            if n_lower == 0 and n_upper == 0:
                continue

            new_text = text.replace(TOKEN_LOWER, lower_value)
            new_text = new_text.replace(TOKEN_UPPER, upper_value)

            try:
                with open(full, "w", encoding="utf-8", newline="") as f:
                    f.write(new_text)
            except OSError:
                continue

            stats["lower_count"] += n_lower
            stats["upper_count"] += n_upper
            stats["files"] += 1
            stats["file_list"].append(os.path.relpath(full, root))

    return stats


def replace_uuid_in_login(root, new_uuid):
    """Substitui o UUID em www/login.html. Retorna número de ocorrências."""
    login = os.path.join(root, PATH_LOGIN)
    if not os.path.isfile(login):
        return 0
    with open(login, "r", encoding="utf-8", newline="") as f:
        text = f.read()
    count = text.count(TOKEN_UUID)
    if count:
        text = text.replace(TOKEN_UUID, new_uuid)
        with open(login, "w", encoding="utf-8", newline="") as f:
            f.write(text)
    return count


# ---------------------------------------------------------------------------
# Cópia do template e aplicação de imagens / mipmaps
# ---------------------------------------------------------------------------

def list_source_files(template_root, output_abspath):
    """
    Lista todos os arquivos a copiar (caminhos absolutos), aplicando as
    exclusões e evitando copiar a própria pasta de saída se ela estiver
    dentro do template.
    """
    files = []
    template_root = os.path.abspath(template_root)
    output_abspath = os.path.abspath(output_abspath) if output_abspath else None

    for entry in os.listdir(template_root):
        if entry in EXCLUDE_TOP_LEVEL:
            continue
        src = os.path.join(template_root, entry)
        if output_abspath and os.path.abspath(src) == output_abspath:
            continue
        if os.path.isfile(src):
            files.append(src)
        else:
            for dirpath, _dirs, filenames in os.walk(src):
                if output_abspath and os.path.abspath(dirpath).startswith(output_abspath + os.sep):
                    continue
                for fn in filenames:
                    files.append(os.path.join(dirpath, fn))
    return files


def copy_image(src, dest_root, rel_path):
    """Copia uma imagem enviada sobre o destino indicado."""
    if not src:
        return False
    dest = os.path.join(dest_root, rel_path)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    shutil.copy2(src, dest)
    return True


def apply_mipmaps(dest_root, mipmap_folders):
    """
    Apaga todo o conteúdo de resources/android/icon e copia as pastas
    selecionadas. Retorna lista de nomes copiados.
    """
    if not mipmap_folders:
        return []
    target = os.path.join(dest_root, PATH_MIPMAP_DIR)
    if os.path.isdir(target):
        shutil.rmtree(target)
    os.makedirs(target, exist_ok=True)

    copied = []
    for folder in mipmap_folders:
        name = os.path.basename(os.path.normpath(folder))
        shutil.copytree(folder, os.path.join(target, name))
        copied.append(name)
    return copied


# ---------------------------------------------------------------------------
# Orquestração da geração
# ---------------------------------------------------------------------------

def generate(cfg, template_root, progress=None):
    """
    Executa a geração completa.

    cfg: dict de configuração (já validado).
    template_root: raiz do projeto base.
    progress: callback(fraction: float 0..1, mensagem: str) — opcional.

    Retorna dict de relatório com as ações realizadas, incluindo
    'output_path' (caminho do código-fonte gerado).
    """
    def report_progress(frac, msg):
        if progress:
            progress(frac, msg)

    report = {"actions": [], "output_path": None}

    app_name = cfg["app_name"].strip()
    lower_value = cfg["lower_name"].strip()
    upper_value = app_name
    output_base = cfg["output_dir"].strip()

    folder_name = sanitize_folder_name(app_name)
    client_dir = os.path.join(output_base, folder_name)
    source_dir = os.path.join(client_dir, "codigo-fonte-do-app")
    report["output_path"] = source_dir

    # 1) Preparar pastas de destino -----------------------------------------
    report_progress(0.0, "Preparando pasta de destino...")
    if os.path.exists(source_dir):
        shutil.rmtree(source_dir)
    os.makedirs(source_dir, exist_ok=True)
    report["actions"].append(f"Pasta criada: {source_dir}")

    # 2) Copiar template base ------------------------------------------------
    report_progress(0.02, "Copiando projeto base...")
    files = list_source_files(template_root, client_dir)
    total = max(len(files), 1)
    template_abs = os.path.abspath(template_root)
    for i, src in enumerate(files):
        rel = os.path.relpath(src, template_abs)
        dest = os.path.join(source_dir, rel)
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        shutil.copy2(src, dest)
        if i % 25 == 0:
            report_progress(0.02 + 0.48 * (i / total),
                            f"Copiando arquivos... ({i + 1}/{total})")
    report["actions"].append(f"{len(files)} arquivos copiados do template base.")

    # 3) Substituições de texto ---------------------------------------------
    report_progress(0.52, "Aplicando nome do app no código-fonte...")
    stats = replace_in_tree(source_dir, lower_value, upper_value)
    report["text_stats"] = stats
    report["actions"].append(
        f"'{TOKEN_LOWER}' → '{lower_value}': {stats['lower_count']} "
        f"ocorrência(s) substituída(s)."
    )
    report["actions"].append(
        f"'{TOKEN_UPPER}' → '{upper_value}': {stats['upper_count']} "
        f"ocorrência(s) substituída(s)."
    )
    report["actions"].append(
        f"Substituições aplicadas em {stats['files']} arquivo(s)."
    )

    # 4) Imagens -------------------------------------------------------------
    report_progress(0.76, "Aplicando ícone, splash e logo...")
    if copy_image(cfg.get("icon"), source_dir, PATH_ICON):
        report["actions"].append(f"Ícone substituído: {PATH_ICON}")
    if copy_image(cfg.get("splash"), source_dir, PATH_SPLASH):
        report["actions"].append(f"Splash substituído: {PATH_SPLASH}")
    if copy_image(cfg.get("logo"), source_dir, PATH_LOGO):
        report["actions"].append(f"Logo offline substituído: {PATH_LOGO}")

    # 5) Mipmaps -------------------------------------------------------------
    report_progress(0.86, "Substituindo pastas mipmap...")
    copied = apply_mipmaps(source_dir, cfg.get("mipmaps", []))
    if copied:
        report["actions"].append(
            f"Pastas mipmap substituídas ({len(copied)}): {', '.join(copied)}"
        )

    # 6) UUID ----------------------------------------------------------------
    report_progress(0.94, "Aplicando UUID...")
    n = replace_uuid_in_login(source_dir, cfg["uuid"].strip())
    report["actions"].append(
        f"UUID substituído em {PATH_LOGIN}: {n} ocorrência(s)."
    )

    report_progress(1.0, "Concluído!")
    return report
