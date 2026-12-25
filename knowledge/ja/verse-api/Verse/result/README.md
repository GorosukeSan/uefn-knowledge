# result

> 要約: うまくいったときの値か、だめだったときの理由の、どちらか1つを持って返る型です。`result(成功の型, 理由の型)`と書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
失敗した理由を呼んだ側へ伝えたいときに使います。`<decides>`の関数は失敗したことしか伝えられず、`logic`では理由も値も渡せません。

| 返したい物 | 向いている形 |
| --- | --- |
| できたかどうかだけ | `<decides>` |
| 値があるか無いか | `?型` |
| 値か、だめだった理由 | `result` |

digestのAPIにも、これを返す関数があります。受け取り方は自作の物と同じです。

## 使い方
返す側は`MakeSuccess`か`MakeError`で作り、受ける側は`GetSuccess[]`で成功の値を取り出します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

upgrade_error<public> := enum:
    NotEnoughCoins
    AlreadyMax

upgrade_component<public> := class<final_super>(component):
    @editable
    MaxLevel:int = 5

    var Level:int = 1
    var Coins:int = 30

    # 成功なら新しいレベル、だめなら理由を返す
    Upgrade<public>(Price:int):result(int, upgrade_error) =
        if (Level >= MaxLevel):
            MakeError(upgrade_error.AlreadyMax)
        else if (Coins < Price):
            MakeError(upgrade_error.NotEnoughCoins)
        else:
            set Coins -= Price
            set Level += 1
            MakeSuccess(Level)

    OnUpgradePressed<public>():void =
        Outcome := Upgrade(10)
        if (NewLevel := Outcome.GetSuccess[]):
            Print("level {NewLevel}")
        else if (Reason := Outcome.GetError[]):
            case (Reason):
                upgrade_error.NotEnoughCoins => Print("not enough coins")
                upgrade_error.AlreadyMax => Print("already at the highest level")
```

成功の値と理由は、必ずどちらか片方だけが取り出せます。先に`GetSuccess[]`を試し、だめなら`GetError[]`を読む、と並べると、そのまま文章のように読めます。

## 動きと注意点
関数の呼び出しは、`if`の条件の外に出しておきます。`<decides>`と違って、`result`でエラーを返しても、関数の中で変えた変数は元に戻りません。書き換えるのは、条件を全部確かめたあとにします。

アップロードのバージョンがv38.00以降の島で使えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Implemented by classes that provide a result for an operation, which can fail or be successful
result<native><public>(success_type:type, error_type:type) := interface<computes><internal>:
    (/Verse.org/Verse/result:)Verse_result_Variance<private>():tuple(success_type, error_type) = external {}

    # Returns the success data of the specified type.
    GetSuccess<native_callable><public>()<computes><decides>:success_type

    # Returns the error data of the specified type.
    GetError<native_callable><public>()<computes><decides>:error_type
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetSuccess` | 成功の値を返します。エラーなら失敗します |
| `GetError` | 理由を返します。成功なら失敗します |

## 関連
- [成否と理由の返し方](../../../uefn/01_VerseLanguage/OutcomeTypes.md)
