# roly_poly_spawner_device.GetActiveRolyPoly

> 要約: 現在アクティブなローリーポリーを `?roly_poly` として返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
GetActiveRolyPoly<public>()<transacts><decides>:?roly_poly = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getactiverolypoly_example := class(creative_device):
    @editable
    Device:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Poly := Device.GetActiveRolyPoly[]?):
            Print("ローリーポリーが出ている")
        else:
            Print("ローリーポリーはいない")
```
