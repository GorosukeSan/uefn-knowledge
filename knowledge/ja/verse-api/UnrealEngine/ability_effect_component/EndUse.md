# ability_effect_component.EndUse

> 要約: 効果を終える（protected。派生クラスから呼ぶ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
EndUse<final><native_callable><protected>(Reason:?cancel_reason)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<final>`: 派生で上書きできない
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use → 派生クラスから EndUse(false)` → `active=1 log=`（自作 component が付いていなかったため）
- 片側だけ確認（v44.00 実機）: `(c) のやり方で Use → 派生クラスから EndUse(false) → 呼ばれ方・ActiveEffects` → `active=0 log=BeginUse,EndUse(none)`

## 例
```verse
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

enduse_example := class(ability_effect_component):
    Finish()<transacts>:void =
        # 理由なし（false）で終わらせる
        EndUse(false)
```
