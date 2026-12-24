# fort_template_ability_effect_component

> 要約: [fort_template_ability](../fort_template_ability/README.md)の要素を時間どおりに動かしているcomponentです。効果のentityに最初から付いています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
ふだんは、効果の`AbilityComponent`から`Cancel`を呼ぶだけです。始まりと終わりの`OnBeginUse`・`OnEndUse`は`<final>`なのでオーバーライドできません。決まった時刻に自分のコードを動かすには、[fort_ability_point](../fort_ability_point/README.md)か[fort_ability_span](../fort_ability_span/README.md)を要素に加えます。

## 動きと注意点
オーバーライドできるのは`CanCancel`と`OnReceive`です。`CanCancel`を失敗させると取り消しを断れます。派生クラスを付けた能力では、`SendDown`で`OnReceive`、`Cancel`で`CanCancel`が呼ばれました（v44.00）。

最初から付いている方を外さずに派生クラスを足しても、使われるのは元の方です。差し替え方は[ability_effect](../../UnrealEngine/ability_effect/README.md)を見てください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability_effect_component<native><public> := class(ability_effect_component):
    OnBeginUse<override><native><final>()<transacts>:void

    OnEndUse<override><native><final>(Reason:?cancel_reason)<transacts>:void

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBeginUse` | 使い始めにエンジンが呼びます。 |
| `OnEndUse` | 終わりにエンジンが呼びます。 |
| `CanCancel` | 取り消してよければ成功させます。 |
| `OnReceive` | 効果のentityに届いたscene eventを受け取ります。 |
