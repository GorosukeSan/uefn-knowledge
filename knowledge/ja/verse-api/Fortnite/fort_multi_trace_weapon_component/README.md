# fort_multi_trace_weapon_component

> 要約: ショットガンのように、1回で何発もまとめて撃つ銃のcomponentです。ふつうの銃の設定に、弾の数が1つ加わっています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 使いどころ
散弾の数を変えたいときに取り出します。`shotgun_template`に付いていて、威力やマガジンなど残りの設定は継承元の[fort_trace_weapon_component](../fort_trace_weapon_component/README.md)と同じです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人に、1発だけの重いショットガンを渡す
slug_shotgun_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(MakeSlugShotgun())
            if (Added.GetError[]):
                Print("空きが無い")

    MakeSlugShotgun():entity =
        Shotgun := shotgun_template{}
        if (Weapon := Shotgun.GetComponent[fort_multi_trace_weapon_component]):
            Weapon.SetBulletsPerShot(1)
            Weapon.SetDamage(90.0)
            Weapon.SetIdleSpreadMultiplier(0.0)
        Shotgun
```

`Damage`は1発ごとの威力なので、数を増やすと合計も増えます。釣り合いを取るなら、2つを一緒に変えてください。

## 動きと注意点
`shotgun_template`の`BulletsPerShot`は最初12でした。範囲は1〜20で、0や負の値を渡すと1に、50を渡すと20に収まりました（v44.00）。

ピストルやアサルトライフルには付いていないので、`GetComponent`は失敗します。どの銃でも扱いたいときは継承元の型で探します。

## 宣言
```verse
# The multi trace specific subtype of trace_weapon_component which adds multiple traces per shot properties
fort_multi_trace_weapon_component<native><public> := class<final_super><internal>(fort_trace_weapon_component):
    @editable_number(int) {MinValue := option {1}; MaxValue := option {20}}
    # The number of bullets to fire per shot
    var<private> BulletsPerShot<native><public>:int = external {}

    SetBulletsPerShot<native><public>(Val:int):void
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BulletsPerShot` | `int` | 1回の発射で出る弾の数。1〜20。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetBulletsPerShot` | 1回の発射で出る弾の数を変えます。 |
