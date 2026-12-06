# 自動化ツール・GUI を作るときの安全規則

> 要約: Python GUI / 自動化スクリプトや画面キャプチャ用スクリプトを作るときに守る禁止事項と出力先の制限。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 自動化スクリプトはエディタ内で強い権限で動く。設定 JSON の値をコードやパスとして実行すると、意図しない変更・外部送信が起きる。
- 画面キャプチャは通知や個人情報、未公開アセットを写し込む。

## 解決策

### 禁止
- `eval` / `exec` / 動的 import / `subprocess` / `os.system`。
- 外部 HTTP / socket 通信（localhost の MCP だけは可。docstring に「通信は localhost の MCP のみ」と明記）。
- クリップボードの内容をコードとして実行。
- `.uasset` / 外部アクタをファイルとして直接編集。

### 入力
- JSON は設定値としてのみ読む。JSON の文字列をパスや Tool 名として無検証で実行しない（スキーマ記録や許可リストと照合する）。

### 出力
- 出力先はプロジェクト内の決まったフォルダに限定し、`Path.resolve()` で親フォルダ外を拒否する。
- 書き込みは一時ファイル → `replace` で原子的に置き換える。
```python
from pathlib import Path
BASE = Path(__file__).resolve().parent / "output"
def safe_write(rel, text):
    p = (BASE / rel).resolve()
    if BASE not in p.parents:
        raise ValueError("出力先外")
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(p.suffix + ".tmp")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(p)
```

### 確認
- 変更系スクリプトは構文検査に加えて、上の禁止事項の不使用・出力先の固定・一時ファイル経由を静的に確認する。

### 画面キャプチャスクリプト（MCP で撮れない UI 用）
- Windows 標準機能だけの PowerShell（`PrintWindow` + `PW_RENDERFULLCONTENT`、DWM 枠除外、DPI aware）で 1 ウィンドウだけを撮る。
- スクリプト本体は md を正本にし、プロジェクトに `.ps1` を置かない。使うたびに作業用一時フォルダへ書き出し、SHA-256 を照合して一致しなければ実行しない。
- 実行は毎回ユーザー承認（ウィンドウ一覧の取得も画面情報を読むので同じ扱い）。出力先は一時フォルダ。
- 写り込み（通知・個人情報）を確認してから使う。アセット名や画像を Web 検索語や外部サービスに出さない（未公開の情報を外に出さないため）。MCP の画像取得は承認不要だが保存・非公開ルールは同じ。

## アンチパターン
- 「便利だから」と設定 JSON に Python 式を書けるようにする。
- 任意パスへの書き出しを許す。
- キャプチャ用スクリプトをリポジトリに置いて黙って実行する。

## 関連
- [AutomationDecisionPolicy](AutomationDecisionPolicy.md)
- [PythonEditScriptPattern](PythonEditScriptPattern.md)
