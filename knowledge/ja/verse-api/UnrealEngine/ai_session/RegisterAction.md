# ai_session.RegisterAction

> 要約: AI が呼べる動作（名前・説明・出力の型・コールバック）を persona の AI セッションに登録する。返り値の cancelable で登録を外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4120}
# Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals.
# When Required is true, the model must emit this every response.
# Returns a cancelable that unregisters the action.
RegisterAction<native><public>(Definition:prompt_binding_definition, Required:logic, output_type:type, Callback:type {_(:output_type):void})<transacts>:cancelable
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4120}`（v41.20 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: 出力の型に普通の class（`string` のフィールド 1 つ、`@ai_description` 付き）を渡すと、呼んだ時点で回復できない実行時エラーになり、セッションの Verse がすべて止まる。メッセージは `ErrRuntime_Internal: An internal runtime error occurred. (Structured data request failed - Disallowed type.)`。型チェックは通る。

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

open_door_args := struct:
    Seconds:float

Register(Session:ai_session)<transacts>:cancelable =
    Definition := prompt_binding_definition{Name := OpenName, Description := OpenDescription}
    # AI がこの動作を選ぶと OnOpen が呼ばれる
    Session.RegisterAction(Definition, false, open_door_args, OnOpen)

OnOpen(Args:open_door_args)<transacts>:void =
    Print("open for {Args.Seconds}")

OpenName<localizes>:message = "ドアを開ける"
OpenDescription<localizes>:message = "指定した秒数だけドアを開ける"
```
