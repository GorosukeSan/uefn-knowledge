# fort_weighted_target_entity

> 要約: カメラに収めたいentityと、その重みの組です。重みの大きい相手ほど、画面の中心を引き寄せます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
[fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md)の`WeightedTargets`に並べます。2人の対戦を両方映すなら同じ重みで2つ、主役を優先するなら主役の重みを大きくします。

```verse
array:
    fort_weighted_target_entity{Entity := Boss, Weight := 2.0}
    fort_weighted_target_entity{Entity := Body, Weight := 1.0}
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A target entity paired with the weight it contributes to a framing calculation.
fort_weighted_target_entity<native><public> := struct<concrete>:
    @editable
    Entity<native><public>:entity = external {}

    @editable
    Weight<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Entity` | `entity` | 映したい相手。 |
| `Weight` | `float` | 構図の計算での重み。 |
