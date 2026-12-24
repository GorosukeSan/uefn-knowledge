# Verse.ToDiagnostic

> 要約: どんな値でも、ログに出せる形（[diagnostic](../diagnostic/README.md)）にします。デバッグ用です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
`"{Value}"`で文字列にできるのは、数値など一部の型だけです。`entity`や`struct`、配列の中身を見たいときにこれを使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# entity に付いている component を、本当の型名で一覧にする
PrintComponents(Target:entity):void =
    for (Item : Target.GetComponents()):
        Print("component: " + ToDiagnostic(Item))
```

`entity`や`component`は、型名とレベルの中の場所が出ます。`component`型の変数に入っている物が、実際にはどの派生クラスなのかも分かります（v44.10）。

## 動きと注意点
- できた値はログに出すためだけの物で、`string`には戻せません。中身で条件を分けることもできません。
- 配列とtupleは同じ見た目になります。`array{1, 2}`も`(1, 2)`も`(1, 2)`と出ます（v44.10）。

## 宣言
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads><predicts>:diagnostic
```

## 関連
- [diagnostic](../diagnostic/README.md)
