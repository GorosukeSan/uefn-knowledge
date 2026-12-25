# subtype（型を値として持つ型）

> 要約: 「この型の派生クラスのどれか」を値として持ちたいときに、4種類の型のどれを使えばいいかを紹介します。
> 対象: UEFN v44.10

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

Matchesの方は、渡された`W`が`T`かどうかをキャストで確かめる関数です。`T[W]`は、実際の型が`T`か、その子のときに成功します。`T`が`blade`なら、`blade`を継承した`long_blade`でも成功し、`weapon`の別の子なら失敗します。

## 4つの違い
```verse
T:subtype(base)
T:castable_subtype(base)
T:concrete_subtype(base)
T:castable_concrete_subtype(base)
```

| 型 | `T[X]`でキャスト | `T{}`で作る | 渡せる型 |
|---|---|---|---|
| `subtype(base)` | 可（※） | 不可（V3545） | `base`か、その派生なら何でも |
| `castable_subtype(base)` | 可 | 不可（V3545） | そのうち、`<castable>`の付いた型 |
| `concrete_subtype(base)` | 可（※） | 可 | そのうち、`<concrete>`の付いた型 |
| `castable_concrete_subtype(base)` | 可 | 可 | そのうち、両方の付いた型 |

渡せない型を渡すとV3509です。`<castable>`と`<concrete>`は子に引き継がれるので、親に付いていれば、子に書いていなくても渡せます。

※の2つは、今のUEFNでは通りますが、開発中のUE6のコンパイラではV3678になります。UE6では、`<castable>`の無いclassでも`castable_subtype(base)`に渡せるようになっています。キャストに使う引数は、今のうちから`castable_subtype`にしておくのがオススメです（[castable](castable.md)）。

キャストしたいのか、値を作りたいのか、その両方なのかで選んであげましょう。丸かっこで書くので、`subtype[a]`と書くとV3511になります。

## baseに書ける型

| 書いたもの | 結果 |
|---|---|
| `subtype(int)`、`subtype([]int)`、`subtype(any)` | 書けます |
| `castable_subtype(int)`、`concrete_subtype(int)` | V3509。classかinterfaceだけです |
| `castable_subtype(weapon)`で、`weapon`に`<castable>`が無い | 書けます。渡せるのは`<castable>`の付いた子だけです |
| `concrete_subtype(weapon)`で、`weapon`が`<abstract>` | 書けます。渡せるのは`<concrete>`の付いた子だけです |
| `concrete_subtype(box(int))`のような、型を決めたパラメトリックなclass | 書けます |

## 4つの間の受け渡し
制約の多い方から少ない方へは、そのまま渡せます。`castable_concrete_subtype(base)`の値は、残りの3つのどれにも渡せますし、`castable_subtype(base)`と`concrete_subtype(base)`は`subtype(base)`に渡せます。

逆に、`subtype(base)`で受けた値を`castable_subtype(base)`の引数に渡すと、`base`に`<castable>`が無ければV3509です。後で型判定に使う値は、受け取る所から`castable_subtype`にしておきましょう。

## T{}で作れる条件

`T{}`は、`weapon_maker`のように、`T`をclassのフィールドに持たせて使います。関数の引数で受けた`T`に直接書くと、V3545になります。`var`のフィールドの場合は、`K := T`と変数で受けてから`K{}`と書きます（直接`T{}`と書くとV3512）。

入れるclassには`<concrete>`が必要です。無いと、全フィールドにデフォルト値があってもV3509になります。

開発中のUE6のコンパイラでは、引数の`T{}`も、`<concrete>`の無いclassも通ります。

また、`T{}`ではフィールドを指定できません（V3552）。

## 型の値の扱い

interfaceを実装したclassは`subtype(i)`に渡せます。`subtype(comparable)`はintも受け取ってくれます。

配列`[]castable_subtype(weapon)`やoption`?subtype(weapon)`、`var`のフィールドにも入れられます。

型の値どうしは`=`で比べられず、mapのキーにもできません（V3509）。それと、`@editable`に`castable_subtype`は使えないので注意してください（V3604）。

## よくある間違い

`subtype`の値で`T{}`を作ろうとすると、V3545になります。作りたい場合は`concrete_subtype`です。

また、`any`や`comparable`の値を`T[X]`でキャストすることもできません（V3509）。4つのどれで受けた`T`でも同じで、`X`はclassかinterfaceの型でないといけません。

## 関連
- [type](type.md) / [class](class.md) / [interface](interface.md) / [castable](castable.md) / [concrete](concrete.md)
- [クラス・型の設計](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
