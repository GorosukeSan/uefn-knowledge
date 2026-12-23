# GameplayAbilities（GAS）: アビリティ・効果・属性（UE6）

> 要約: アビリティが発動したまま終わらない、クールダウンが効かない、というGASのはまり所と、最小の流れを紹介します。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

## 何をするものか

| 部品 | 役割 |
|---|---|
| AbilitySystemComponent（ASC） | 窓口。アビリティの付与と発動、効果の適用、タグ、属性を持つ |
| GameplayAbility | 何をするか。発動条件、コスト、クールダウン |
| GameplayEffect（GE） | 属性とタグを元に戻せる形で変えるデータ |
| AttributeSet | floatの属性（BaseValueとCurrentValue） |
| GameplayCue | 見た目と音。`GameplayCue.*`タグで呼ぶ |
| AbilityTask | アビリティ内の非同期処理（待ち、モンタージュ、移動） |

プラグインは正式版で、既定は無効です（依存で有効になっていることがあります）。

## 使い方

### 最小の流れ

1. サーバーで`GiveAbility`で付与します。
2. `TryActivateAbility`（またはタグ指定の版）で発動します。
3. `ActivateAbility`の中で必ず`CommitAbility`を呼び、終わったら`EndAbility`を呼びます。

```cpp
void UMyDashAbility::ActivateAbility(const FGameplayAbilitySpecHandle Handle,
    const FGameplayAbilityActorInfo* ActorInfo,
    const FGameplayAbilityActivationInfo ActivationInfo,
    const FGameplayEventData* TriggerEventData)
{
    // コストとクールダウンを確定できたかを覚え、EndAbility の出口を 1 か所にする
    const bool bPaid = CommitAbility(Handle, ActorInfo, ActivationInfo);
    if (bPaid)
    {
        // ここで移動などを始める
    }
    const bool bReplicate = true;
    EndAbility(Handle, ActorInfo, ActivationInfo, bReplicate, /*bWasCancelled=*/ !bPaid);
}
```

`CommitAbility`を呼んだところで、コストとクールダウンが掛かります。失敗した場合も`EndAbility`で抜けるように、この例では出口を1か所にまとめています。このコードは試して確認していません。

もし`CommitAbility`と`EndAbility`を呼ばないと、コストも掛からず、発動したまま残ってしまいます。

プレイヤーのASCは、死亡で消えるPawnではなく、PlayerStateに置くのが勧められています。`InitAbilityActorInfo`で、所有者と見た目のアクターを結びます。

### GameplayEffectの作り方

持続時間は、`Instant`（BaseValueを変える）、`HasDuration`、`Infinite`の3つから選びます。加算の方法は`AddBase`、`MultiplyAdditive`（足してから掛ける。10%と30%で40%）、`MultiplyCompound`、`AddFinal`、`Override`です。

値は固定値・カーブ、属性依存、計算クラス、`SetByCaller`（タグで後から渡す）から選べます。スタックは`AggregateBySource` / `AggregateByTarget`と上限で指定しますが、Instantには効きません。

タグの付与・要件・免疫・追加効果は、GEコンポーネントを足して設定します。古いプロパティに書いても効かないので注意してください。

Pythonでコンポーネントを足すには、クラスを`load_class`で読み、GEのCDOを`outer`にして`new_object`して、`ge_components`に入れます。新しいGEの旧プロパティに書いても、保存で空に戻ります。

### クールダウンとコスト

クールダウンは`HasDuration`のGEを指定し、**必ずタグを付与してください**（例`Cooldown.Dash`）。判定は、そのタグがあるかどうかだけです。

コストはInstantのGEです。適用後に属性が負になる場合は、発動に失敗します。

### MCPツール

ExperimentalのGASToolsetsを有効にすると、実行中アクターの属性・効果・タグを確認できます。AttributeSetの列挙、アビリティBPとGameplayCueの作成、Cueタグの追加もできます。

GEを作るツールはありません。書き込み系は、ユーザーの許可を得て呼ぶ前提です。

## 仕組み

| 複製モード | 内容 |
|---|---|
| `Full` | 既定 |
| `Mixed` | 所有者に完全、他はタグとCueのみ。プレイヤー向け |
| `Minimal` | AI向け。所有者のあるASCでは使わない |

予測が有効なのは、発動の最初の呼び出しの中だけです。GEの適用、タグ、属性のModifier、Cue、モンタージュは予測されます。Execution、GEの除去、周期効果、メタ属性は予測されません。

ダメージのような一時値は、複製しないメタ属性に入れて`PostGameplayEffectExecute`で本当の属性に反映します。`PreAttributeChange`のクランプはBaseを直さないので、Execute後にも丸めてください。

5.5以降、`NonInstanced`とアビリティのReplicated変数は非推奨なので、代わりにReliable RPCなどを使います。5.7〜5.9で、ハンドルの作り方やタグの複製の指定などのAPIが変わりました。

## 落とし穴

InstancingPolicyの既定は`InstancedPerExecution`です。扱いやすいのは`InstancedPerActor`の方ですが、変数が残るのでEndAbilityで戻してあげましょう。

空のBlueprintアビリティは、`CommitAbility`も`EndAbility`も呼ばれないので、発動したまま残ります。

PythonでBlueprintのCDOを書き換えたら、再コンパイルしてください。再コンパイルしないで試すと、インスタンスは古い値で作られました。`FGameplayModifierInfo`の項目は`set_editor_property`で書けないので、`import_text`を使います。

InstantのGEのハンドルは、`IsValid()`がfalseになります。成功したかは`WasSuccessfullyApplied()`で見てください。追加効果には、SetByCallerが既定で引き継がれません（`bOnApplicationCopyDataFromOriginalSpec`）。

Cueの開始処理は、OnBecomeRelevant / OnCeaseRelevantに置きましょう。OnBurstは途中参加で抜けることがあります。

## 確認したこと
- エディタで確認（StandaloneのPIE）: GEの旧プロパティが保存で空に戻ること、コストで属性が負になると発動に失敗すること、GASToolsetsでできること。
- エディタで確認: 空のBlueprintアビリティが残ること、再コンパイルが必要なこと、`import_text`を使うこと。
- 未検証: ページ内のC++の例。
- 未確認: ネットワークの複製と予測。

## 関連

- [EnhancedInput](EnhancedInput.md)
- [Iris](Iris.md)
- [Niagara](Niagara.md)
