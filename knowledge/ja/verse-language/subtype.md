# subtype（型を値として持つ型）

> 要約: 「この型の派生クラスのどれか」を値として持ちたいときに、4種類の型のどれを使えばいいかを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

weapon := class<abstract><castable>:
    Name():string

blade := class<concrete>(weapon):
    Name<override>():string =
        "blade"

# T は class のフィールドにする。関数の引数では T{} を書けない
weapon_maker := class:
    T:concrete_subtype(weapon)
    Make()<transacts>:weapon = T{}

Matches(T:castable_subtype(weapon), W:weapon)<decides><transacts>:void =
    T[W]
```

`weapon_maker`は、どの武器を作るかを型の値`T`で持っています。`T`に`blade`を入れておけば、Makeで`blade`が作られます。

Matchesの方は、渡された`W`が`T`かどうかをキャストで確かめる関数です。`T[W]`は、実際の型が`T`のときだけ成功します。

## 4つの違い
```verse
# 断片
T:subtype(base)
T:castable_subtype(base)
T:concrete_subtype(base)
T:castable_concrete_subtype(base)
```

| 型 | `T[X]`でキャスト | `T{}`で作る | 制約 |
|---|---|---|---|
| `subtype(base)` | 不可 | 不可（V3545） | 派生でない型はV3509 |
| `castable_subtype(base)` | 可 | 未確認 | `<castable>`の無い型はV3509 |
| `concrete_subtype(base)` | 未確認 | 可 | `<abstract>`、既定値の無いフィールドがあるclassはV3509 |
| `castable_concrete_subtype(base)` | 可 | 可 | 上の両方 |

キャストしたいのか、値を作りたいのか、その両方なのかで選んであげましょう。丸かっこで書くので、`subtype[a]`と書くとV3511になります。

## T{}で作れる条件

`T{}`を作れるのは、`T`がclassのフィールドのときだけです。関数の引数で受けると、型チェッカーは通りますが、UEFNのビルドではV3545になります。

入れるclassには`<concrete>`が必要です。無いと、全フィールドに既定値があってもUEFNのビルドではV3509になります（型チェッカーは通します）。

また、`T{}`ではフィールドを指定できません（V3552）。

## 型の値の扱い

interfaceを実装したclassは`subtype(i)`に渡せます。`subtype(comparable)`はintも受け取ってくれます。

型の値どうしは`=`で比べられず、mapのキーにもできません（V3509）。それと、`@editable`に`castable_subtype`は使えないので注意してください（V3604）。

## よくある間違い

`subtype`の値で`T{}`を作ろうとすると、V3545になります。作りたい場合は`concrete_subtype`です。

また、`subtype`の値`T`を使って、`any`の値を`T[X]`でキャストすることもできません（V3509）。

## 関連
- [type](type.md) / [class](class.md) / [interface](interface.md) / [castable](castable.md) / [concrete](concrete.md)
- [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
