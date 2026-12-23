# physics_object_base_device

> 要約: ボルダーや木など、物理ベースのゲームプレイ要素の基底クラス。`prop_spawner_base_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for various physics-based gameplay elements (e.g. boulders/trees).
physics_object_base_device<public> := class<abstract><epic_internal>(prop_spawner_base_device):
```

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
