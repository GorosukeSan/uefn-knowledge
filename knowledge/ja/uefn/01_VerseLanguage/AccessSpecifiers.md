# アクセス指定子（既定は internal・読み書きの分離・経路全体の可視性）

> 要約: 別のモジュールから呼ぶとエラーになるときや、外から勝手に書き換えられたくないフィールドがあるときに読む、公開範囲の決め方を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 6 を除く）

指定子ごとのページ: [public](../../verse-language/public.md) / [internal](../../verse-language/internal.md) / [protected](../../verse-language/protected.md) / [private](../../verse-language/private.md) / [scoped](../../verse-language/scoped.md)

## つまずきやすいところ

`<public>`を付け忘れると、書いた側ではなく使う側でエラーになります。そのため、原因に気づきにくいです。メンバーをpublicにしていても、それを含むモジュールがinternalのままだと外から使えません。

逆に、varをそのまま公開すると外から自由に書き換えられます。「所持金はマイナスにならない」のような決まりが、簡単に壊れてしまいます。

## 公開範囲の決め方

### 1. 既定はinternal

指定子を書かなかったものは、クラスのメンバーも含めてinternal（同じモジュール内だけ）になります。privateではありません。他のモジュールから使うものには、`<public>`を付けてあげましょう。

指定子なしのものを外から使うとエラーになります。番号はv44.10の型チェッカーでは「Invalid access」の3593ですが、3506「Unknown identifier」とする記録もあります。こちらはUEFNのビルドでは確かめていません。

classの`<private>`や`<protected>`を外から使った場合も、「Invalid access of private / protected data」（3593）になります。

### 2. 読み取りと書き込みを分ける

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# 経路上のモジュールにも <public> を付ける（3）
economy<public> := module:
    # 外からは読めるが書けないフィールド。書き込みは Deposit / TrySpend の入口だけ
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
        # set Wallet.Balance -= Price は書けない（型エラー）。公開した入口を呼ぶ
        if (Wallet.TrySpend[Price]):
            Refresh()
```

walletのBalanceは、`var<private> Balance<public>`と書いてあります。これで「外から読めるけれど書けない」フィールドになります。wallet_hud側では所持金を表示できますが、直接引き算することはできません。お金を減らしたいときは、TrySpendという公開した入口を呼びます。

書き込みの範囲は、読み取りの範囲以下にしないといけません。外から読みたいだけなのに`var X<public>`にすると、書き換えまで許してしまいます。外に見せる値であとから変わるものは、基本的にこの形にしておきましょう。`var<protected> X<public>`や`var<internal> X<public>`といった組み合わせは、v43.00の標準APIのdigestでも使われています。

### 3. 経路のすべてが見える必要がある

`Game.Systems.MaxPlayers`を外から使いたい場合は、Systemsモジュールにも`<public>`が必要です。メンバーにだけ付けて、モジュールに付け忘れないようにしてください。

アセットフォルダのモジュールを公開宣言するときも同じで、親から子まで全部の段に付けます（[NameResolutionAndModules](NameResolutionAndModules.md)の4）。

### 4. 使える場所・付けられる指定子

`<protected>`と`<private>`が意味を持つのは、クラスやinterfaceの中だけです。モジュール直下の定義にprotectedを付けるとエラーになります。

型エイリアスに付けられるのは`<public>`と`<internal>`だけです。また、internalの型をpublicなエイリアスにすることはできません。

特定のモジュールにだけ公開する`<scoped{...}>`や、getter / setterアクセサもあります。ただ、UEFNのユーザーコードで使えるかはまだ確認していません。

### 5. 公開範囲は狭く始める

公開範囲は、後から広げることはできても狭めることはできません。publicをprivateに変えると互換性が壊れます。まずはinternalで作って、形が固まってからpublicにするのがオススメです（[PublishCompatibilityRules](PublishCompatibilityRules.md)）。

### 6. `class<unique><internal>`はコンストラクターだけ内部にする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# ライブラリ側のモジュール
tasks<public> := module:
    # 型は外から見える（戻り値・引数・フィールドの型に使える）が、外から task_runner{} で作れない
    task_runner<public> := class<unique><internal>:
        Owner<public>:entity          # フィールドはコンストラクターより狭くできない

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

このとき、フィールドの公開範囲はコンストラクターより狭くできません。`class<internal>`のフィールドに`<private>`を付けると、3593の「Data member … less accessible than the constructor」が出ます。ただし、既定値のあるフィールドなら狭くできます。

読み取りだけ公開したい場合は、`var<private> X<public>`ではなく`var<internal> X<public>`のように、コンストラクター以上の範囲にしてあげてください。

ちなみに、`<internal>`のメンバーは同じSystemモジュールのKitサブモジュール（サブフォルダ）からも見えます。System内の補助関数や内部イベントは`<internal>`で大丈夫で、Kitのために`<public>`にする必要はありません。

## 確認したこと
- 公式ドキュメントで確認: 節1から節5の決まり。
- ビルドで確認（v44.10）: classの`<private>` / `<protected>`を外から使うと3593になること、既定値のあるフィールドならコンストラクターより狭くできること。
- 要確認: 指定子なし（internal）を外から使ったときのエラー番号（3593か3506か）。
- 片側だけ確認: 節6の書き方。v43.00のdigestに対して外部の型チェッカーで確認しただけで、UEFNのビルドでは確認していません。
- 未検証（v43.00時点）: `<scoped{...}>`とgetter / setterアクセサがユーザーコードで使えるかどうか。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [PublishCompatibilityRules](PublishCompatibilityRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
