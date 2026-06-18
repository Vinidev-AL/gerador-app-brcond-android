# -*- coding: utf-8 -*-
"""
Gerador de Aplicativos White Label Android — Interface gráfica.

Aplicação desktop (Tkinter, sem dependências externas) que gera versões
personalizadas do aplicativo Android WebView a partir do template base
localizado na raiz do projeto.

Execute com:  python gerador/gerador.py
"""

import json
import os
import sys
import threading
import tkinter as tk
from tkinter import filedialog, messagebox, ttk

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import core  # noqa: E402

# A raiz do template é a pasta-pai de "gerador/"
TEMPLATE_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONFIG_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "config.json")

PNG_FILETYPES = [("Imagem PNG", "*.png"), ("Todos os arquivos", "*.*")]


class GeradorApp:
    def __init__(self, root):
        self.root = root
        root.title("Gerador de Aplicativos White Label Android")
        root.geometry("760x780")
        root.minsize(680, 640)

        # Variáveis dos campos
        self.var_lower = tk.StringVar()
        self.var_appname = tk.StringVar()
        self.var_icon = tk.StringVar()
        self.var_splash = tk.StringVar()
        self.var_logo = tk.StringVar()
        self.var_uuid = tk.StringVar()
        self.var_output = tk.StringVar()
        self.mipmaps = []  # lista de caminhos de pastas

        self._build_ui()
        self._load_config()

    # ------------------------------------------------------------------ UI
    def _build_ui(self):
        style = ttk.Style()
        try:
            style.theme_use("vista")
        except tk.TclError:
            pass

        outer = ttk.Frame(self.root, padding=16)
        outer.pack(fill="both", expand=True)

        ttk.Label(
            outer, text="Gerador White Label Android",
            font=("Segoe UI", 16, "bold"),
        ).pack(anchor="w")
        ttk.Label(
            outer,
            text="Preencha os campos e gere um projeto personalizado a partir "
                 "do template base.",
            foreground="#555",
        ).pack(anchor="w", pady=(0, 12))

        form = ttk.Frame(outer)
        form.pack(fill="x")
        form.columnconfigure(1, weight=1)
        row = 0

        # 1. Nome minúsculo
        self._label(form, row, "Nome minúsculo do app *",
                    "Usado em pacotes e configurações. Substitui 'garantcon'.")
        ttk.Entry(form, textvariable=self.var_lower).grid(
            row=row, column=1, columnspan=2, sticky="ew", pady=4)
        row += 2

        # 2. Nome do APP
        self._label(form, row, "Nome do APP *",
                    "Nome de exibição. Substitui 'GARANTCON'.")
        ttk.Entry(form, textvariable=self.var_appname).grid(
            row=row, column=1, columnspan=2, sticky="ew", pady=4)
        row += 2

        # 3. Ícone
        self._label(form, row, "Ícone do App",
                    "PNG, mínimo 1024x1024 → resources/icon.png")
        self._file_row(form, row, self.var_icon,
                       lambda: self._pick_png(self.var_icon))
        row += 2

        # 4. Splash
        self._label(form, row, "Ícone Splash",
                    "PNG, mínimo 1024x1024 → resources/splash-android.png")
        self._file_row(form, row, self.var_splash,
                       lambda: self._pick_png(self.var_splash))
        row += 2

        # 5. Logo offline
        self._label(form, row, "Logo Offline",
                    "PNG, mínimo 76x76 → www/icone-br.png")
        self._file_row(form, row, self.var_logo,
                       lambda: self._pick_png(self.var_logo))
        row += 2

        # 6. Mipmaps
        self._label(form, row, "Pastas Mipmap",
                    "Uma ou mais pastas → substituem resources/android/icon/")
        mip = ttk.Frame(form)
        mip.grid(row=row, column=1, columnspan=2, sticky="ew", pady=4)
        mip.columnconfigure(0, weight=1)
        self.lst_mipmaps = tk.Listbox(mip, height=4)
        self.lst_mipmaps.grid(row=0, column=0, rowspan=2, sticky="ew")
        ttk.Button(mip, text="Adicionar…", command=self._add_mipmap).grid(
            row=0, column=1, sticky="ew", padx=(6, 0))
        ttk.Button(mip, text="Remover", command=self._remove_mipmap).grid(
            row=1, column=1, sticky="ew", padx=(6, 0), pady=(4, 0))
        row += 2

        # 7. UUID
        self._label(form, row, "UUID *",
                    "Substitui o UUID em www/login.html.")
        ttk.Entry(form, textvariable=self.var_uuid).grid(
            row=row, column=1, columnspan=2, sticky="ew", pady=4)
        row += 2

        # 8. Pasta de destino
        self._label(form, row, "Pasta de destino *",
                    "Onde os projetos gerados serão salvos (lembrada).")
        self._file_row(form, row, self.var_output, self._pick_output,
                       button_text="Selecionar…")
        row += 2

        # Progresso
        prog_frame = ttk.Frame(outer)
        prog_frame.pack(fill="x", pady=(12, 4))
        self.progress = ttk.Progressbar(prog_frame, maximum=1.0)
        self.progress.pack(fill="x")
        self.status = ttk.Label(prog_frame, text="Pronto.", foreground="#555")
        self.status.pack(anchor="w", pady=(4, 0))

        # Botão gerar
        self.btn_generate = ttk.Button(
            outer, text="GERAR CÓDIGO DO APLICATIVO",
            command=self._on_generate)
        self.btn_generate.pack(fill="x", pady=(4, 8), ipady=6)

        # Relatório
        ttk.Label(outer, text="Relatório:", font=("Segoe UI", 10, "bold")).pack(
            anchor="w")
        report_frame = ttk.Frame(outer)
        report_frame.pack(fill="both", expand=True)
        self.txt_report = tk.Text(report_frame, height=8, wrap="word",
                                  state="disabled", background="#f7f7f7")
        scroll = ttk.Scrollbar(report_frame, command=self.txt_report.yview)
        self.txt_report.configure(yscrollcommand=scroll.set)
        self.txt_report.pack(side="left", fill="both", expand=True)
        scroll.pack(side="right", fill="y")

    def _label(self, parent, row, title, hint):
        box = ttk.Frame(parent)
        box.grid(row=row, column=0, sticky="nw", padx=(0, 12), pady=4)
        ttk.Label(box, text=title, font=("Segoe UI", 9, "bold")).pack(anchor="w")
        ttk.Label(box, text=hint, foreground="#888",
                  font=("Segoe UI", 8), wraplength=220, justify="left").pack(
            anchor="w")
        # linha de dica abaixo (mantém grid alinhado)
        parent.rowconfigure(row + 1, minsize=2)

    def _file_row(self, parent, row, var, command, button_text="Selecionar…"):
        frame = ttk.Frame(parent)
        frame.grid(row=row, column=1, columnspan=2, sticky="ew", pady=4)
        frame.columnconfigure(0, weight=1)
        ttk.Entry(frame, textvariable=var, state="readonly").grid(
            row=0, column=0, sticky="ew")
        ttk.Button(frame, text=button_text, command=command).grid(
            row=0, column=1, padx=(6, 0))

    # -------------------------------------------------------------- pickers
    def _pick_png(self, var):
        path = filedialog.askopenfilename(
            title="Selecione um PNG", filetypes=PNG_FILETYPES)
        if path:
            var.set(path)

    def _pick_output(self):
        path = filedialog.askdirectory(title="Selecione a pasta de destino")
        if path:
            self.var_output.set(path)

    def _add_mipmap(self):
        path = filedialog.askdirectory(title="Selecione uma pasta mipmap")
        if path and path not in self.mipmaps:
            self.mipmaps.append(path)
            self.lst_mipmaps.insert("end", os.path.basename(os.path.normpath(path)))

    def _remove_mipmap(self):
        sel = list(self.lst_mipmaps.curselection())
        for idx in reversed(sel):
            self.lst_mipmaps.delete(idx)
            del self.mipmaps[idx]

    # --------------------------------------------------------------- config
    def _gather_config(self):
        return {
            "lower_name": self.var_lower.get(),
            "app_name": self.var_appname.get(),
            "icon": self.var_icon.get() or None,
            "splash": self.var_splash.get() or None,
            "logo": self.var_logo.get() or None,
            "mipmaps": list(self.mipmaps),
            "uuid": self.var_uuid.get(),
            "output_dir": self.var_output.get(),
        }

    def _save_config(self):
        try:
            with open(CONFIG_FILE, "w", encoding="utf-8") as f:
                json.dump(self._gather_config(), f, ensure_ascii=False, indent=2)
        except OSError:
            pass

    def _load_config(self):
        if not os.path.isfile(CONFIG_FILE):
            return
        try:
            with open(CONFIG_FILE, "r", encoding="utf-8") as f:
                data = json.load(f)
        except (OSError, ValueError):
            return
        self.var_lower.set(data.get("lower_name", ""))
        self.var_appname.set(data.get("app_name", ""))
        self.var_icon.set(data.get("icon") or "")
        self.var_splash.set(data.get("splash") or "")
        self.var_logo.set(data.get("logo") or "")
        self.var_uuid.set(data.get("uuid", ""))
        self.var_output.set(data.get("output_dir", ""))
        self.mipmaps = [p for p in data.get("mipmaps", []) if os.path.isdir(p)]
        self.lst_mipmaps.delete(0, "end")
        for p in self.mipmaps:
            self.lst_mipmaps.insert("end", os.path.basename(os.path.normpath(p)))

    # ------------------------------------------------------------- relatório
    def _log(self, text):
        self.txt_report.configure(state="normal")
        self.txt_report.insert("end", text + "\n")
        self.txt_report.see("end")
        self.txt_report.configure(state="disabled")

    def _clear_log(self):
        self.txt_report.configure(state="normal")
        self.txt_report.delete("1.0", "end")
        self.txt_report.configure(state="disabled")

    # -------------------------------------------------------------- geração
    def _on_generate(self):
        cfg = self._gather_config()
        errors = core.validate_config(cfg)
        if errors:
            messagebox.showerror(
                "Campos inválidos",
                "Corrija os itens abaixo antes de gerar:\n\n• "
                + "\n• ".join(errors),
            )
            return

        self._save_config()
        self._clear_log()
        self.btn_generate.configure(state="disabled")
        self.progress["value"] = 0
        self.status.configure(text="Iniciando...")

        thread = threading.Thread(
            target=self._run_generation, args=(cfg,), daemon=True)
        thread.start()

    def _run_generation(self, cfg):
        def progress(frac, msg):
            self.root.after(0, self._update_progress, frac, msg)
        try:
            report = core.generate(cfg, TEMPLATE_ROOT, progress=progress)
            self.root.after(0, self._on_success, report)
        except Exception as exc:  # noqa: BLE001
            self.root.after(0, self._on_error, str(exc))

    def _update_progress(self, frac, msg):
        self.progress["value"] = frac
        self.status.configure(text=msg)

    def _on_success(self, report):
        self.btn_generate.configure(state="normal")
        self.status.configure(text="Concluído!")
        self._log("=== GERAÇÃO CONCLUÍDA ===")
        for action in report["actions"]:
            self._log("• " + action)
        self._log("")
        self._log("Projeto gerado em:")
        self._log(report["output_path"])
        messagebox.showinfo(
            "Sucesso",
            "Projeto gerado com sucesso em:\n\n" + report["output_path"])

    def _on_error(self, message):
        self.btn_generate.configure(state="normal")
        self.status.configure(text="Erro durante a geração.")
        self._log("ERRO: " + message)
        messagebox.showerror("Erro", "Falha na geração:\n\n" + message)


def main():
    root = tk.Tk()
    GeradorApp(root)
    root.mainloop()


if __name__ == "__main__":
    main()
