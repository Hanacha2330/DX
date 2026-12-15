// IT専門学校1年生向け DirectXMath かんたん計算辞典 & DirectX 基礎関数辞典
// Classic script (file:// 対応・ES Modules 非使用)
window.DX_DATA = window.DX_DATA || {};

window.DX_DATA.glossary = {
  "SIMD": {
    term: "SIMD",
    reading: "シムド (Single Instruction, Multiple Data)",
    short: "1回の命令で4つの数字 (x, y, z, w) をまとめて計算するCPUの高速化技術。",
    detail: "普通は x・y・z・w を1個ずつ4回に分けて計算しますが、SIMD は4個を1セットにして1回で計算します。DirectXMath が高速な理由はこの仕組みにあります。"
  },
  "XMVECTOR": {
    term: "XMVECTOR",
    reading: "エックスエムベクター",
    short: "DirectXMath で「計算するときだけ」使う4要素 (x, y, z, w) の高速ベクトル型。",
    detail: "CPUの計算用レジスタ（16バイト境界）に直接入る特別な型です。関数のローカル変数や引数で計算に使い、クラスや構造体に保存するときは XMFLOAT3 に変換します。"
  },
  "XMMATRIX": {
    term: "XMMATRIX",
    reading: "エックスエムマトリックス",
    short: "XMVECTOR を4行まとめた 4×4 行列の計算専用型。",
    detail: "キャラクターの移動・回転・拡大やカメラ・遠近感の変換に使います。XMVECTOR と同じく計算用なので、保存するときは XMFLOAT4X4 を使います。"
  },
  "XMFLOAT3": {
    term: "XMFLOAT3",
    reading: "エックスエムフロートスリー",
    short: "float x, y, z の3つを普通に持っている「保存用」の構造体。",
    detail: "プレイヤー座標や速度をクラス・構造体のメンバ変数として持つときは、XMVECTOR ではなく XMFLOAT3（または XMFLOAT2 / XMFLOAT4）を使います。計算する瞬間に XMLoadFloat3 で XMVECTOR へ読み込みます。"
  },
  "ポインタ": {
    term: "ポインタ",
    reading: "Pointer (* / &)",
    short: "データの本体ではなく「メモリ上の住所（アドレス）」を入れる変数。",
    detail: "DirectXMath の XMLoadFloat3(&pos) や DirectX の CreateBuffer(&desc, ...) でよく出てくる & は「この変数の住所を渡す」という意味です。大きなデータをコピーせずに渡せます。"
  },
  "参照": {
    term: "参照",
    reading: "Reference (&)",
    short: "既存の変数に「別名」を付けて、コピーせず直接やり取りするC++の仕組み。",
    detail: "引数に const XMFLOAT3& a のように書くと、コピーを作らずに中身を読み取れます（const が付いているので書き換えられず安全です）。"
  },
  "struct": {
    term: "struct",
    reading: "構造体 (ストラクト)",
    short: "x, y, z や色など、関連する変数を1つのまとまりにした型。",
    detail: "たとえば頂点1個ぶんの「位置(XMFLOAT3)＋色(XMFLOAT4)」を struct Vertex { ... }; のようにまとめておくと、DirectX に配列ごと渡せて便利です。"
  },
  "ComPtr": {
    term: "ComPtr",
    reading: "コムポインタ (Microsoft::WRL::ComPtr<T>)",
    short: "DirectX のオブジェクトを自動で後片付け（Release）してくれる便利なスマートポインタ。",
    detail: "DirectX のオブジェクトは使い終わったら必ず Release() を呼ぶルールですが、ComPtr を使えば変数が寿命を終えたときに自動で解放してくれます。#include <wrl/client.h> で使えます。"
  },
  "COM": {
    term: "COM",
    reading: "コム (Component Object Model)",
    short: "Windows や DirectX の部品を共通のルール（参照カウント）で管理する仕組み。",
    detail: "ID3D11Device や ID3D12Resource などはすべて COM オブジェクトです。使っている数を内部で数えていて、0 になると自動でメモリから消えます。"
  },
  "ラジアン": {
    term: "ラジアン",
    reading: "Radian (弧度法)",
    short: "360度ではなく「2π（約6.283）」を1周とするプログラム標準の角度単位。",
    detail: "私たちが普段使う「90度・180度」は度数法（Degree）ですが、DirectXMath や C++ の sin / cos はすべてラジアンを要求します。XMConvertToRadians(90.0f) で簡単に変換できます。"
  },
  "左手座標系": {
    term: "左手座標系",
    reading: "ひだりてざひょうけい (Left-Handed)",
    short: "右が +X、上が +Y、画面の奥が +Z になる DirectX 標準の3D空間の向き。",
    detail: "左手の親指を右(+X)、人差し指を上(+Y)に向けると、中指が奥(+Z)を向きます。DirectXMath のカメラ関数には末尾に LH（Left-Handed）が付きます。"
  },
  "単位ベクトル": {
    term: "単位ベクトル",
    reading: "Unit Vector (正規化済みベクトル)",
    short: "長さ（大きさ）がちょうど 1.0 の「向き」だけを表すベクトル。",
    detail: "斜めに移動するときそのまま足すと速くなってしまうため、XMVector3Normalize で長さ 1 に揃えてから移動スピードを掛けます。内積で角度を測るときも必須です。"
  },
  "内積": {
    term: "内積",
    reading: "ないせき (Dot Product)",
    short: "2つのベクトルが「どれくらい同じ向きを向いているか」を1つの数値で出す計算。",
    detail: "長さ1のベクトル同士の内積は cosθ になります。+1 なら真同じ向き、0 なら直角（90度）、-1 なら真反対です。敵の視野角判定や光の当たり具合に使います。"
  },
  "外積": {
    term: "外積",
    reading: "がいせき (Cross Product)",
    short: "2つのベクトル「両方に直角な新しいベクトル」を作り出す計算。",
    detail: "三角形の2辺から「面の向き（法線）」を求めたり、ターゲットが自分の右にあるか左にあるかを判定したりするときに使います。"
  },
  "行列": {
    term: "行列",
    reading: "ぎょうれつ (Matrix / 4×4)",
    short: "移動・回転・拡大などの座標変換を「掛け算1回」にまとめられる4×4の数値表。",
    detail: "ゲームでは「拡大 → 回転 → 移動」を1枚の行列に掛け合わせてまとめ（ワールド行列）、さらにカメラ・投影行列と掛けて3D座標を画面の位置へ変換します。"
  },
  "行列の転置": {
    term: "行列の転置",
    reading: "Transpose",
    short: "行列の「縦（列）」と「横（行）」を斜めに入れ替える操作。",
    detail: "C++ の DirectXMath と GPU の HLSL では行列のメモリ並び順の既定が異なることがあるため、定数バッファで送る前に XMMatrixTranspose で入れ替えるのが定番です。"
  },
  "クォータニオン": {
    term: "クォータニオン",
    reading: "Quaternion (四元数)",
    short: "3Dの回転を「回転軸＋角度」の4つの数字で表し、滑らかに補間できる仕組み。",
    detail: "X/Y/Z角のオイラー角で起こりやすいジンバルロック（回転軸が重なって回らなくなる現象）を防ぎ、任意の軸まわりの回転や滑らかな向き変更（Slerp）ができます。"
  },
  "スワップチェーン": {
    term: "スワップチェーン",
    reading: "Swap Chain (IDXGISwapChain)",
    short: "「裏の画用紙（描画中）」と「表の画面（表示中）」を一瞬で入れ替えてチラつきを防ぐ仕組み。",
    detail: "描いている途中の画面がそのまま映らないよう、裏（バックバッファ）に描き終えてから Present() で表（フロントバッファ）と切り替えます。"
  },
  "VRAM": {
    term: "VRAM",
    reading: "ブイラム (Video RAM)",
    short: "グラフィックボード（GPU）に付いている高速な専用メモリ。",
    detail: "ポリゴンの頂点データやテクスチャ画像は VRAM に置いておくと GPU が高速に読み出せます。"
  },
  "定数バッファ": {
    term: "定数バッファ",
    reading: "Constant Buffer (CBV)",
    short: "C++ からシェーダー（HLSL）へ「変換行列」や「色」などの共通データを送るメモリ。",
    detail: "毎フレーム動くキャラクターのワールド行列などを C++ で計算し、定数バッファに入れて GPU へ渡します。サイズは16バイト（DX12は256バイト）の倍数にします。"
  },
  "頂点バッファ": {
    term: "頂点バッファ",
    reading: "Vertex Buffer",
    short: "三角形や3Dモデルを作る「点（頂点）」の配列を GPU へ渡すためのバッファ。",
    detail: "頂点の座標 (x, y, z) や色、UV座標などの配列を VRAM に確保して入れます。"
  },
  "インデックスバッファ": {
    term: "インデックスバッファ",
    reading: "Index Buffer",
    short: "「どの頂点番号を順番につないで三角形にするか」の番号リスト。",
    detail: "四角形を2枚の三角形で作るとき、同じ頂点を2回書かずに「0, 1, 2, 0, 2, 3」のように番号だけで共有でき、メモリを節約できます。"
  },
  "ビューポート": {
    term: "ビューポート",
    reading: "Viewport",
    short: "ウィンドウの中で「実際に絵を描く領域（左上座標・幅・高さ）」の指定。",
    detail: "たとえば 1280×720 のウィンドウ全体や、2人対戦の画面分割で左半分だけ描く範囲を指定します。設定を忘れると何も映りません。"
  },
  "HLSL": {
    term: "HLSL",
    reading: "エイチエルエスエル (High-Level Shading Language)",
    short: "GPU 上で動くプログラム（シェーダー）を書くための DirectX 用言語。",
    detail: "C言語に似た文法で、頂点の位置を変換したりピクセルの色を塗ったりします。DirectXMath で作った行列を受け取って計算します。"
  }
};

window.DX_DATA.functions = [
  // =========================================================================
  // 1. DirectXMath: 型と変換（基本）
  // =========================================================================
  {
    id: "dxmath-load-store",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMFLOAT3 / XMVECTOR / XMLoadFloat3 / XMStoreFloat3（保存と計算の使い分け）",
    signature: "XMVECTOR XMLoadFloat3(const XMFLOAT3* pSource)\nvoid XMStoreFloat3(XMFLOAT3* pDestination, FXMVECTOR V)",
    keywords: ["XMFLOAT3", "XMVECTOR", "XMLoadFloat3", "XMStoreFloat3", "Load", "Store", "型変換", "座標保存", "基本", "ポインタ"],
    oneLiner: "普段は XMFLOAT3 に保存しておき、計算するときだけ XMLoadFloat3 で XMVECTOR に読み込んで、終わったら XMStoreFloat3 で戻します。",
    formula: {
      expression: "XMFLOAT3 { x, y, z }  ──(XMLoadFloat3)──▶  XMVECTOR (x, y, z, 0.0f) [SIMD]\nXMVECTOR (x', y', z', w')  ──(XMStoreFloat3)──▶  XMFLOAT3 { x', y', z' }",
      note: "XMFLOAT3 の 3 つの数値（12バイト）を CPU の計算用 4 要素レジスタ（16バイト）に読み込み、計算結果の先頭 3 つだけ書き戻します。"
    },
    explanation: "DirectXMath では「保存用の型（[[XMFLOAT3]] など）」と「計算用の型（[[XMVECTOR]]）」が分かれています。クラスや [[struct]] のメンバ変数に XMVECTOR を直接入れるとメモリ配置ルール違反でエラーになることがあるため、変数は XMFLOAT3 で持ち、計算する関数の中だけ XMLoadFloat3 / XMStoreFloat3 で変換するのが基本です。関数の引数についている `&` は[[ポインタ]]（変数の場所）を渡す記号です。",
    params: [
      { name: "pSource", desc: "読み込み元の XMFLOAT3 変数のアドレス（&pos のように渡す）" },
      { name: "pDestination", desc: "計算結果を書き戻す先の XMFLOAT3 変数のアドレス（&outPos）" },
      { name: "V", desc: "書き戻したい計算結果の XMVECTOR" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

struct Player {
    XMFLOAT3 pos = { 0.0f, 0.0f, 0.0f }; // 保存用は XMFLOAT3
};

void MoveForward(Player& player, float dz) {
    // 1. 保存用 → 計算用へ読み込み
    XMVECTOR p = XMLoadFloat3(&player.pos);
    XMVECTOR move = XMVectorSet(0.0f, 0.0f, dz, 0.0f);

    // 2. XMVECTOR で高速に足し算
    p = XMVectorAdd(p, move);

    // 3. 計算用 → 保存用へ書き戻し
    XMStoreFloat3(&player.pos, p);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

struct Player {
    XMFLOAT3 pos = { 0.0f, 0.0f, 0.0f }; // 保存用は XMFLOAT3
};

void MoveForward(Player& player, float dz) {
    // 1. 保存用 → 計算用へ読み込み
    XMVECTOR p = XMLoadFloat3(&player.pos);
    XMVECTOR move = XMVectorSet(0.0f, 0.0f, dz, 0.0f);

    // 2. XMVECTOR で高速に足し算
    p = XMVectorAdd(p, move);

    // 3. 計算用 → 保存用へ書き戻し
    XMStoreFloat3(&player.pos, p);
}`
      }
    },
    tips: "2D座標なら XMFLOAT2 + XMLoadFloat2 / XMStoreFloat2、4要素（色やクォータニオン）なら XMFLOAT4 + XMLoadFloat4 / XMStoreFloat4 を同じ感覚で使えます。",
    terms: ["XMFLOAT3", "XMVECTOR", "SIMD", "ポインタ", "struct"],
    related: [
      { id: "dxmath-vector-set", label: "XMVectorSet / XMVectorGetX（作成・取り出し）" },
      { id: "dxmath-vector-add", label: "XMVectorAdd（移動・足し算）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 2. DirectXMath: ベクトル作成と取り出し
  // =========================================================================
  {
    id: "dxmath-vector-set",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSet / XMVectorZero / XMVectorGetX（ベクトルの作成と値取り出し）",
    signature: "XMVECTOR XMVectorSet(float x, float y, float z, float w)\nXMVECTOR XMVectorZero()\nfloat XMVectorGetX(FXMVECTOR V)",
    keywords: ["XMVectorSet", "XMVectorZero", "XMVectorReplicate", "XMVectorGetX", "XMVectorGetY", "XMVectorGetZ", "作成", "初期化", "取り出し"],
    oneLiner: "計算用の XMVECTOR を数字から新しく作ったり、計算結果から x, y, z の1個だけの float を取り出したりする基本関数です。",
    formula: {
      expression: "XMVectorSet(x, y, z, w)  = (x, y, z, w)\nXMVectorZero()           = (0, 0, 0, 0)\nXMVectorReplicate(v)     = (v, v, v, v)\nXMVectorGetX / Y / Z(V)  = V.x / V.y / V.z",
      note: "XMVECTOR は v.x のように直接メンバへアクセスできないため、1つの数値だけ知りたいときは XMVectorGetX など専用関数を使います。"
    },
    explanation: "[[XMVECTOR]] は [[SIMD]] レジスタ用の特別な型なので、中身の x, y, z を C++ の普通の[[struct]]のように `v.x` と書いて取り出すことができません（環境によってエラーになります）。数値から作るときは `XMVectorSet`、全部 0 にするときは `XMVectorZero`、計算結果から距離や角度などの float 値を1つだけ取り出すときは `XMVectorGetX` を使います。",
    params: [
      { name: "x, y, z, w", desc: "セットしたい4つの数値（座標だけなら w は 0.0f や 1.0f）" },
      { name: "V", desc: "値を取り出したい XMVECTOR（XMVectorGetY / GetZ / GetW もある）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void VectorCreateExample() {
    XMVECTOR zero = XMVectorZero();                 // (0, 0, 0, 0)
    XMVECTOR pos  = XMVectorSet(3.0f, 4.0f, 0.0f, 1.0f);
    XMVECTOR half = XMVectorReplicate(0.5f);        // (0.5, 0.5, 0.5, 0.5)

    // 距離などの結果は x, y, z, w すべてに同じ値が入るので GetX で取り出す
    float len = XMVectorGetX(XMVector3Length(pos)); // len == 5.0f
    (void)zero;
    (void)half;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void VectorCreateExample() {
    XMVECTOR zero = XMVectorZero();                 // (0, 0, 0, 0)
    XMVECTOR pos  = XMVectorSet(3.0f, 4.0f, 0.0f, 1.0f);
    XMVECTOR half = XMVectorReplicate(0.5f);        // (0.5, 0.5, 0.5, 0.5)

    // 距離などの結果は x, y, z, w すべてに同じ値が入るので GetX で取り出す
    float len = XMVectorGetX(XMVector3Length(pos)); // len == 5.0f
    (void)zero;
    (void)half;
}`
      }
    },
    tips: "XMVector3Length や XMVector3Dot などの「スカラー値を返す関数」は、計算結果を XMVECTOR の x, y, z, w すべてに同じ値として入れて返します。そのため XMVectorGetX() で float として取り出します。",
    terms: ["XMVECTOR", "SIMD", "struct"],
    related: [
      { id: "dxmath-load-store", label: "XMLoadFloat3 / XMStoreFloat3（保存と計算）" },
      { id: "dxmath-vector-length", label: "XMVector3Length（長さ・距離）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 3. DirectXMath: 足し算（移動）
  // =========================================================================
  {
    id: "dxmath-vector-add",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorAdd（ベクトルの足し算・キャラクター移動）",
    signature: "XMVECTOR XMVectorAdd(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVectorAdd", "足し算", "加算", "移動", "座標更新", "速度", "ベクトル"],
    oneLiner: "2つのベクトルを x, y, z, w ごとに足し算します。「現在位置 ＋ 移動量 ＝ 新しい位置」の計算で毎回使います。",
    formula: {
      expression: "Result = ( V1.x + V2.x ,  V1.y + V2.y ,  V1.z + V2.z ,  V1.w + V2.w )",
      note: "各成分をそのまま同じ位置同士で足し合わせます（[[SIMD]] により4要素すべて同時に1回で計算されます）。"
    },
    explanation: "キャラクターを動かす一番の基本は「今の位置ベクトル」に「速度ベクトル」を足すことです。`XMVectorAdd(pos, velocity)` で新しい位置が求まります。`using namespace DirectX;` を書いていれば `pos + velocity` のように `+` 記号でも同じ計算ができます。",
    params: [
      { name: "V1", desc: "足される元のベクトル（例：現在の座標）" },
      { name: "V2", desc: "足すベクトル（例：このフレームの移動量）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 UpdatePosition(const XMFLOAT3& pos, const XMFLOAT3& velocity) {
    XMVECTOR p = XMLoadFloat3(&pos);
    XMVECTOR v = XMLoadFloat3(&velocity);

    XMVECTOR nextPos = XMVectorAdd(p, v); // p + v と同じ

    XMFLOAT3 result;
    XMStoreFloat3(&result, nextPos);
    return result;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 UpdatePosition(const XMFLOAT3& pos, const XMFLOAT3& velocity) {
    XMVECTOR p = XMLoadFloat3(&pos);
    XMVECTOR v = XMLoadFloat3(&velocity);

    XMVECTOR nextPos = XMVectorAdd(p, v); // p + v と同じ

    XMFLOAT3 result;
    XMStoreFloat3(&result, nextPos);
    return result;
}`
      }
    },
    tips: "重力で落下させたいときは、毎フレーム velocity.y に負の重力加速度を足してから、pos に velocity を足します。",
    terms: ["XMVECTOR", "XMFLOAT3", "SIMD", "参照"],
    related: [
      { id: "dxmath-vector-sub", label: "XMVectorSubtract（引き算・2点間の向き）" },
      { id: "dxmath-vector-scale", label: "XMVectorScale（速度×時間）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 4. DirectXMath: 引き算（2点間の差）
  // =========================================================================
  {
    id: "dxmath-vector-sub",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSubtract（ベクトルの引き算・相手へ向かう向き）",
    signature: "XMVECTOR XMVectorSubtract(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVectorSubtract", "引き算", "減算", "方向ベクトル", "差分", "距離", "追尾", "向き"],
    oneLiner: "「目標の位置 − 自分の位置」を計算し、自分から目標へ向かう方向・距離ベクトルを作ります。",
    formula: {
      expression: "Result = ( V1.x - V2.x ,  V1.y - V2.y ,  V1.z - V2.z ,  V1.w - V2.w )\n※ 自分(A) → 目標(B) の向き = B - A = XMVectorSubtract(B, A)",
      note: "順番を逆にすると矢印の向きが逆になります。「ゴール − スタート」と覚えましょう。"
    },
    explanation: "敵がプレイヤーを追いかけるときや、2点間の距離を測りたいときは、まず `XMVectorSubtract(target, self)` で「自分から相手への矢印」を作ります。この矢印の長さを測れば「距離」になり、向きを長さ1に整えれば「移動方向」になります。",
    params: [
      { name: "V1", desc: "引かれるベクトル（ゴール・相手の位置）" },
      { name: "V2", desc: "引くベクトル（スタート・自分の位置）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 自分(selfPos)から目標(targetPos)へ向かう「長さ1の向き」を求める
XMFLOAT3 GetDirectionToTarget(const XMFLOAT3& selfPos, const XMFLOAT3& targetPos) {
    XMVECTOR self   = XMLoadFloat3(&selfPos);
    XMVECTOR target = XMLoadFloat3(&targetPos);

    // 「ゴール − スタート」で自分→相手への矢印を作る
    XMVECTOR toTarget = XMVectorSubtract(target, self);
    XMVECTOR dir      = XMVector3Normalize(toTarget);

    XMFLOAT3 out;
    XMStoreFloat3(&out, dir);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 自分(selfPos)から目標(targetPos)へ向かう「長さ1の向き」を求める
XMFLOAT3 GetDirectionToTarget(const XMFLOAT3& selfPos, const XMFLOAT3& targetPos) {
    XMVECTOR self   = XMLoadFloat3(&selfPos);
    XMVECTOR target = XMLoadFloat3(&targetPos);

    // 「ゴール − スタート」で自分→相手への矢印を作る
    XMVECTOR toTarget = XMVectorSubtract(target, self);
    XMVECTOR dir      = XMVector3Normalize(toTarget);

    XMFLOAT3 out;
    XMStoreFloat3(&out, dir);
    return out;
}`
      }
    },
    tips: "自分と目標がまったく同じ座標にあると `toTarget` が `(0,0,0)` になるため、先に距離が 0 より大きいか確認してから正規化するとさらに安全です。",
    terms: ["XMVECTOR", "単位ベクトル"],
    related: [
      { id: "dxmath-vector-length", label: "XMVector3Length（2点間の距離）" },
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（向きを長さ1に揃える）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 5. DirectXMath: スカラー倍（速度×時間）
  // =========================================================================
  {
    id: "dxmath-vector-scale",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorScale（ベクトルの定数倍・スピード調整）",
    signature: "XMVECTOR XMVectorScale(FXMVECTOR V, float ScaleFactor)",
    keywords: ["XMVectorScale", "掛け算", "定数倍", "スカラー倍", "速度", "移動量", "deltaTime", "倍率"],
    oneLiner: "ベクトルの x, y, z, w すべてに同じ倍率（スピードや経過時間など）を掛けます。",
    formula: {
      expression: "Result = ( V.x × s ,  V.y × s ,  V.z × s ,  V.w × s )",
      note: "たとえば長さ 1 の方向ベクトルに `speed * deltaTime` を掛けると、「1フレームで進む移動量」になります。"
    },
    explanation: "長さ 1 に正規化した進行方向ベクトルに対して、`XMVectorScale(dir, speed * deltaTime)` のように速さと経過時間を掛けることで、PCのフレームレートに左右されない一定の移動速度を作れます。",
    params: [
      { name: "V", desc: "倍率を掛けたい元のベクトル" },
      { name: "ScaleFactor", desc: "各要素に掛ける倍率（float 値）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 MoveToward(const XMFLOAT3& pos, const XMFLOAT3& dir, float speed, float dt) {
    XMVECTOR p = XMLoadFloat3(&pos);
    XMVECTOR d = XMVector3Normalize(XMLoadFloat3(&dir));

    // 向き(長さ1) × (スピード × 経過時間) = 移動量
    XMVECTOR step = XMVectorScale(d, speed * dt);
    XMVECTOR next = XMVectorAdd(p, step);

    XMFLOAT3 out;
    XMStoreFloat3(&out, next);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 MoveToward(const XMFLOAT3& pos, const XMFLOAT3& dir, float speed, float dt) {
    XMVECTOR p = XMLoadFloat3(&pos);
    XMVECTOR d = XMVector3Normalize(XMLoadFloat3(&dir));

    // 向き(長さ1) × (スピード × 経過時間) = 移動量
    XMVECTOR step = XMVectorScale(d, speed * dt);
    XMVECTOR next = XMVectorAdd(p, step);

    XMFLOAT3 out;
    XMStoreFloat3(&out, next);
    return out;
}`
      }
    },
    tips: "`ScaleFactor` に `-1.0f` を渡すと逆向きのベクトルを作れます。",
    terms: ["XMVECTOR", "単位ベクトル"],
    related: [
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（方向ベクトル化）" },
      { id: "dxmath-vector-add", label: "XMVectorAdd（移動量を加える）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6. DirectXMath: 線形補間（Lerp）
  // =========================================================================
  {
    id: "dxmath-vector-lerp",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorLerp（2点間の滑らかな補間・カメラ追従）",
    signature: "XMVECTOR XMVectorLerp(FXMVECTOR V0, FXMVECTOR V1, float t)",
    keywords: ["XMVectorLerp", "Lerp", "補間", "線形補間", "カメラ追従", "イージング", "ブレンド", "移動"],
    oneLiner: "スタート地点 V0 からゴール地点 V1 までの間を、割合 t (0.0〜1.0) の位置で滑らかに計算します。",
    formula: {
      expression: "Result = V0 + (V1 - V0) × t\n※ t = 0.0 のとき V0、t = 0.5 のとき中間点、t = 1.0 のとき V1",
      note: "毎フレーム `t = 0.1f` で現在位置と目標位置を Lerp すると、目標に近づくほどゆっくり減速する滑らかな追従になります。"
    },
    explanation: "カメラがプレイヤーを少し遅れて追いかける動きや、2つの色・座標を滑らかに切り替えるアニメーションに大活躍します。1本の式だけで複雑な移動演出が作れる便利な関数です。",
    params: [
      { name: "V0", desc: "開始ベクトル（t = 0.0f のときの値）" },
      { name: "V1", desc: "終了ベクトル（t = 1.0f のときの値）" },
      { name: "t", desc: "補間率（0.0f 〜 1.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 SmoothFollow(const XMFLOAT3& current, const XMFLOAT3& target, float ratio) {
    XMVECTOR c = XMLoadFloat3(&current);
    XMVECTOR tgt = XMLoadFloat3(&target);

    // 現在位置から目標位置へ ratio (例: 0.1f) だけ近づく
    XMVECTOR next = XMVectorLerp(c, tgt, ratio);

    XMFLOAT3 out;
    XMStoreFloat3(&out, next);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 SmoothFollow(const XMFLOAT3& current, const XMFLOAT3& target, float ratio) {
    XMVECTOR c = XMLoadFloat3(&current);
    XMVECTOR tgt = XMLoadFloat3(&target);

    // 現在位置から目標位置へ ratio (例: 0.1f) だけ近づく
    XMVECTOR next = XMVectorLerp(c, tgt, ratio);

    XMFLOAT3 out;
    XMStoreFloat3(&out, next);
    return out;
}`
      }
    },
    tips: "`t` に 0 未満や 1 より大きい数字を渡してもエラーにならず延長線上の値が返ります。範囲内に止めたいときは `t` を 0.0〜1.0 に制限してください。",
    terms: ["XMVECTOR", "XMFLOAT3"],
    related: [
      { id: "dxmath-vector-sub", label: "XMVectorSubtract（2点間の差）" },
      { id: "dxmath-quat-collision", label: "XMQuaternionSlerp（回転の滑らかな補間）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 7. DirectXMath: 長さ・距離
  // =========================================================================
  {
    id: "dxmath-vector-length",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Length（ベクトルの長さ・2点間の距離）",
    signature: "XMVECTOR XMVector3Length(FXMVECTOR V)",
    keywords: ["XMVector3Length", "距離", "長さ", "大きさ", "三平方の定理", "ピタゴラス", "当たり判定"],
    oneLiner: "3Dベクトル (x, y, z) の長さ（大きさ）を計算します。`XMVectorSubtract` と組み合わせると「2点間の距離」が求まります。",
    formula: {
      expression: "|V| = √( x² + y² + z² )",
      note: "中学・高校で習う三平方の定理（ピタゴラスの定理）そのものです。結果の値は XMVECTOR の x, y, z, w すべてに入って返ります。"
    },
    explanation: "「プレイヤーと敵の距離は何メートルか」「弾のスピードは何m/sか」を調べたいときに使います。2D（XY平面）だけの距離を調べたいときは `XMVector2Length` を使います。",
    params: [
      { name: "V", desc: "長さを測りたい 3D ベクトル（w 成分は無視される）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

float GetDistance(const XMFLOAT3& a, const XMFLOAT3& b) {
    XMVECTOR va = XMLoadFloat3(&a);
    XMVECTOR vb = XMLoadFloat3(&b);

    // 2点間の差分ベクトルの長さを計算 → GetX で float を取り出す
    XMVECTOR diff = XMVectorSubtract(vb, va);
    return XMVectorGetX(XMVector3Length(diff));
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

float GetDistance(const XMFLOAT3& a, const XMFLOAT3& b) {
    XMVECTOR va = XMLoadFloat3(&a);
    XMVECTOR vb = XMLoadFloat3(&b);

    // 2点間の差分ベクトルの長さを計算 → GetX で float を取り出す
    XMVECTOR diff = XMVectorSubtract(vb, va);
    return XMVectorGetX(XMVector3Length(diff));
}`
      }
    },
    tips: "ただ「距離が 5.0 以下かどうか」を比較したいだけなら、ルート `√` の計算がない `XMVector3LengthSq` を使うほうが高速です。",
    terms: ["XMVECTOR", "XMFLOAT3"],
    related: [
      { id: "dxmath-vector-length-sq", label: "XMVector3LengthSq（高速な距離比較・当たり判定）" },
      { id: "dxmath-vector-sub", label: "XMVectorSubtract（2点間の差）" },
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（正規化）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 8. DirectXMath: 長さの2乗（高速距離比較）
  // =========================================================================
  {
    id: "dxmath-vector-length-sq",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3LengthSq（長さの2乗・高速な距離比較と球の当たり判定）",
    signature: "XMVECTOR XMVector3LengthSq(FXMVECTOR V)",
    keywords: ["XMVector3LengthSq", "距離比較", "当たり判定", "球", "衝突判定", "高速化", "2乗", "Squared"],
    oneLiner: "平方根 `√` を省いた「長さの2乗」を計算します。球同士の当たり判定など、大量の距離チェックを高速に行う定番テクニックです。",
    formula: {
      expression: "|V|² = x² + y² + z²\n球の当たり判定: (dx² + dy² + dz²) <= (r1 + r2)²",
      note: "`√` 計算は重いため、比較する基準値側も 2 乗（例: `radius * radius`）にして比べれば、正確な距離とまったく同じ判定結果が高速に得られます。"
    },
    explanation: "ゲームで弾が 100 発、敵が 50 体いると毎フレーム 5,000 回も距離を比べます。`XMVector3LengthSq` なら掛け算と足し算だけで済むため、ゲームプログラマが当たり判定で一番よく使う関数です。",
    params: [
      { name: "V", desc: "長さの2乗を測りたい 3D ベクトル" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 球(center1, r1) と 球(center2, r2) の当たり判定
bool IsSphereHit(const XMFLOAT3& c1, float r1, const XMFLOAT3& c2, float r2) {
    XMVECTOR diff = XMVectorSubtract(XMLoadFloat3(&c2), XMLoadFloat3(&c1));
    float distSq = XMVectorGetX(XMVector3LengthSq(diff));
    float hitDist = r1 + r2;
    return distSq <= (hitDist * hitDist);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 球(center1, r1) と 球(center2, r2) の当たり判定
bool IsSphereHit(const XMFLOAT3& c1, float r1, const XMFLOAT3& c2, float r2) {
    XMVECTOR diff = XMVectorSubtract(XMLoadFloat3(&c2), XMLoadFloat3(&c1));
    float distSq = XMVectorGetX(XMVector3LengthSq(diff));
    float hitDist = r1 + r2;
    return distSq <= (hitDist * hitDist);
}`
      }
    },
    tips: "「実際に距離が何メートルか画面に表示したい」ときは `XMVector3Length`、「一定距離以内に入ったか判定したいだけ」なら `XMVector3LengthSq` と使い分けましょう。",
    terms: ["XMVECTOR", "XMFLOAT3"],
    related: [
      { id: "dxmath-vector-length", label: "XMVector3Length（実際の距離を求める）" },
      { id: "dxmath-quat-collision", label: "レイと三角形・球の当たり判定" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 9. DirectXMath: 正規化
  // =========================================================================
  {
    id: "dxmath-vector-normalize",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Normalize（正規化・向きを変えずに長さ1にする）",
    signature: "XMVECTOR XMVector3Normalize(FXMVECTOR V)",
    keywords: ["XMVector3Normalize", "正規化", "Normalize", "単位ベクトル", "斜め移動", "方向ベクトル", "向き"],
    oneLiner: "ベクトルの「向き」はそのまま、長さだけをちょうど `1.0` に揃えた[[単位ベクトル]]を作ります。",
    formula: {
      expression: "N = V / |V| = ( x / |V| ,  y / |V| ,  z / |V| )\nただし |V| = √(x² + y² + z²)",
      note: "各成分を「元の長さ |V|」で割ることで、元の向きを保ったまま全体の長さを 1.0 に縮小・拡大します。"
    },
    explanation: "キーボードの上下左右を同時押ししたとき、X=+1, Z=+1 のまま動かすと長さが `√2 ≒ 1.414` になって斜め移動だけ速くなってしまいます。移動前に `XMVector3Normalize` して長さ 1 に揃えれば、どの方向にも同じ速さで動かせます。また[[内積]]で角度を求める前にも必ず正規化します。",
    params: [
      { name: "V", desc: "長さ 1 に揃えたい 3D ベクトル" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// キー入力の向きを正規化して斜め移動が速くなるのを防ぐ
XMFLOAT3 GetMoveVector(float inputX, float inputZ, float speed, float dt) {
    XMVECTOR dir = XMVectorSet(inputX, 0.0f, inputZ, 0.0f);

    // 入力がゼロでなければ長さ 1 に正規化する
    if (XMVectorGetX(XMVector3LengthSq(dir)) > 0.0001f) {
        dir = XMVector3Normalize(dir);
    }

    XMFLOAT3 out;
    XMStoreFloat3(&out, XMVectorScale(dir, speed * dt));
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// キー入力の向きを正規化して斜め移動が速くなるのを防ぐ
XMFLOAT3 GetMoveVector(float inputX, float inputZ, float speed, float dt) {
    XMVECTOR dir = XMVectorSet(inputX, 0.0f, inputZ, 0.0f);

    // 入力がゼロでなければ長さ 1 に正規化する
    if (XMVectorGetX(XMVector3LengthSq(dir)) > 0.0001f) {
        dir = XMVector3Normalize(dir);
    }

    XMFLOAT3 out;
    XMStoreFloat3(&out, XMVectorScale(dir, speed * dt));
    return out;
}`
      }
    },
    tips: "長さ 0 のベクトル `(0, 0, 0)` を `XMVector3Normalize` に渡すと、ゼロ割りになって `NaN`（不正な数値）になることがあるため、コード例のように `LengthSq > 0` を確認するのがプロの定石です。",
    terms: ["XMVECTOR", "単位ベクトル", "内積"],
    related: [
      { id: "dxmath-vector-scale", label: "XMVectorScale（正規化ベクトルに速度を掛ける）" },
      { id: "dxmath-vector-dot", label: "XMVector3Dot（正規化後に角度を求める）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 10. DirectXMath: 内積（角度・正面判定）
  // =========================================================================
  {
    id: "dxmath-vector-dot",
    group: "dxmath",
    category: "dxmath-angle",
    categoryLabel: "角度・向き（内積と外積）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Dot（内積・角度計算と敵の視野角判定）",
    signature: "XMVECTOR XMVector3Dot(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVector3Dot", "内積", "Dot", "角度", "cos", "acos", "視野角", "正面", "前後判定", "ライティング"],
    oneLiner: "2つのベクトルがどれくらい同じ向きを向いているかを数値化します。「敵の視野に入っているか」「2直線の角度は何度か」が一発でわかります。",
    formula: {
      expression: "A · B = Ax×Bx + Ay×By + Az×Bz = |A| × |B| × cosθ\n※ 長さ1に正規化済みなら: A · B = cosθ  →  θ = acosf(A · B)",
      note: "結果が +1.0 なら真同じ向き（0度）、0.0 なら直角（90度）、-1.0 なら真後ろ（180度）。正規化しておけば `cosθ` がそのまま出ます！"
    },
    explanation: "ゲームで最も使われる計算の1つが[[内積]]です。たとえば自分の前向きベクトル（長さ1）と、敵への方向ベクトル（長さ1）の内積が `0` より大きければ「敵は前方にいる」、`cos(30°)` 以上なら「正面30度の視野角内にいる」と判定できます。",
    params: [
      { name: "V1, V2", desc: "向きを比較したい2つの 3D ベクトル（角度を出すなら事前に XMVector3Normalize する）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
#include <cmath>
using namespace DirectX;

// 自分の正面(forward)から見て、相手が左右合計fovDeg度の視野内にいるか
bool IsInFieldOfView(FXMVECTOR forward, FXMVECTOR toTarget, float fovDeg) {
    XMVECTOR f = XMVector3Normalize(forward);
    XMVECTOR t = XMVector3Normalize(toTarget);

    float dot = XMVectorGetX(XMVector3Dot(f, t)); // cosθ が求まる
    float halfRad = XMConvertToRadians(fovDeg * 0.5f);

    // 同じ向きに近いほど cosθ は 1.0 に近づくので >= で判定
    return dot >= cosf(halfRad);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
#include <cmath>
using namespace DirectX;

// 自分の正面(forward)から見て、相手が左右合計fovDeg度の視野内にいるか
bool IsInFieldOfView(FXMVECTOR forward, FXMVECTOR toTarget, float fovDeg) {
    XMVECTOR f = XMVector3Normalize(forward);
    XMVECTOR t = XMVector3Normalize(toTarget);

    float dot = XMVectorGetX(XMVector3Dot(f, t)); // cosθ が求まる
    float halfRad = XMConvertToRadians(fovDeg * 0.5f);

    // 同じ向きに近いほど cosθ は 1.0 に近づくので >= で判定
    return dot >= cosf(halfRad);
}`
      }
    },
    tips: "丸め誤差で `dot` が `1.000001f` や `-1.000001f` になることがあるため、`acosf(dot)` で角度（[[ラジアン]]）を求めるときは事前に `-1.0f 〜 +1.0f` の範囲へクランプ（`std::clamp`）してください。",
    terms: ["内積", "単位ベクトル", "ラジアン", "XMVECTOR"],
    related: [
      { id: "dxmath-vector-cross", label: "XMVector3Cross（外積・左右判定と法線）" },
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（角度計算前の正規化）" },
      { id: "dxmath-angle-conv", label: "XMConvertToRadians / Degrees（角度変換）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 11. DirectXMath: 外積（法線・左右判定）
  // =========================================================================
  {
    id: "dxmath-vector-cross",
    group: "dxmath",
    category: "dxmath-angle",
    categoryLabel: "角度・向き（内積と外積）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Cross（外積・垂直なベクトルと左右判定）",
    signature: "XMVECTOR XMVector3Cross(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVector3Cross", "外積", "Cross", "法線", "Normal", "左右判定", "回転軸", "垂直"],
    oneLiner: "2つのベクトル「両方に直角（垂直）なベクトル」を作ります。三角形の面の向き（法線）や、相手が右・左どちらにいるかの判定に使います。",
    formula: {
      expression: "A × B = (\n  Ay×Bz - Az×By ,\n  Az×Bx - Ax×Bz ,\n  Ax×By - Ay×Bx\n)\n大きさ: |A × B| = |A| × |B| × sinθ",
      note: "左手座標系では、V1 から V2 へ左手の指を握ったとき親指が向く方向にベクトルが出ます（順番が逆だと向きも逆になります）。"
    },
    explanation: "[[内積]]が「前か後ろか」を判定するのに対し、[[外積]]は「右か左か」「面の表向き（法線）はどこか」を求めるときに使います。たとえば水平な地面で正面ベクトルと目標ベクトルの外積をとると、結果の Y 成分がプラスなら右、マイナスなら左と判別できます。",
    params: [
      { name: "V1", desc: "1つ目の 3D ベクトル" },
      { name: "V2", desc: "2つ目の 3D ベクトル（V1 と V2 の順番で結果の向きが反転する）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 3頂点 p0, p1, p2 が作る三角形の「面の法線(長さ1)」を求める
XMVECTOR ComputeFaceNormal(FXMVECTOR p0, FXMVECTOR p1, FXMVECTOR p2) {
    XMVECTOR e1 = XMVectorSubtract(p1, p0);
    XMVECTOR e2 = XMVectorSubtract(p2, p0);

    // 2つの辺に直角なベクトルを作り、長さ1に整える
    return XMVector3Normalize(XMVector3Cross(e1, e2));
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 3頂点 p0, p1, p2 が作る三角形の「面の法線(長さ1)」を求める
XMVECTOR ComputeFaceNormal(FXMVECTOR p0, FXMVECTOR p1, FXMVECTOR p2) {
    XMVECTOR e1 = XMVectorSubtract(p1, p0);
    XMVECTOR e2 = XMVectorSubtract(p2, p0);

    // 2つの辺に直角なベクトルを作り、長さ1に整える
    return XMVector3Normalize(XMVector3Cross(e1, e2));
}`
      }
    },
    tips: "外積で求めた法線ベクトルは元の2辺の角度によって長さが変わるため、ライト計算や回転軸に使う前に必ず `XMVector3Normalize` しましょう。",
    terms: ["外積", "内積", "左手座標系", "単位ベクトル"],
    related: [
      { id: "dxmath-vector-dot", label: "XMVector3Dot（内積・角度と前後判定）" },
      { id: "dxmath-quat-collision", label: "XMQuaternionRotationAxis（外積で作った軸で回転）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 12. DirectXMath: 度 ⇔ ラジアン変換
  // =========================================================================
  {
    id: "dxmath-angle-conv",
    group: "dxmath",
    category: "dxmath-angle",
    categoryLabel: "角度・向き（内積と外積）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMConvertToRadians / XMConvertToDegrees（度 ⇔ ラジアン変換）",
    signature: "constexpr float XMConvertToRadians(float fDegrees)\nconstexpr float XMConvertToDegrees(float fRadians)",
    keywords: ["XMConvertToRadians", "XMConvertToDegrees", "ラジアン", "角度", "度数法", "Degree", "Radian", "XM_PI", "回転"],
    oneLiner: "人間にわかりやすい「45度・90度」と、プログラムが使う「[[ラジアン]]」を相互に変換します。",
    formula: {
      expression: "Radians = Degrees × (π / 180)   ※ π ≒ 3.14159265\nDegrees = Radians × (180 / π)\n例: 90° → π/2 (≒1.5708) ,  180° → π (≒3.1416) ,  360° → 2π",
      note: "DirectXMath には便利な定数 `XM_PI` (π) や `XM_2PI` (2π) も用意されています。"
    },
    explanation: "DirectXMath の回転関数（`XMMatrixRotationY` など）や視野角設定（`XMMatrixPerspectiveFovLH`）はすべて[[ラジアン]]を受け取ります。`90.0f` をそのまま渡すと「90ラジアン（約14回転）」という意味になってしまうため、必ず `XMConvertToRadians(90.0f)` で変換してから渡しましょう。",
    params: [
      { name: "fDegrees", desc: "度数法の角度（例: 45.0f, 90.0f）" },
      { name: "fRadians", desc: "弧度法のラジアン値（例: XM_PIDIV4）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void AngleConversionSample() {
    float rad45 = XMConvertToRadians(45.0f);  // 約 0.785398f
    float deg90 = XMConvertToDegrees(XM_PIDIV2); // 90.0f

    // 回転行列にはラジアンを渡す
    XMMATRIX rotY = XMMatrixRotationY(rad45);
    (void)deg90;
    (void)rotY;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void AngleConversionSample() {
    float rad45 = XMConvertToRadians(45.0f);  // 約 0.785398f
    float deg90 = XMConvertToDegrees(XM_PIDIV2); // 90.0f

    // 回転行列にはラジアンを渡す
    XMMATRIX rotY = XMMatrixRotationY(rad45);
    (void)deg90;
    (void)rotY;
}`
      }
    },
    tips: "インスペクタやデバッグ画面に角度を表示したいときは `XMConvertToDegrees` で「度」に戻すと直感的に確認できます。",
    terms: ["ラジアン"],
    related: [
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationX/Y/Z（回転行列）" },
      { id: "dxmath-matrix-camera", label: "XMMatrixPerspectiveFovLH（視野角）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 13. DirectXMath: 単位・移動・拡大行列
  // =========================================================================
  {
    id: "dxmath-matrix-srt",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixIdentity / XMMatrixTranslation / XMMatrixScaling（移動・拡大行列）",
    signature: "XMMATRIX XMMatrixIdentity()\nXMMATRIX XMMatrixTranslation(float OffsetX, float OffsetY, float OffsetZ)\nXMMATRIX XMMatrixScaling(float ScaleX, float ScaleY, float ScaleZ)",
    keywords: ["XMMatrixIdentity", "XMMatrixTranslation", "XMMatrixScaling", "行列", "移動行列", "拡大行列", "単位行列", "位置", "スケール"],
    oneLiner: "3Dモデルを「移動（Translation）」させたり「拡大・縮小（Scaling）」させたりするための 4×4 [[行列]] を作ります。",
    formula: {
      expression: "位置 (x, y, z, 1) に下の「移動行列」を左から掛けると → (x + tx, y + ty, z + tz, 1)\n位置 (x, y, z, 1) に「拡大行列」を掛けると → (x × sx, y × sy, z × sz, 1)",
      matrix: [
        ["1", "0", "0", "0"],
        ["0", "1", "0", "0"],
        ["0", "0", "1", "0"],
        ["tx", "ty", "tz", "1"]
      ],
      note: "上は「移動行列」の中身です。DirectXMath は行ベクトル方式なので、4行目に移動量 (tx, ty, tz) が入ります。拡大行列では斜め対角に (sx, sy, sz, 1) が入ります。"
    },
    explanation: "`XMMatrixIdentity()` は「何もしない（1倍・移動0・回転0）」という基準の単位行列を作ります。初期化時は必ず `Identity` を入れておき、実際の描画前に `Translation` や `Scaling` で動かします。",
    params: [
      { name: "OffsetX, OffsetY, OffsetZ", desc: "X・Y・Z 方向への移動量（ワールド座標）" },
      { name: "ScaleX, ScaleY, ScaleZ", desc: "X・Y・Z 方向の拡大率（元の大きさが 1.0f、2倍なら 2.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildMoveAndScale(XMFLOAT3 pos, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);
    // 拡大してから移動（S * T）
    return S * T;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildMoveAndScale(XMFLOAT3 pos, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);
    // 拡大してから移動（S * T）
    return S * T;
}`
      }
    },
    tips: "掛け算の順番が「移動 → 拡大」になると、移動距離まで拡大されて意図しない場所へ飛んでしまいます。基本は **Scale → Rotate → Translate（S * R * T）** の順です。",
    terms: ["行列", "XMMATRIX"],
    related: [
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationX/Y/Z（回転行列）" },
      { id: "dxmath-matrix-ops", label: "XMMatrixMultiply / Transpose（行列合成）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 14. DirectXMath: 回転行列
  // =========================================================================
  {
    id: "dxmath-matrix-rot",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixRotationX / Y / Z / XMMatrixRotationRollPitchYaw（回転行列）",
    signature: "XMMATRIX XMMatrixRotationY(float Angle)\nXMMATRIX XMMatrixRotationRollPitchYaw(float Pitch, float Yaw, float Roll)",
    keywords: ["XMMatrixRotationX", "XMMatrixRotationY", "XMMatrixRotationZ", "XMMatrixRotationRollPitchYaw", "回転", "回転行列", "Pitch", "Yaw", "Roll", "ラジアン"],
    oneLiner: "モデルを X軸・Y軸・Z軸まわりに回転させる 4×4 [[行列]] を作ります。引数の角度は必ず[[ラジアン]]で渡します。",
    formula: {
      expression: "例: Z軸まわり回転 (x', y') = ( x cosθ - y sinθ ,  x sinθ + y cosθ )",
      matrix: [
        ["cosθ", "sinθ", "0", "0"],
        ["-sinθ", "cosθ", "0", "0"],
        ["0", "0", "1", "0"],
        ["0", "0", "0", "1"]
      ],
      note: "上は Z 軸回転行列です。三角関数 cos と sin の組み合わせで、点の原点からの距離を保ったままクルッと回します。"
    },
    explanation: "キャラクターの左右の向き（首振り）を変えるなら Y 軸回転 `XMMatrixRotationY`、飛行機の姿勢のように3軸まとめて回すなら `XMMatrixRotationRollPitchYaw(Pitch, Yaw, Roll)` を使います。Pitch=X軸(上下首振り)、Yaw=Y軸(左右向き)、Roll=Z軸(横傾き) です。",
    params: [
      { name: "Angle", desc: "回転させる角度（ラジアン単位。XMConvertToRadians で変換する）" },
      { name: "Pitch, Yaw, Roll", desc: "X軸・Y軸・Z軸の回転角（ラジアン。順番は Roll → Pitch → Yaw で適用）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildWorldMatrix(XMFLOAT3 pos, XMFLOAT3 rotDeg, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX R = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(rotDeg.x),
        XMConvertToRadians(rotDeg.y),
        XMConvertToRadians(rotDeg.z)
    );
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);

    // 1.拡大 → 2.回転 → 3.移動 の順で掛ける
    return S * R * T;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMMATRIX BuildWorldMatrix(XMFLOAT3 pos, XMFLOAT3 rotDeg, XMFLOAT3 scale) {
    XMMATRIX S = XMMatrixScaling(scale.x, scale.y, scale.z);
    XMMATRIX R = XMMatrixRotationRollPitchYaw(
        XMConvertToRadians(rotDeg.x),
        XMConvertToRadians(rotDeg.y),
        XMConvertToRadians(rotDeg.z)
    );
    XMMATRIX T = XMMatrixTranslation(pos.x, pos.y, pos.z);

    // 1.拡大 → 2.回転 → 3.移動 の順で掛ける
    return S * R * T;
}`
      }
    },
    tips: "3Dゲームでは「Y軸が上」なので、地面を走る車のハンドル操作やキャラの振り向きは `XMMatrixRotationY` を一番よく使います。",
    terms: ["行列", "XMMATRIX", "ラジアン"],
    related: [
      { id: "dxmath-angle-conv", label: "XMConvertToRadians（度→ラジアン変換）" },
      { id: "dxmath-matrix-srt", label: "XMMatrixTranslation / Scaling（移動・拡大）" },
      { id: "dxmath-quat-collision", label: "XMQuaternionRotationAxis（任意軸回転）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 15. DirectXMath: 行列の合成・転置・逆行列
  // =========================================================================
  {
    id: "dxmath-matrix-ops",
    group: "dxmath",
    category: "dxmath-matrix",
    categoryLabel: "行列（移動・拡大・回転）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixMultiply / XMMatrixTranspose / XMMatrixInverse（合成・転置・逆行列）",
    signature: "XMMATRIX XMMatrixMultiply(FXMMATRIX M1, CXMMATRIX M2)\nXMMATRIX XMMatrixTranspose(FXMMATRIX M)\nXMMATRIX XMMatrixInverse(XMVECTOR* pDeterminant, FXMMATRIX M)",
    keywords: ["XMMatrixMultiply", "XMMatrixTranspose", "XMMatrixInverse", "行列", "掛け算", "合成", "WVP", "行列の転置", "逆行列"],
    oneLiner: "複数の行列を1つに合体（Multiply）、シェーダー用に縦横入れ替え（Transpose）、元の座標に戻す逆変換（Inverse）を行います。",
    formula: {
      expression: "合成 (Multiply):  WVP = World × View × Projection  （各行と各列の内積）\n転置 (Transpose): Mᵀ[row][col] = M[col][row]          （縦と横を入れ替える）\n逆行列 (Inverse): M × M⁻¹ = Identity                 （変換を打ち消して元に戻す）",
      note: "行列は `M1 * M2` と `M2 * M1` で結果がまったく変わります。DirectXMath では「やりたい順番そのままに左から右へ掛ける」のが鉄則です。"
    },
    explanation: "ワールド行列・ビュー行列・プロジェクション行列を `XMMatrixMultiply`（または `*`）で1枚の WVP 行列にまとめると、シェーダー側で頂点ごとに行列を1回掛けるだけで済みます。そして[[定数バッファ]]へ送る直前に [[行列の転置]]（`XMMatrixTranspose`）を行うのを忘れないようにしましょう。",
    params: [
      { name: "M1, M2", desc: "順番に合成したい2つの行列（M1 の後に M2 を適用）" },
      { name: "M", desc: "転置または逆行列を求めたい XMMATRIX" },
      { name: "pDeterminant", desc: "行列式が不要な場合は nullptr を渡せる" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4X4 MakeShaderWVP(FXMMATRIX world, CXMMATRIX view, CXMMATRIX proj) {
    // 1. ワールド → ビュー → プロジェクション の順に合成
    XMMATRIX wvp = XMMatrixMultiply(XMMatrixMultiply(world, view), proj);

    // 2. HLSL (既定の列優先) に渡すため転置する
    XMMATRIX transposed = XMMatrixTranspose(wvp);

    XMFLOAT4X4 out;
    XMStoreFloat4x4(&out, transposed);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT4X4 MakeShaderWVP(FXMMATRIX world, CXMMATRIX view, CXMMATRIX proj) {
    // 1. ワールド → ビュー → プロジェクション の順に合成
    XMMATRIX wvp = XMMatrixMultiply(XMMatrixMultiply(world, view), proj);

    // 2. HLSL (既定の列優先) に渡すため転置する
    XMMATRIX transposed = XMMatrixTranspose(wvp);

    XMFLOAT4X4 out;
    XMStoreFloat4x4(&out, transposed);
    return out;
}`
      }
    },
    tips: "「画面が真っ黒で何も出ない」原因の上位が、[[定数バッファ]]へ送る前の `XMMatrixTranspose` 忘れです（または HLSL 側に `row_major float4x4` と書けば転置不要にできます）。",
    terms: ["行列", "XMMATRIX", "行列の転置", "定数バッファ", "HLSL"],
    related: [
      { id: "dxmath-matrix-camera", label: "XMMatrixLookAtLH / PerspectiveFovLH（カメラと投影）" },
      { id: "dx-create-buffer", label: "定数バッファ・頂点バッファの作成" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 16. DirectXMath: カメラと投影行列
  // =========================================================================
  {
    id: "dxmath-matrix-camera",
    group: "dxmath",
    category: "dxmath-camera",
    categoryLabel: "カメラ・投影（3D/2D）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMMatrixLookAtLH / XMMatrixPerspectiveFovLH / XMMatrixOrthographicLH（カメラ・投影）",
    signature: "XMMATRIX XMMatrixLookAtLH(FXMVECTOR Eye, FXMVECTOR Focus, FXMVECTOR Up)\nXMMATRIX XMMatrixPerspectiveFovLH(float FovAngleY, float AspectRatio, float NearZ, float FarZ)",
    keywords: ["XMMatrixLookAtLH", "XMMatrixPerspectiveFovLH", "XMMatrixOrthographicLH", "カメラ", "ビュー行列", "プロジェクション", "遠近法", "視野角", "2D", "左手座標系"],
    oneLiner: "「カメラをどこに置いてどこを見るか（View）」と「遠くのものを小さく映す遠近感（Projection）」の行列を作ります。",
    formula: {
      expression: "View軸:  zAxis = normalize(Focus - Eye),  xAxis = normalize(Up × zAxis),  yAxis = zAxis × xAxis\n投影幅:  h = 1 / tan(FovY / 2),  w = h / AspectRatio,  zScale = FarZ / (FarZ - NearZ)",
      note: "カメラから目標への向きを Z 軸としてカメラ空間の3軸を組み立て、さらに `tan(視野角/2)` で割ることで奥のものほど画面中央に小さく寄る遠近法になります。"
    },
    explanation: "3Dゲームでは「世界をそのまま動かす」のではなく、カメラが原点 `(0,0,0)` に来るように世界全体を逆変換します（これが `XMMatrixLookAtLH`）。さらに遠くの物を小さく映す 3D 遠近法が `PerspectiveFovLH`、UI や 2D ゲームのように大きさそのまま映す平行投影が `OrthographicLH` です。",
    params: [
      { name: "Eye / Focus / Up", desc: "カメラの位置 / 見つめる目標点 / カメラの上方向（通常は (0, 1, 0)）" },
      { name: "FovAngleY", desc: "縦方向の視野角（ラジアン。例: XMConvertToRadians(60.0f)）" },
      { name: "AspectRatio", desc: "画面の縦横比（幅 ÷ 高さ。例: 1280.0f / 720.0f）" },
      { name: "NearZ / FarZ", desc: "映る手前の限界と奥の限界（NearZ は必ず 0 より大きい値にする。例: 0.1f, 1000.0f）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void BuildCamera(float width, float height, XMMATRIX& outView, XMMATRIX& outProj) {
    XMVECTOR eye   = XMVectorSet(0.0f, 3.0f, -8.0f, 1.0f); // 少し上・手前から
    XMVECTOR focus = XMVectorSet(0.0f, 0.0f,  0.0f, 1.0f); // 原点を見る
    XMVECTOR up    = XMVectorSet(0.0f, 1.0f,  0.0f, 0.0f); // 上は +Y

    outView = XMMatrixLookAtLH(eye, focus, up);
    outProj = XMMatrixPerspectiveFovLH(
        XMConvertToRadians(60.0f), // 視野角 60度
        width / height,            // アスペクト比
        0.1f, 1000.0f              // 描画するZ範囲
    );
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void BuildCamera(float width, float height, XMMATRIX& outView, XMMATRIX& outProj) {
    XMVECTOR eye   = XMVectorSet(0.0f, 3.0f, -8.0f, 1.0f); // 少し上・手前から
    XMVECTOR focus = XMVectorSet(0.0f, 0.0f,  0.0f, 1.0f); // 原点を見る
    XMVECTOR up    = XMVectorSet(0.0f, 1.0f,  0.0f, 0.0f); // 上は +Y

    outView = XMMatrixLookAtLH(eye, focus, up);
    outProj = XMMatrixPerspectiveFovLH(
        XMConvertToRadians(60.0f), // 視野角 60度
        width / height,            // アスペクト比
        0.1f, 1000.0f              // 描画するZ範囲
    );
}`
      }
    },
    tips: "`NearZ` に `0.0f` を入れるとゼロ割りエラーになるため、必ず `0.1f` などの正の数を指定しましょう。",
    terms: ["左手座標系", "行列", "ラジアン", "XMVECTOR", "XMMATRIX"],
    related: [
      { id: "dxmath-matrix-ops", label: "XMMatrixMultiply（WVP行列を合成する）" },
      { id: "dxmath-angle-conv", label: "XMConvertToRadians（視野角の変換）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 17. DirectXMath: クォータニオン回転 ＆ 当たり判定
  // =========================================================================
  {
    id: "dxmath-quat-collision",
    group: "dxmath",
    category: "dxmath-collision",
    categoryLabel: "クォータニオン・当たり判定",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMQuaternionRotationAxis / XMQuaternionSlerp / TriangleTests::Intersects（回転・当たり判定）",
    signature: "XMVECTOR XMQuaternionRotationAxis(FXMVECTOR Axis, float Angle)\nXMVECTOR XMQuaternionSlerp(FXMVECTOR Q0, FXMVECTOR Q1, float t)\nbool TriangleTests::Intersects(FXMVECTOR Origin, FXMVECTOR Direction, FXMVECTOR V0, FXMVECTOR V1, FXMVECTOR V2, float& Dist)",
    keywords: ["XMQuaternionRotationAxis", "XMQuaternionSlerp", "XMMatrixRotationQuaternion", "TriangleTests", "Intersects", "当たり判定", "レイ", "クォータニオン", "回転"],
    oneLiner: "好きな軸まわりの回転と滑らかな回転補間（クォータニオン）、さらにレーザー光線（レイ）と三角形の当たり判定を行います。",
    formula: {
      expression: "クォータニオン: q = ( Axis.x·sin(θ/2), Axis.y·sin(θ/2), Axis.z·sin(θ/2), cos(θ/2) )\n球面補間 (Slerp): sin((1-t)Ω)/sinΩ · Q0 + sin(tΩ)/sinΩ · Q1",
      note: "回転軸と半分の角度 `θ/2` の sin/cos を組み合わせることで、どんな斜めの軸でも歪みなく回転させ、最短ルートで滑らかに向きを補間できます。"
    },
    explanation: "[[クォータニオン]]は XMVECTOR と同じ 4 要素データで、作ったあと `XMMatrixRotationQuaternion(q)` で[[行列]]に変換してワールド行列に組み込みます。また `#include <DirectXCollision.h>` を使うと、マウスクリックのレイ（光線）が床や壁の三角形に当たったかを判定できる `TriangleTests::Intersects` や、`BoundingBox`（直方体）・`BoundingSphere`（球）の当たり判定クラスがすぐ使えます。",
    params: [
      { name: "Axis, Angle", desc: "回転の軸となるベクトル（例: Y軸なら (0,1,0)）と回転角（ラジアン）" },
      { name: "Q0, Q1, t", desc: "開始姿勢 Q0、目標姿勢 Q1、補間割合 t (0.0〜1.0)" },
      { name: "Origin, Direction", desc: "光線の出発点と向き（Direction は必ず長さ1に正規化済み）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
#include <DirectXCollision.h>
using namespace DirectX;

void QuatAndRaySample() {
    // 1. Y軸まわりに 0度 → 90度 の中間の姿勢を滑らかに作る
    XMVECTOR q0 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), 0.0f);
    XMVECTOR q1 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(90.0f));
    XMVECTOR qMid = XMQuaternionSlerp(q0, q1, 0.5f);
    XMMATRIX rotMat = XMMatrixRotationQuaternion(qMid);

    // 2. 光線(レイ)と三角形の当たり判定
    XMVECTOR rayOrigin = XMVectorSet(0, 5, 0, 1);
    XMVECTOR rayDir    = XMVector3Normalize(XMVectorSet(0, -1, 0, 0));
    float dist = 0.0f;
    bool hit = TriangleTests::Intersects(
        rayOrigin, rayDir,
        XMVectorSet(-2, 0,  2, 1),
        XMVectorSet( 2, 0,  2, 1),
        XMVectorSet( 0, 0, -2, 1),
        dist
    );
    (void)rotMat; (void)hit;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
#include <DirectXCollision.h>
using namespace DirectX;

void QuatAndRaySample() {
    // 1. Y軸まわりに 0度 → 90度 の中間の姿勢を滑らかに作る
    XMVECTOR q0 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), 0.0f);
    XMVECTOR q1 = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(90.0f));
    XMVECTOR qMid = XMQuaternionSlerp(q0, q1, 0.5f);
    XMMATRIX rotMat = XMMatrixRotationQuaternion(qMid);

    // 2. 光線(レイ)と三角形の当たり判定
    XMVECTOR rayOrigin = XMVectorSet(0, 5, 0, 1);
    XMVECTOR rayDir    = XMVector3Normalize(XMVectorSet(0, -1, 0, 0));
    float dist = 0.0f;
    bool hit = TriangleTests::Intersects(
        rayOrigin, rayDir,
        XMVectorSet(-2, 0,  2, 1),
        XMVectorSet( 2, 0,  2, 1),
        XMVectorSet( 0, 0, -2, 1),
        dist
    );
    (void)rotMat; (void)hit;
}`
      }
    },
    tips: "`TriangleTests::Intersects` の `Direction` 引数は長さが 1.0 でないと判定や距離 `dist` が狂うため、必ず `XMVector3Normalize` してから渡してください。",
    terms: ["クォータニオン", "行列", "ラジアン", "単位ベクトル"],
    related: [
      { id: "dxmath-matrix-rot", label: "XMMatrixRotationX/Y/Z（通常の回転行列）" },
      { id: "dxmath-vector-length-sq", label: "XMVector3LengthSq（シンプルな球の当たり判定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 18. DirectX 基礎: デバイス & スワップチェーン作成
  // =========================================================================
  {
    id: "dx-init-device",
    group: "directx",
    category: "dx-init",
    categoryLabel: "DirectX 基礎（初期化・画面表示）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "デバイス & スワップチェーン作成（DirectX を起動する最初の準備）",
    signature: "HRESULT D3D11CreateDeviceAndSwapChain(...)\nHRESULT D3D12CreateDevice(IUnknown* pAdapter, D3D_FEATURE_LEVEL MinFeatureLevel, REFIID riid, void** ppDevice)",
    keywords: ["D3D11CreateDeviceAndSwapChain", "D3D12CreateDevice", "CreateSwapChainForHwnd", "初期化", "デバイス", "スワップチェーン", "起動", "ComPtr"],
    oneLiner: "GPU を操作する司令塔（デバイス）と、ウィンドウに絵を映す仕組み（[[スワップチェーン]]）を作ります。",
    formula: {
      expression: "Device (GPUの窓口) + SwapChain (裏画面・表画面のペア)  ──▶  ウィンドウへ絵が出せる状態",
      note: "関数というより「初期化手順」です。DX11 は1つの関数でまとめて作れ、DX12 はデバイス・キュー・スワップチェーンを順番に作ります。"
    },
    explanation: "DirectX で画面に何かを描く前に、一番最初に1回だけ呼ぶ初期化処理です。[[COM]] オブジェクトの後片付け漏れを防ぐため、`Microsoft::WRL::ComPtr` に結果を受け取るのが安全です。",
    params: [
      { name: "hwnd", desc: "絵を描きたい Windows ウィンドウのハンドル（HWND）" },
      { name: "BufferCount", desc: "スワップチェーンが持つ裏表画面の枚数（通常 2 枚）" },
      { name: "ppDevice / ppSwapChain", desc: "作られたオブジェクトを受け取る [[ComPtr]] のアドレス" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <d3d11.h>
#include <wrl/client.h>
using Microsoft::WRL::ComPtr;

ComPtr<ID3D11Device> device;
ComPtr<ID3D11DeviceContext> context;
ComPtr<IDXGISwapChain> swapChain;

DXGI_SWAP_CHAIN_DESC scd = {};
scd.BufferCount = 2;
scd.BufferDesc.Width  = 1280;
scd.BufferDesc.Height = 720;
scd.BufferDesc.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
scd.BufferUsage  = DXGI_USAGE_RENDER_TARGET_OUTPUT;
scd.OutputWindow = hwnd;
scd.SampleDesc.Count = 1;
scd.Windowed = TRUE;

HRESULT hr = D3D11CreateDeviceAndSwapChain(
    nullptr, D3D_DRIVER_TYPE_HARDWARE, nullptr, 0,
    nullptr, 0, D3D11_SDK_VERSION,
    &scd, &swapChain, &device, nullptr, &context);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <d3d12.h>
#include <dxgi1_6.h>
#include <wrl/client.h>
using Microsoft::WRL::ComPtr;

ComPtr<IDXGIFactory6> factory;
ComPtr<ID3D12Device> device;
ComPtr<ID3D12CommandQueue> queue;
ComPtr<IDXGISwapChain3> swapChain;

CreateDXGIFactory1(IID_PPV_ARGS(&factory));
D3D12CreateDevice(nullptr, D3D_FEATURE_LEVEL_11_0, IID_PPV_ARGS(&device));

D3D12_COMMAND_QUEUE_DESC qd = {};
device->CreateCommandQueue(&qd, IID_PPV_ARGS(&queue));

DXGI_SWAP_CHAIN_DESC1 scd = {};
scd.Width = 1280; scd.Height = 720;
scd.Format = DXGI_FORMAT_R8G8B8A8_UNORM;
scd.SampleDesc.Count = 1;
scd.BufferUsage = DXGI_USAGE_RENDER_TARGET_OUTPUT;
scd.BufferCount = 2;
scd.SwapEffect = DXGI_SWAP_EFFECT_FLIP_DISCARD;

ComPtr<IDXGISwapChain1> sc1;
factory->CreateSwapChainForHwnd(queue.Get(), hwnd, &scd, nullptr, nullptr, &sc1);
sc1.As(&swapChain);`
      }
    },
    tips: "構造体（`DXGI_SWAP_CHAIN_DESC` など）を作るときは必ず `= {};` でゼロ初期化してください。未初期化のゴミ値が入っているとエラーになります。",
    terms: ["スワップチェーン", "COM", "ComPtr"],
    related: [
      { id: "dx-clear-present", label: "ClearRenderTargetView / Present（画面クリアと表示）" },
      { id: "dx-viewport", label: "RSSetViewports（描画範囲の設定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/direct3d11/overviews-direct3d-11-devices-initialize"
  },

  // =========================================================================
  // 19. DirectX 基礎: 画面クリア & 表示
  // =========================================================================
  {
    id: "dx-clear-present",
    group: "directx",
    category: "dx-init",
    categoryLabel: "DirectX 基礎（初期化・画面表示）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "ClearRenderTargetView / Present（画面を色で塗りつぶして表示する）",
    signature: "void ClearRenderTargetView(RTV, const FLOAT ColorRGBA[4])\nHRESULT IDXGISwapChain::Present(UINT SyncInterval, UINT Flags)",
    keywords: ["ClearRenderTargetView", "Present", "画面クリア", "塗りつぶし", "背景色", "表示", "フレームループ", "描画"],
    oneLiner: "毎フレーム最初に指定の色（RGBA）で裏画面をリセットし、描き終わったら `Present` でウィンドウへ表示します。",
    formula: {
      expression: "ColorRGBA = { Red (0〜1), Green (0〜1), Blue (0〜1), Alpha (0〜1) }\n例: 濃い青 = { 0.1f, 0.2f, 0.4f, 1.0f }",
      note: "色は 0〜255 ではなく、0.0f〜1.0f の小数で指定します（例：128 なら `128.0f / 255.0f`）。"
    },
    explanation: "ゲームのメインループは毎秒 60 回以上「①画面を単色で消す（Clear）→ ②キャラを描く（Draw）→ ③表画面に出す（Present）」を繰り返します。クリアを忘れると前のフレームの絵が残って残像だらけになります。",
    params: [
      { name: "ColorRGBA[4]", desc: "赤・緑・青・不透明度の4つの float 配列（0.0f〜1.0f）" },
      { name: "SyncInterval", desc: "1 にすると垂直同期（60Hz などモニターと同期）、0 なら待機なし" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `// 1. 紺色で裏画面をクリア
const float clearColor[4] = { 0.1f, 0.2f, 0.4f, 1.0f };
context->OMSetRenderTargets(1, rtv.GetAddressOf(), nullptr);
context->ClearRenderTargetView(rtv.Get(), clearColor);

// 2. （ここに Draw などの描画処理を書く）

// 3. 裏画面を表に切り替えて表示（垂直同期あり）
swapChain->Present(1, 0);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `const float clearColor[4] = { 0.1f, 0.2f, 0.4f, 1.0f };
// バックバッファを描画状態へ変更してクリア
D3D12_RESOURCE_BARRIER b = {}; // PRESENT -> RENDER_TARGET
// ... cmdList->ResourceBarrier(1, &b);
cmdList->OMSetRenderTargets(1, &rtvHandle, FALSE, nullptr);
cmdList->ClearRenderTargetView(rtvHandle, clearColor, 0, nullptr);
// ... 描画後に RENDER_TARGET -> PRESENT へ戻して Close() & ExecuteCommandLists()
swapChain->Present(1, 0);`
      }
    },
    tips: "最初の画面確認では、まずこの「好きな色で塗りつぶして表示する」ところまで動けば DirectX の初期化は成功です！",
    terms: ["スワップチェーン"],
    related: [
      { id: "dx-init-device", label: "デバイス & スワップチェーン作成" },
      { id: "dx-draw", label: "Draw / DrawIndexed（図形を描画する）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/dxgi/nf-dxgi-idxgiswapchain-present"
  },

  // =========================================================================
  // 20. DirectX 基礎: バッファ作成
  // =========================================================================
  {
    id: "dx-create-buffer",
    group: "directx",
    category: "dx-draw",
    categoryLabel: "DirectX 基礎（バッファと描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "CreateBuffer / CreateCommittedResource（頂点バッファ・定数バッファを作る）",
    signature: "HRESULT ID3D11Device::CreateBuffer(const D3D11_BUFFER_DESC*, const D3D11_SUBRESOURCE_DATA*, ID3D11Buffer**)\nHRESULT ID3D12Device::CreateCommittedResource(...)",
    keywords: ["CreateBuffer", "CreateCommittedResource", "頂点バッファ", "定数バッファ", "インデックスバッファ", "VRAM", "バッファ"],
    oneLiner: "ポリゴンの座標配列（[[頂点バッファ]]）や、変換行列（[[定数バッファ]]）を GPU の [[VRAM]] に確保する関数です。",
    formula: {
      expression: "必要なメモリ容量 (ByteWidth) = 1要素のサイズ(sizeof) × 個数\n※ 定数バッファのサイズは DX11: 16の倍数 / DX12: 256の倍数 に切り上げ必須",
      note: "切り上げ計算式: `(sizeof(Data) + 255) & ~255`（DX12の場合）または `(sizeof(Data) + 15) & ~15`（DX11の場合）"
    },
    explanation: "C++ の配列は CPU 側のメモリにありますが、GPU が高速に描画するには GPU 側（[[VRAM]]）にバッファを作ってデータをコピーしておく必要があります。",
    params: [
      { name: "ByteWidth / Width", desc: "確保するメモリの合計バイト数" },
      { name: "pInitialData", desc: "最初から入れたい頂点配列などのアドレス（後から書き込むなら nullptr）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `struct Vertex { float x, y, z; };
Vertex tri[3] = { {0, 0.5f, 0}, {0.5f, -0.5f, 0}, {-0.5f, -0.5f, 0} };

D3D11_BUFFER_DESC bd = {};
bd.ByteWidth = sizeof(tri);
bd.Usage     = D3D11_USAGE_DEFAULT;
bd.BindFlags = D3D11_BIND_VERTEX_BUFFER;

D3D11_SUBRESOURCE_DATA initData = { tri, 0, 0 };
ComPtr<ID3D11Buffer> vertexBuffer;
device->CreateBuffer(&bd, &initData, &vertexBuffer);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `D3D12_HEAP_PROPERTIES hp = {};
hp.Type = D3D12_HEAP_TYPE_UPLOAD; // CPUから書き込みやすいヒープ

D3D12_RESOURCE_DESC rd = {};
rd.Dimension = D3D12_RESOURCE_DIMENSION_BUFFER;
rd.Width = sizeof(tri);
rd.Height = 1; rd.DepthOrArraySize = 1; rd.MipLevels = 1;
rd.SampleDesc.Count = 1;
rd.Layout = D3D12_TEXTURE_LAYOUT_ROW_MAJOR;

ComPtr<ID3D12Resource> vertexBuffer;
device->CreateCommittedResource(
    &hp, D3D12_HEAP_FLAG_NONE, &rd,
    D3D12_RESOURCE_STATE_GENERIC_READ, nullptr, IID_PPV_ARGS(&vertexBuffer));`
      }
    },
    tips: "定数バッファを作る際、サイズを 16バイト（DX12は256バイト）の倍数に揃えておかないと `E_INVALIDARG` で作成に失敗します。",
    terms: ["頂点バッファ", "インデックスバッファ", "定数バッファ", "VRAM"],
    related: [
      { id: "dx-draw", label: "Draw / DrawIndexed（作ったバッファを描画）" },
      { id: "dxmath-matrix-ops", label: "XMMatrixTranspose（定数バッファへ送る前の転置）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11device-createbuffer"
  },

  // =========================================================================
  // 21. DirectX 基礎: 描画実行
  // =========================================================================
  {
    id: "dx-draw",
    group: "directx",
    category: "dx-draw",
    categoryLabel: "DirectX 基礎（バッファと描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "Draw / DrawIndexed（頂点データからポリゴンを描画する）",
    signature: "void Draw(UINT VertexCount, UINT StartVertexLocation)\nvoid DrawIndexed(UINT IndexCount, UINT StartIndexLocation, INT BaseVertexLocation)",
    keywords: ["Draw", "DrawIndexed", "DrawInstanced", "DrawIndexedInstanced", "描画", "三角形", "ポリゴン", "頂点バッファ", "インデックスバッファ"],
    oneLiner: "設定した[[頂点バッファ]]やシェーダーを使って、GPU に「今すぐ画面に三角形を描け！」と命令を出します。",
    formula: {
      expression: "描かれる三角形の枚数 = VertexCount / 3  （Triangle List 設定時）\nインデックスありの場合: 描かれる三角形の枚数 = IndexCount / 3",
      note: "たとえば四角形（三角形2枚）をインデックス付きで描くなら `IndexCount = 6` を渡します。"
    },
    explanation: "[[頂点バッファ]]・シェーダー・[[ビューポート]]などをすべてセットし終えた最後に呼びます。頂点の順番だけでそのまま描くのが `Draw`、[[インデックスバッファ]]の番号を使って頂点を共有しながら描くのが `DrawIndexed` です（DX12 では `DrawInstanced` / `DrawIndexedInstanced` を使います）。",
    params: [
      { name: "VertexCount / IndexCount", desc: "描画に使う頂点の数（またはインデックス番号の数）" },
      { name: "StartVertexLocation", desc: "バッファの先頭から何番目の頂点から描き始めるか（通常は 0）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `// トポロジ（3頂点で1つの三角形）と頂点バッファをセットして描画
UINT stride = sizeof(Vertex), offset = 0;
context->IASetPrimitiveTopology(D3D11_PRIMITIVE_TOPOLOGY_TRIANGLELIST);
context->IASetVertexBuffers(0, 1, vertexBuffer.GetAddressOf(), &stride, &offset);

// 三角形1枚（頂点3個）を描画
context->Draw(3, 0);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `// DX12 では引数が「インスタンス数=1」を含む DrawInstanced になる
cmdList->IASetPrimitiveTopology(D3D_PRIMITIVE_TOPOLOGY_TRIANGLELIST);
cmdList->IASetVertexBuffers(0, 1, &vbView);

// 三角形1枚（頂点3個 × 1インスタンス）を描画
cmdList->DrawInstanced(3, 1, 0, 0);`
      }
    },
    tips: "Draw を呼んでいるのに画面が真っ黒なときは、①頂点データの並び（時計回り）、②WVP行列の転置、③[[ビューポート]]の設定忘れ の3つを最初に確認しましょう。",
    terms: ["頂点バッファ", "インデックスバッファ", "ビューポート"],
    related: [
      { id: "dx-create-buffer", label: "CreateBuffer（頂点バッファ作成）" },
      { id: "dx-viewport", label: "RSSetViewports（描画範囲の設定）" },
      { id: "dx-clear-present", label: "Present（描画結果を画面に出す）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-draw"
  },

  // =========================================================================
  // 22. DirectX 基礎: ビューポート設定
  // =========================================================================
  {
    id: "dx-viewport",
    group: "directx",
    category: "dx-draw",
    categoryLabel: "DirectX 基礎（バッファと描画）",
    versions: ["dx11", "dx12"],
    badge: "DX11 / DX12",
    title: "RSSetViewports（画面内の描画範囲・サイズを指定する）",
    signature: "void RSSetViewports(UINT NumViewports, const D3D11_VIEWPORT* pViewports)",
    keywords: ["RSSetViewports", "D3D11_VIEWPORT", "D3D12_VIEWPORT", "ビューポート", "画面サイズ", "描画範囲", "画面が真っ黒"],
    oneLiner: "ウィンドウの「どこからどこまでの幅・高さ」に描画結果を映し出すかを設定します。",
    formula: {
      expression: "画面X = (ndcX + 1) × 0.5 × Width + TopLeftX\n画面Y = (1 - ndcY) × 0.5 × Height + TopLeftY",
      note: "シェーダーが出した `-1 〜 +1` の座標を、実際のピクセル座標（例: `0 〜 1280`、`0 〜 720`）へ引き伸ばす計算式です。"
    },
    explanation: "[[ビューポート]]を設定しないと幅・高さが 0 のままになり、どれだけ描画しても画面が真っ黒になります。画面全体に映す場合は `TopLeftX=0, TopLeftY=0, Width=1280, Height=720, MinDepth=0.0f, MaxDepth=1.0f` を指定します。",
    params: [
      { name: "Width / Height", desc: "描画領域の横幅・縦幅（ピクセル単位）" },
      { name: "MinDepth / MaxDepth", desc: "奥行きの範囲（必ず 0.0f と 1.0f にする）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `D3D11_VIEWPORT vp = {};
vp.TopLeftX = 0.0f;
vp.TopLeftY = 0.0f;
vp.Width    = 1280.0f;
vp.Height   = 720.0f;
vp.MinDepth = 0.0f;
vp.MaxDepth = 1.0f;

context->RSSetViewports(1, &vp);`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `D3D12_VIEWPORT vp = {};
vp.TopLeftX = 0.0f;
vp.TopLeftY = 0.0f;
vp.Width    = 1280.0f;
vp.Height   = 720.0f;
vp.MinDepth = 0.0f;
vp.MaxDepth = 1.0f;

// DX12 はシザー矩形 (RSSetScissorRects) もセットで必要
D3D12_RECT scissor = { 0, 0, 1280, 720 };
cmdList->RSSetViewports(1, &vp);
cmdList->RSSetScissorRects(1, &scissor);`
      }
    },
    tips: "DirectX 12 では `RSSetViewports` だけでなく `RSSetScissorRects`（切り抜き範囲）も一緒にセットしないと何も描画されないので注意しましょう。",
    terms: ["ビューポート", "HLSL"],
    related: [
      { id: "dx-draw", label: "Draw / DrawIndexed（描画実行）" },
      { id: "dxmath-matrix-camera", label: "XMMatrixPerspectiveFovLH（縦横比の指定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/api/d3d11/nf-d3d11-id3d11devicecontext-rssetviewports"
  }
];
