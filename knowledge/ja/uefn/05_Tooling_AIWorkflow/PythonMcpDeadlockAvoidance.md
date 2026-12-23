# UEFN 内 Python と MCP のデッドロック回避（Tkinter GUI の動かし方）

> 要約: UEFNの中でPythonを動かしたらエディタもMCPも固まった、という人向けに、固まる理由と、TkのGUI付きツールの動かし方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（v44.00 の MCP 実行で同期の待ちの拒否と最上位の await を確認。Tk の方式は v43.00 の実測 1 回）

## なぜ固まるのか
MCPサーバーもUEFN内のPythonも、エディタのメインスレッドで動きます。`py`やExecute Python Scriptはメインスレッド上なので、そこでMCPの応答を同期で待つと、応答する側が動けません。つまり、必ず失敗します。

UEFNの中からMCPのHTTPエンドポイントを同期で呼んでも、同じことが起きます。Tkの`mainloop()`もメインスレッドを占有するので、エディタが固まって、MCPは`socket_send_failure`になります。かといって、別スレッドからTkを触ると落ちます。

止まるのは「メインスレッドが自分の応答を同期で待つ」形です。ツールの呼び出しをコルーチンでawaitすれば、エディタのティックが進むので止まりません。v44.00の`BuildAll`の説明文にも、「Pythonからは結果をawaitする。ビジーウェイトするとビルドが走るティックを止める」と書かれています。

## 動かし方

### 0. MCPのexecute_pythonの中ではawaitで待つ
v44.00の`execute_python`は、`time.sleep`、`subprocess.run`、`requests.get`などの同期の待ちを、実行前にはじきます。`await`は最上位で使えるので、ビルドやPCGの生成、セッションのような待ちが要る処理は、ツールの結果を`await`してください。

他のツールを呼ぶのは`call_tool`です（ツールセットの説明文。書き方は`read_me`で見ます）。v43.xでは`r = await toolset_registry.execute_tool(...)`をトップレベルに書けて、変更系を呼んでもデッドロックしませんでした。

ただ、v44.00で`toolset_registry`が使えるかは、まだ確認していません。下の書き方がそのまま動くことを確かめた記録もなく、`NameError`になった回もありました。

```python
# 断片・未検証（v44.00）
# MCP の execute_python の最上位で、ツールの結果を await する（v43.x で使った書き方。v44.00 では未検証）
import toolset_registry   # 最上位に書く（関数の中は不可）
r = await toolset_registry.execute_tool("<ツールセット>", "<ツール名>", {})
r  # 最後の式が MCP の結果になる
```

人が`py`やExecute Python Scriptで動かすスクリプトでは、`asyncio.run_coroutine_threadsafe`でエディタのイベントループに載せます（[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)。v43.xの実測）。

UEFNの中から`urllib`で`127.0.0.1:8000/mcp`を同期で叩く形は、使わないでください。GUIやHTTPクライアントをUEFN内で動かしたいときは、次の1の方式です。

### 1. TkをUEFN内で動かす（MCP呼び出しは別スレッド、結果はキューでUIへ。mainloopの代わりにslate post tickで`root.update()`）
やり方は、MCPの呼び出しを別スレッドに出して、結果をキューでUIに渡します。`mainloop()`の代わりに、slate post tickのたびに`root.update()`を呼んであげる形です。

これはv43.00で1回だけ動かした形です。UEFNにあると確かめたのは、`register_slate_pre/post_tick_callback`の存在だけです。`parent_external_window_to_slate`と`unregister_slate_post_tick_callback`がUEFNにあるかは未検証です。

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

`Entry.get()`のようなUIの値は、処理を始める前にメインスレッドで読んでから、ワーカーへ渡します。`root.after`やTkウィジェットの操作は、ワーカーから直接呼ばずにキューを経由してください。

ウィンドウを閉じたら、tickのコールバックは必ずunregisterします。ちなみに、同じコードは普通のWindows Python（UEFNの外）でも動くので、MCPだけを使うツールなら両方の環境に対応できます。

## やりがちな失敗
- UEFN内のPythonから`urllib`でMCPを同期呼び出しする（ツールを呼ぶだけなら`execute_python`の中でawaitします）。
- MCP経由のスクリプトで`time.sleep`のビジーウェイトを書く（v44.00でははじかれます。ビルドなどのティックも止めます）。
- UEFN内で`root.mainloop()`を呼ぶ。
- ワーカースレッドでTkの値を読む。

## 確認したこと
- 片側だけ確認（v44.00 MCP）: 同期の待ちが実行前にはじかれることと、最上位の`await`が使えること。
- Tkの方式は、v43.00で1回実測しただけです。
- 未検証（v44.00）: `toolset_registry`が使えるかどうかと、1つ目のコードがそのまま動くか。
- 未検証: `parent_external_window_to_slate`と`unregister_slate_post_tick_callback`がUEFNにあるか。

## 関連
- [PythonEditScriptPattern](PythonEditScriptPattern.md)、[ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)、[UefnPythonBasics](UefnPythonBasics.md)
