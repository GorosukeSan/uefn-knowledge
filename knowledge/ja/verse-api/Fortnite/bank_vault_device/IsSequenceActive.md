# bank_vault_device.IsSequenceActive

> 要約: 手順が進行中（止めていない）なら成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Whether the vault sequence is currently active and not paused.
IsSequenceActive<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartSequence の前後で IsSequenceActive[]` → `beforeStart=false afterStart=true`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 手順が進行中（止めていない）なら成功する。
issequenceactive_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsSequenceActive[]):
            Print("IsSequenceActive が成功した")
        else:
            Print("IsSequenceActive が失敗した")
```
