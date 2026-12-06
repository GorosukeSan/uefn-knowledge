# creative_device.OnBegin

> 要約: ゲーム体験の開始時に実行する処理を書くためにオーバーライドする。待機できる（`<suspends>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Override to add custom logic when the game experience begins.
OnBegin<native_callable><public>()<suspends>:void = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
