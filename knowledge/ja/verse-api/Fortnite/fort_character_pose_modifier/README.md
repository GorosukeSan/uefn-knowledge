# fort_character_pose_modifier

> 要約: 所有者のポーズを変えるモディファイア。アイテムが所有者の既定のアニメーション姿勢に影響でき、たとえばトーチを持つ姿勢にできる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`

## 宣言
```verse
# Owner poses let an item affect their owner's default animation stance.
# For example, to make a character hold an item like a torch, or a 2-handed weapon.
fort_character_pose_modifier<native><public> := class<abstract><epic_internal>:
```

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
