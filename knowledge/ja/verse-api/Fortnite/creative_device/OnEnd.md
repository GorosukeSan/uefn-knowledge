# creative_device.OnEnd

> 要約: ゲーム体験の終了時に実行する処理を書くためにオーバーライドする。`OnEnd` 内で起動したコルーチンは実行されないことがある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
OnEnd<native_callable><public>():void = external {}
```

## 性質（宣言から）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `OnEnd` 内で起動したコルーチンは実行されない場合がある
