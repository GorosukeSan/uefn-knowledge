# 自動化ツール・GUI を作るときの安全規則

> 要約: UEFN用のPython GUIや自動化スクリプト、画面キャプチャを作るときに、意図しない変更や情報の流出を防ぐルールです。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## はじめに

自動化スクリプトは、エディタの中で強い権限で動きます。そのため、設定JSONの値をコードやパスとして実行すると、意図しない変更や外部への送信が起きます。画面キャプチャも、通知や個人情報、未公開のアセットを写し込んでしまいます。

## やらないこと

- `eval` / `exec` / 動的import / `subprocess` / `os.system`を使う。
- 外部とのHTTPやsocket通信をする。localhostのMCPだけは使えるので、docstringに「通信はlocalhostのMCPのみ」と明記します。
- クリップボードの内容をコードとして実行する。
- `.uasset`や外部アクタを、ファイルとして直接編集する。

## 入力と出力

JSONは、設定値としてだけ読みます。JSONの文字列をパスやTool名として、無検証で実行しないでください。スキーマ記録や許可リストと照合してあげます。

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

出力先はプロジェクト内の決まったフォルダに限定しています。`Path.resolve()`で解決したパスが親フォルダの外なら、拒否します。書き込みは一時ファイルに書いてから`replace`するので、原子的に置き換わります。

変更系のスクリプトは、構文検査もしておきます。あわせて、禁止事項を使っていないこと、出力先が固定されていること、一時ファイル経由であることを静的に確認します。

## 画面キャプチャスクリプト（MCPで撮れないUI用）

Windows標準機能だけのPowerShellで、1ウィンドウだけを撮ります。使うのは`PrintWindow` + `PW_RENDERFULLCONTENT`で、DWMの枠は除外し、DPI awareにします。

スクリプト本体はmdを正本にして、プロジェクトに`.ps1`は置きません。使うたびに作業用の一時フォルダへ書き出し、SHA-256を照合して、一致しなければ実行しないでください。

実行は毎回、ユーザーの承認をもらいます。ウィンドウ一覧の取得も画面の情報を読むので、同じ扱いです。出力先は一時フォルダにします。

撮った画像は、通知や個人情報が写り込んでいないか確認してから使ってください。アセット名や画像は、未公開の情報を外に出さないために、Web検索の語や外部サービスに出さないでください。MCPの画像取得は承認不要ですが、保存と非公開のルールは同じです。

## やってしまいがちなこと

「便利だから」と設定JSONにPython式を書けるようにしたり、任意のパスへの書き出しを許したりしないでください。キャプチャ用のスクリプトをリポジトリに置いて、黙って実行するのも避けましょう。

## 確認したこと
- 片側だけ確認: このページのルール全体。

## 関連
- [AutomationDecisionPolicy](AutomationDecisionPolicy.md)
- [PythonEditScriptPattern](PythonEditScriptPattern.md)
