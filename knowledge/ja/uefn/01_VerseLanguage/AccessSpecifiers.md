# アクセス指定子（デフォルトは internal・読み書きの分離・途中のモジュールの公開）

> 要約: 別のモジュールから呼ぶとエラーになるときや、外から勝手に書き換えられたくないフィールドがあるときに読む、公開範囲の決め方を紹介します。
> 対象: UEFN v43.00

指定子ごとのページ: [public](../../verse-language/public.md) / [internal](../../verse-language/internal.md) / [protected](../../verse-language/protected.md) / [private](../../verse-language/private.md) / [scoped](../../verse-language/scoped.md)

## つまずきやすいところ

`<public>`を付け忘れると、書いた側ではなく使う側でエラーになります。そのため、原因に気づきにくいです。メンバーをpublicにしていても、それを含むモジュールがinternalのままだと外から使えません。

逆に、varをそのまま公開すると外から自由に書き換えられます。「所持金はマイナスにならない」のような決まりが、簡単に壊れてしまいます。

## 公開範囲の決め方

### 1. デフォルトはinternal

指定子を書かなかったものは、クラスのメンバーも含めてinternal（同じモジュール内だけ）になります。privateではありません。他のモジュールから使うものには、`<public>`を付けてあげましょう。例外はstructのフィールドとenumの値で、何も書かなくても、structやenumが見える所ならどこからでも使えます。

指定子なしのものを外から使うと、v44.10の型チェッカーでは3593の「Invalid access of internal data」になります。

classの`<private>`や`<protected>`を外から使った場合も、「Invalid access of private / protected data」（3593）になります。

### 2. 読み取りと書き込みを分ける

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 途中のモジュールにも <public> を付ける（3）
economy<public> := module:
    # 外からは読めるが書けないフィールド。書き込めるのは Deposit / TrySpend からだけ
    wallet<public> := class:
        var<private> Balance<public>:int = 0

        Deposit<public>(Amount:int)<transacts>:void =
            set Balance += Amount

        TrySpend<public>(Amount:int)<decides><transacts>:void =
            Amount <= Balance
            set Balance -= Amount

# 別のモジュールの class。HUD を更新する処理から Refresh、購入の処理から Buy を呼ぶ
wallet_hud<public> := class:
    Wallet<public>:economy.wallet = economy.wallet{}

    Refresh<public>():void =
        Print("所持金 {Wallet.Balance}")   # 読むことはできる

    Buy<public>(Price:int):void =
        # set Wallet.Balance -= Price は書けない（型エラー）。公開した関数を呼ぶ
        if (Wallet.TrySpend[Price]):
            Refresh()
```

walletのBalanceは、`var<private> Balance<public>`と書いてあります。これで「外から読めるけれど書けない」フィールドになります。wallet_hud側では所持金を表示できますが、直接引き算することはできません。お金を減らしたいときは、公開してあるTrySpendを呼びます。

書き込みの範囲は、読み取りの範囲以下にします。`var<public> X<internal>`のように広くしても型チェックは通りますが、読めない所からは書き換えもできません（3593）。外から読みたいだけなのに`var X<public>`にすると、書き換えまで許してしまいます。外に見せる値であとから変わるものは、基本的にこの形にしておきましょう。`var<protected> X<public>`や`var<internal> X<public>`といった組み合わせは、v43.00の標準APIのdigestでも使われています。

### 3. 途中のモジュールもすべて公開する

`Game.Systems.MaxPlayers`を外から使いたい場合は、Systemsモジュールにも`<public>`が必要です。メンバーにだけ付けて、モジュールに付け忘れないようにしてください。

アセットフォルダのモジュールを公開宣言するときも同じで、親から子まで、途中のモジュールすべてに付けます（[名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)の4）。

### 4. 使える場所・付けられる指定子

`<protected>`と`<private>`を付けられるのは、クラスやinterfaceのメンバーです。モジュール直下の定義に付けるとエラーになります。ただし、`c := class<protected>:`のように、クラスを作れる範囲をprotectedにすることはできます。

型エイリアスに付けられるのは`<public>`、`<internal>`、`<scoped{...}>`です。また、internalの型をpublicなエイリアスにすることはできません。

特定のモジュールにだけ公開したい場合は、`<scoped{M1, M2}>`のように書きます。v44.10の型チェッカーでは、自分で作ったモジュールにも使えて、書いていないモジュールから触ると3593になります。

### 5. 公開範囲は狭く始める

公開範囲は、後から広げることはできても狭めることはできません。publicをprivateに変えると互換性が壊れます。まずはinternalで作って、形が固まってからpublicにするのがオススメです（[公開後の互換性の規則](PublishCompatibilityRules.md)）。

### 6. `class<unique><internal>`はコンストラクターだけをinternalにする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# ライブラリ側のモジュール
tasks<public> := module:
    # 型は外から見える（戻り値・引数・フィールドの型に使える）が、外から task_runner{} で作れない
    task_runner<public> := class<unique><internal>:
        Owner<public>:entity          # デフォルト値の無いフィールドは、コンストラクターより狭くできない

        Run<public>()<suspends>:void =
            Sleep(1.0)

    # 生成はライブラリ側の関数だけが行う
    StartRunner<public>(Owner:entity):task_runner =
        task_runner{Owner := Owner}

# 利用者側の component。シミュレーションが始まると、ライブラリの関数で受け取って使う
task_user_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Runner := tasks.StartRunner(Entity)   # 型として受け取れる
        Runner.Run()
```

task_runnerは型としては外に見えるので、戻り値や引数の型に使えます。でも、利用者が`task_runner{}`と書いて作ることはできません。作るのはライブラリ側のStartRunnerだけです。「実行時にだけライブラリ側が用意するクラス」に向いています。

このとき、デフォルト値の無いフィールドの公開範囲は、コンストラクターより狭くできません。`class<internal>`に`X<private>:int`と書くと、3593の「Data member … less accessible than the constructor」が出ます。作る側が値を渡せないからです。`X<private>:int = 0`のように、デフォルト値があれば通ります。

比べられるのは読み取りの範囲だけです。`var<private> X<public>:int`なら、デフォルト値が無くても通ります。`task_runner{X := 1}`と最初の値を渡せて、後から書き換えられるのはclassの中だけです。

ちなみに、`<internal>`のメンバーは、同じモジュールの中にあるサブモジュール（サブフォルダ）からも見えます。モジュールの中だけで使う補助関数やイベントは`<internal>`で大丈夫で、サブモジュールのために`<public>`にする必要はありません。

## 関連
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
- [公開後の互換性の規則](PublishCompatibilityRules.md)
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
