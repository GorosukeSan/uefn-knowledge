# fort_template_ability_effect_component

> 要約: テンプレートのアビリティ効果用コンポーネント。`ability_effect_component` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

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
| 関数 | digest の説明 |
| --- | --- |
| `OnBeginUse` | アビリティ効果の使用開始時に呼ばれるオーバーライド（`<final>`）。 |
| `OnEndUse` | アビリティ効果の使用終了時に呼ばれるオーバーライド（`<final>`）。終了理由を`?cancel_reason`で受け取る。 |
| [CanCancel](CanCancel.md) |  |
| [OnReceive](OnReceive.md) |  |
