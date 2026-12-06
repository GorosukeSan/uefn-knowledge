# UEFN 内 Python と MCP のデッドロック回避（Tkinter GUI の動かし方）

> 要約: MCP サーバーも UEFN 内 Python もエディタのメインスレッドで動く。UEFN 内から MCP の HTTP エンドポイントを同期で呼ぶ、または Tk の `mainloop()` を回すと、エディタと MCP が止まる。GUI 付きツールを UEFN 内で動かすときに使う。v44.00 の `execute_python` は同期の待ち（`time.sleep`、`subprocess.run`、`requests.get` など）を実行前にはじくので、MCP 経由のスクリプトでは待ちを `await` で書く。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の MCP 実行で同期の待ちの拒否と最上位の await を確認。Tk の方式は v43.00 の実測 1 回）

## 問題 / 背景
- MCP サーバーはエディタのメインスレッドで応答する。`py` / Execute Python Script（メインスレッド）上で MCP の応答を同期で待つと、応答する側が動けず必ず失敗する。
- Tk の `mainloop()` はメインスレッドを占有する → エディタが固まり、MCP は `socket_send_failure`。
- 別スレッドから Tk を触ると落ちる。
- 止まるのは「メインスレッドが自分の応答を同期で待つ」形。ツールの呼び出しをコルーチンで await すれば、エディタのティックが進むので止まらない。
- v44.00 の `BuildAll` の説明文にも「Python からは結果を await する。ビジーウェイトするとビルドが走るティックを止める」とある。

## 解決策

### 0. MCP の execute_python の中では await で待つ
- v44.00 の `execute_python` は、`time.sleep`、`subprocess.run`、`requests.get` などの同期の待ちを**実行前にはじく**（片側だけ確認（v44.00 MCP））。`await` は最上位で使える。待ちが要る処理（ビルド、PCG の生成、セッション）は、ツールの結果を `await` する。
- 他のツールの呼び出しは `call_tool`（ツールセットの説明文。書き方は `read_me`）。v43.x では `r = await toolset_registry.execute_tool(...)` をトップレベルに書け、変更系を呼んでもデッドロックしなかった。v44.00 で `toolset_registry` が使えるかは未検証（v44.00）で、下の書き方がそのまま動くことを確かめた記録も無い（`NameError` になった回もあった）。

```python
# 断片・未検証（v44.00）
# MCP の execute_python の最上位で、ツールの結果を await する（v43.x で使った書き方。v44.00 では未検証）
import toolset_registry   # 最上位に書く（関数の中は不可）
r = await toolset_registry.execute_tool("<ツールセット>", "<ツール名>", {})
r  # 最後の式が MCP の結果になる
```

- 人が `py` / Execute Python Script で動かすスクリプトでは、エディタのイベントループに `asyncio.run_coroutine_threadsafe` で載せる（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)。v43.x の実測）。
- HTTP（`urllib` で `127.0.0.1:8000/mcp`）を UEFN 内から同期で叩く形は使わない（下の 1 は GUI や HTTP クライアントを UEFN 内で動かすときの方式）。

### 1. Tk を UEFN 内で動かす（MCP 呼び出しは別スレッド、結果はキューで UI へ。mainloop の代わりに slate post tick で `root.update()`）
v43.00 で 1 回動かした形。UEFN にあると確かめたのは `register_slate_pre/post_tick_callback` の存在だけで、`parent_external_window_to_slate` と `unregister_slate_post_tick_callback` が UEFN にあるかは未検証（v43.00 で 1 回動かしただけ）。

```python
# 断片（`show` は結果を画面に出す自作の関数）
import queue, threading, tkinter as tk
try:
    import unreal
except ImportError:
    unreal = None

root = tk.Tk()
results = queue.Queue()

def run_bg(fn, *args):           # 値は UI スレッドで読んでから渡す
    threading.Thread(target=lambda: results.put(fn(*args)), daemon=True).start()

def drain():
    while not results.empty():
        show(results.get())      # Tk 操作はここ（UI スレッド）だけ
    root.after(100, drain)

if unreal:
    def tick(_dt):
        try:
            root.update()
        except tk.TclError:      # ウィンドウが閉じられた後の tick
            unreal.unregister_slate_post_tick_callback(handle)
    handle = unreal.register_slate_post_tick_callback(tick)
    try:
        unreal.parent_external_window_to_slate(root.winfo_id())   # 失敗しても続行
    except Exception:
        pass
    def on_close():
        unreal.unregister_slate_post_tick_callback(handle)
        root.destroy()
    root.protocol("WM_DELETE_WINDOW", on_close)
    drain()
else:
    drain()
    root.mainloop()               # 通常の Windows Python ではこちら
```
- `Entry.get()` などの UI 値は、処理開始前にメインスレッドで読んでワーカーへ渡す。
- `root.after` や Tk ウィジェット操作をワーカーから直接呼ばない（キュー経由）。
- 閉じたら tick コールバックを必ず unregister する。
- 同じコードが通常の Windows Python（UEFN 外）でも動くので、MCP だけを使うツールは両環境対応にできる。

## アンチパターン
- UEFN 内 Python から `urllib` で MCP を同期呼び出しする（ツールを呼ぶだけなら `execute_python` の中で await する）。
- MCP 経由のスクリプトで `time.sleep` のビジーウェイトを書く（v44.00 でははじかれる。ビルドなどのティックも止める）。
- UEFN 内で `root.mainloop()`。
- ワーカースレッドで Tk の値を読む。

## 関連
- [PythonEditScriptPattern](PythonEditScriptPattern.md)、[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)、[UefnPythonBasics](UefnPythonBasics.md)
