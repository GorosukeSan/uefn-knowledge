# MVVM（UMG Viewmodel）: UI の値をバインドで同期する

> 要約: UE6のUMG Viewmodelで「UIが最初の1回しか更新されない」「無効にしたはずのbindingが動く」と困る人向けに、作り方とハマりどころをまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

UMG Viewmodelプラグイン（ModelViewViewModel）は、ViewModelの値とWidgetをバインディングでつなぐ仕組みです。値を持つのは`UMVVMViewModelBase`を派生したViewModelで、FieldNotify付きの値が変わると通知します。各UserWidgetに付くView（`UMVVMView`）が、その通知を受けてバインディングと条件を実行します。

プラグインはBetaで、既定では無効です。ただ、既定で有効なMetaSoundが依存しているので、プロジェクトファイルに書かなくても有効になっていました。

バインディングはWidget BlueprintのView Bindingsパネルで作り、コンパイル結果は全インスタンスで共有されます。バインディング元は、`INotifyFieldValueChanged`を実装していれば、Widget以外のどのクラスでも大丈夫です。

## 1. ViewModelを作る

```cpp
// 利用側の例（未検証）: HP バー用の ViewModel
UCLASS(BlueprintType)
class UHealthViewModel : public UMVVMViewModelBase
{
    GENERATED_BODY()
public:
    void SetCurrentHP(float Value)
    {
        if (UE_MVVM_SET_PROPERTY_VALUE(CurrentHP, Value))
        {
            // getter は自動で再評価されないので、自分で通知する
            UE_MVVM_BROADCAST_FIELD_VALUE_CHANGED(GetPercent);
        }
    }

    UFUNCTION(BlueprintPure, FieldNotify)
    float GetPercent() const { return CurrentHP / 100.f; }

private:
    UPROPERTY(BlueprintReadOnly, FieldNotify, meta = (AllowPrivateAccess))
    float CurrentHP = 100.f;
};
```

HPバー用のViewModelを、C++で作る例です（未検証）。Build.csに`ModelViewViewModel`と`FieldNotification`を足して使います。`UE_MVVM_SET_PROPERTY_VALUE`は、値が違うときだけ代入して通知してくれます。

ここで大事なのが`GetPercent`です。getterは自動で再評価されないので、元の値のセッターから、getterの名前で通知してあげます。

Blueprintで作る場合は、`MVVMViewModelBase`を親にして、通知したい変数にFieldNotifyを付けます。あとは変数のSetノードで自動的に通知されます。

バインディングのソースにできる関数は、const・引数なし・戻り値ありのものです。書き込み先にできるのは、constでもPureでもない、引数1つの関数です。

## 2. WidgetにViewModelを足して渡し方を決める

Viewmodelsパネルで追加して、Creation Typeを選びます。

| 渡し方 | 使う場面 |
|---|---|
| Manual | 実行時にコードから`SetViewModel`で渡す |
| CreateInstance | Widgetごとに新しいVMを作る。Widgetを作り直すと状態は消える |
| GlobalViewModelCollection | 複数のWidgetで同じVMを共有する。GameInstance単位で、レベル移動でも残る |
| Context | 親子のWidgetで1つのVMを共有する |

Manual以外で後から差し替えたい場合は、「Create Public Setter」を有効にします。これが無効だと`SetViewModel`が失敗します。実行時は、Viewの`SetViewModel(名前, VM)`か、生成される`Set<VM 名>`で渡します。

## 3. バインディングを作る

| モード | 向き | 補足 |
|---|---|---|
| OneTimeToDestination | VM → Widget | 初期化時とVMの再セット時だけ |
| OneWayToDestination（既定） | VM → Widget | 通知のたびに実行 |
| TwoWay | 両方向 | 変換関数は使えない |
| OneWayToSource | Widget → VM | 初期化時には実行されない |

型が合わないときは変換関数を使います。Widget Blueprintの中の関数なら**PureかつConst**、外に置くなら`BlueprintFunctionLibrary`のstaticなPure関数にします。作ったあとはBlueprintをコンパイルしないと、一覧に出てきません。

floatとdouble、整数どうし、`FLinearColor`と`FSlateColor`は、変換関数なしでつながります。ボタンのOnClickedなどは、イベントバインディングでVMの関数へつなげます。等しい、より大きい、範囲内などを比べて関数を呼ぶ、条件バインディングもあります。

## 4. いつ実行されるのか

| 実行モード | 動き |
|---|---|
| Immediate | 値が変わった瞬間に実行 |
| Delayed | フレームの終わりにまとめて実行 |
| Tick | 値の変化に関係なく毎フレーム実行 |
| Auto（既定） | 複数の値から発火するbindingはDelayed、それ以外はImmediate |

DelayedやAutoはフレーム末に反映されます。同じフレーム内で反映済みと考えて処理を書くと、失敗する可能性があります。

既定値はCVarの`MVVM.DefaultExecutionMode`で、読み取り専用なので変えるには再起動が必要です。bindingごとの上書きもできます。

## 5. 配列を一覧に出す

ListViewの場合は、エントリWidgetに項目のVMをManualで足します。親のほうでListViewのViewmodel拡張にそのクラスを指定して、`SetListItems`にVMの配列をバインドします。配列の中身を足し引きしたときは、自分で通知してください。

## 6. PythonとAIツールから組む

MVVMToolset（Experimental、エディタ専用、既定で無効）を有効にすると、VMの作成、FieldNotify付き変数の追加、binding・イベント・条件の作成を、AIツールとPythonから実行できます。書き込み系の多くはPIE中は使えません。

素のPythonでも、VMのBlueprint作成、bindingの追加、PIE中の`set_view_model`はできます。`MVVMEditorSubsystem.add_view_model`も使えますが、Creation TypeはManualになります。

ただし、Blueprint変数へのFieldNotifyの付与は素のPythonではできません。MVVMToolsetの`add_view_model_property`を使います。

## 更新されないときに見る所

セッターが「この値が変わった」と通知すると、Viewは購読しているフィールドに紐づくbindingと条件を実行します。`A.B.Value`のような長いパスは、途中のオブジェクトが入れ替わると評価し直されます。`SetViewModel`した瞬間には、そのVMの全bindingがすぐ動きます。

1回しか更新されない場合は、**FieldNotifyの付け忘れ**を疑いましょう。コンパイルは通ってInfoメッセージが出るだけなので、気づきにくいです。FieldNotifyの無い変数は通知を送っても届きませんが、`ExecuteViewModelBindings`で全bindingを実行し直せば反映されます。

**同じインスタンスを再セットしても、bindingは動きません。** VMを使い回すときは、こちらも`ExecuteViewModelBindings`を呼びます。

Pythonの`set_editor_property`は通知しないので、自分で`broadcast_field_value_changed`を呼んでください。ちなみに、MVVMToolsetでintをTextに結ぶと、変換関数が自動で入りました。

## そのほかの落とし穴

**`bEnabled=false`にしたbindingも動きます。** 止めたい場合は`bCompile=false`にしてください。

グローバルVMは、クラスと名前の両方が完全一致しないと見つかりません。同じキーで追加しても置き換わらないので、削除してから追加します。`SetViewModelByClass`は、同じ型のVMが2つあると失敗します。

初期化の最中に来た通知は捨てられて、警告が出ます。また、PIE中にPythonでPIEのオブジェクトを書き換えると、PIE終了時にエディタが落ちることがあります。止める前に`unreal.ToolsetTestLibrary.reset_transaction_buffer()`を呼んでおきましょう。

調べるときは、CVarの`MVVM.LogViewCompiledResult`と`MVVM.LogInvalidBindingVerbose`、実行中のViewを見るデバッガが使えます。

## 確認したこと
- エディタで確認: 書かなくてもプラグインが有効だったこと、素のPythonでできること、PIEでの通知と再実行の挙動。
- エディタで確認: 同じインスタンスの再セット、`bEnabled=false`、PIE終了時にエディタが落ちること。
- 未検証: C++のViewModelの例。
- ソースで確認: 上に挙げていない内容。

## 関連
- [CommonUI](CommonUI.md)
- [StateTree](StateTree.md)
