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
  },
  "法線": {
    term: "法線",
    reading: "ほうせん (Normal)",
    short: "壁や地面などの「面がどちら向きを向いているか」を表す垂直なベクトル。",
    detail: "太陽の光の当たり具合や、ボールが壁に当たって跳ね返る向きを計算するために必須の長さ 1 のベクトルです。"
  },
  "反射ベクトル": {
    term: "反射ベクトル",
    reading: "Reflection Vector",
    short: "ボールや光線が壁に当たって「跳ね返ったあとの向き」を表すベクトル。",
    detail: "進行方向ベクトル I と壁の法線ベクトル N があれば、XMVector3Reflect(I, N) で跳ね返り方向を一発で求められます。"
  },
  "AABB": {
    term: "AABB",
    reading: "Axis-Aligned Bounding Box (軸平行境界ボックス)",
    short: "X・Y・Z 軸にまっすぐ沿った、回転しないシンプルな四角い当たり判定の箱。",
    detail: "DirectXCollision.h の BoundingBox がこれにあたります。回転しないぶん計算がとても速く、建物やブロックの当たり判定によく使われます。"
  },
  "OBB": {
    term: "OBB",
    reading: "Oriented Bounding Box (有向境界ボックス)",
    short: "モデルの向きに合わせて斜めに回転できる四角い当たり判定の箱。",
    detail: "DirectXCollision.h の BoundingOrientedBox がこれにあたります。車や剣など回転する物体の当たり判定に使います。"
  },
  "UV座標": {
    term: "UV座標",
    reading: "ユーブイざひょう (Texture Coordinates)",
    short: "テクスチャ画像の「どの位置（左上 0,0 〜 右下 1,1）を貼り付けるか」の 2D 座標。",
    detail: "横方向を U、縦方向を V と呼びます。たとえば 0.5, 0.5 は画像のちょうど真ん中の色を指します。"
  },
  "アルファブレンド": {
    term: "アルファブレンド",
    reading: "Alpha Blending",
    short: "画像の透明度（Alpha）に応じて、奥の背景色と手前の色を混ぜ合わせる仕組み。",
    detail: "PNG 画像の透明な部分を透かしたり、半透明のガラス・炎エフェクトを描いたりするときに BlendState で有効にします。"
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
  // 2-2. DirectXMath: 2D / 4D 型とロード・ストア
  // =========================================================================
  {
    id: "dxmath-load-store-2d-4d",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMLoadFloat2 / XMStoreFloat2 / XMLoadFloat4 / XMStoreFloat4（2D・4D変換）",
    signature: "XMVECTOR XMLoadFloat2(const XMFLOAT2* pSource)\nvoid XMStoreFloat4(XMFLOAT4* pDestination, FXMVECTOR V)",
    keywords: ["XMLoadFloat2", "XMStoreFloat2", "XMLoadFloat4", "XMStoreFloat4", "XMFLOAT2", "XMFLOAT4", "2D", "色", "クォータニオン"],
    oneLiner: "2D座標（XMFLOAT2）や色・クォータニオン（XMFLOAT4）を、計算用の XMVECTOR に出し入れします。",
    formula: {
      expression: "XMFLOAT2 { x, y }       ──(XMLoadFloat2)──▶  XMVECTOR (x, y, 0, 0)\nXMFLOAT4 { x, y, z, w } ──(XMLoadFloat4)──▶  XMVECTOR (x, y, z, w)",
      note: "2D ゲームでは XMFLOAT2、3D では XMFLOAT3、RGBA 色やクォータニオンでは XMFLOAT4 を使い分けます。"
    },
    explanation: "[[XMFLOAT3]] と同じように、2D 座標（スプライト位置や [[UV座標]]）は `XMFLOAT2`、4つの数値（RGBA カラーや[[クォータニオン]]）は `XMFLOAT4` で保存し、計算時だけ `XMLoadFloat2` / `XMLoadFloat4` で読み込みます。",
    params: [
      { name: "pSource", desc: "読み込み元の XMFLOAT2 または XMFLOAT4 の[[ポインタ]]" },
      { name: "pDestination", desc: "書き戻し先の XMFLOAT2 または XMFLOAT4 のポインタ" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT2 Move2D(const XMFLOAT2& pos2d, const XMFLOAT2& vel2d) {
    XMVECTOR p = XMLoadFloat2(&pos2d);
    XMVECTOR v = XMLoadFloat2(&vel2d);
    XMFLOAT2 out;
    XMStoreFloat2(&out, XMVectorAdd(p, v));
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT2 Move2D(const XMFLOAT2& pos2d, const XMFLOAT2& vel2d) {
    XMVECTOR p = XMLoadFloat2(&pos2d);
    XMVECTOR v = XMLoadFloat2(&vel2d);
    XMFLOAT2 out;
    XMStoreFloat2(&out, XMVectorAdd(p, v));
    return out;
}`
      }
    },
    tips: "int 型の整数座標（画面ピクセルなど）を入れたいときは `XMINT2` + `XMLoadSInt2` もあります。",
    terms: ["XMVECTOR", "ポインタ", "UV座標", "クォータニオン"],
    related: [
      { id: "dxmath-load-store", label: "XMLoadFloat3 / XMStoreFloat3（3D用）" },
      { id: "dxmath-vector2-ops", label: "XMVector2Length / Normalize（2D計算）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 2-3. DirectXMath: 行列のロード・ストア
  // =========================================================================
  {
    id: "dxmath-load-store-matrix",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMFLOAT4X4 / XMLoadFloat4x4 / XMStoreFloat4x4（行列の保存と読み込み）",
    signature: "XMMATRIX XMLoadFloat4x4(const XMFLOAT4X4* pSource)\nvoid XMStoreFloat4x4(XMFLOAT4X4* pDestination, FXMMATRIX M)",
    keywords: ["XMFLOAT4X4", "XMLoadFloat4x4", "XMStoreFloat4x4", "XMMATRIX", "行列保存", "定数バッファ"],
    oneLiner: "4×4 の[[行列]]をクラスのメンバ変数や[[定数バッファ]]に保存するときに `XMFLOAT4X4` へ変換して出し入れします。",
    formula: {
      expression: "XMFLOAT4X4 (4×4 float 配列)  ◀──XMLoadFloat4x4 / XMStoreFloat4x4──▶  XMMATRIX [SIMD]",
      note: "XMVECTOR を XMFLOAT3 に保存するのと同じで、XMMATRIX を構造体に保存するときは必ず XMFLOAT4X4 を使います。"
    },
    explanation: "カメラのビュー行列や定数バッファに送る WVP 行列をクラスに保存するとき、[[XMMATRIX]] をそのままメンバ変数にするとクラッシュの原因になります。メンバは `XMFLOAT4X4` にして、計算時だけ `XMLoadFloat4x4` を使いましょう。",
    params: [
      { name: "pSource", desc: "読み込み元の XMFLOAT4X4 変数のアドレス" },
      { name: "pDestination / M", desc: "保存先の XMFLOAT4X4 アドレスと、計算結果の XMMATRIX" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

struct Camera {
    XMFLOAT4X4 view; // 保存は XMFLOAT4X4
};

void SaveIdentityView(Camera& cam) {
    XMMATRIX m = XMMatrixIdentity();
    XMStoreFloat4x4(&cam.view, m);
    XMMATRIX loaded = XMLoadFloat4x4(&cam.view);
    (void)loaded;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

struct Camera {
    XMFLOAT4X4 view; // 保存は XMFLOAT4X4
};

void SaveIdentityView(Camera& cam) {
    XMMATRIX m = XMMatrixIdentity();
    XMStoreFloat4x4(&cam.view, m);
    XMMATRIX loaded = XMLoadFloat4x4(&cam.view);
    (void)loaded;
}`
      }
    },
    tips: "定数バッファ構造体の `XMFLOAT4X4 wvp;` に書き込む直前に `XMStoreFloat4x4(&cb.wvp, XMMatrixTranspose(wvp));` するのが定番の書き方です。",
    terms: ["XMMATRIX", "行列", "定数バッファ"],
    related: [
      { id: "dxmath-matrix-ops", label: "XMMatrixTranspose（転置して保存）" },
      { id: "dx-update-cbuffer", label: "UpdateSubresource / Map（定数バッファ送信）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 2-4. DirectXMath: 1要素だけの書き換え・複製
  // =========================================================================
  {
    id: "dxmath-vector-set-xyz",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSetX / SetY / SetZ / XMVectorSplatX（1成分だけ書き換え・複製）",
    signature: "XMVECTOR XMVectorSetY(FXMVECTOR V, float y)\nXMVECTOR XMVectorSplatX(FXMVECTOR V)",
    keywords: ["XMVectorSetX", "XMVectorSetY", "XMVectorSetZ", "XMVectorSetW", "XMVectorSplatX", "SplatY", "Yを0にする", "書き換え"],
    oneLiner: "XMVECTOR の「y 成分だけ 0 にする」など1要素だけを書き換えたり、x の値を 4 要素すべてにコピー（Splat）します。",
    formula: {
      expression: "XMVectorSetY((x, y, z, w), 0) = (x, 0, z, w)\nXMVectorSplatX((x, y, z, w))  = (x, x, x, x)",
      note: "たとえば「斜め向きのカメラ方向から Y 成分だけ 0 にして水平移動方向を作る」ときに `XMVectorSetY(forward, 0.0f)` が便利です。"
    },
    explanation: "キャラクターをカメラの向きに合わせて地面上を歩かせたいとき、カメラが少し下を向いていると前方向ベクトルに下向き(-Y)が含まれます。`XMVectorSetY(camForward, 0.0f)` してから正規化すれば水平な前方向が作れます。",
    params: [
      { name: "V", desc: "元になる XMVECTOR" },
      { name: "y (x/z/w)", desc: "新しく置き換えたい float 値" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR GetHorizontalForward(FXMVECTOR camForward) {
    // Y(高さ成分)だけを 0 にして水平な向きに直す
    XMVECTOR flat = XMVectorSetY(camForward, 0.0f);
    return XMVector3Normalize(flat);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR GetHorizontalForward(FXMVECTOR camForward) {
    // Y(高さ成分)だけを 0 にして水平な向きに直す
    XMVECTOR flat = XMVectorSetY(camForward, 0.0f);
    return XMVector3Normalize(flat);
}`
      }
    },
    tips: "`XMVectorSetY` は元の変数を直接変えるのではなく、Y だけ変わった新しい XMVECTOR を返すので、必ず戻り値を受け取ってください。",
    terms: ["XMVECTOR", "単位ベクトル"],
    related: [
      { id: "dxmath-vector-set", label: "XMVectorSet / XMVectorGetX" },
      { id: "dxmath-vector-normalize", label: "XMVector3Normalize（水平化後の正規化）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 2-5. DirectXMath: 要素の並び替え（Swizzle / Permute）
  // =========================================================================
  {
    id: "dxmath-vector-swizzle",
    group: "dxmath",
    category: "dxmath-types",
    categoryLabel: "型と変換（基本）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSwizzle / XMVectorPermute（x, y, z, w の順番入れ替え）",
    signature: "XMVECTOR XMVectorSwizzle(FXMVECTOR V, uint32_t E0, uint32_t E1, uint32_t E2, uint32_t E3)",
    keywords: ["XMVectorSwizzle", "XMVectorPermute", "スウィズル", "成分入れ替え", "SIMD"],
    oneLiner: "ベクトルの中の `(x, y, z, w)` を好きな順番（例: `(x, z, y, w)` や `(z, z, z, z)`）に一瞬で並び替えます。",
    formula: {
      expression: "XMVectorSwizzle((x, y, z, w), 0, 2, 1, 3)  =  (x, z, y, w)\n※ 0=X, 1=Y, 2=Z, 3=W を表す",
      note: "HLSL の `vec.xzyw` と同じ感覚で、C++ 上でも [[SIMD]] 命令1回で要素を入れ替えられます。"
    },
    explanation: "Blender など右手座標系のデータから Y 軸と Z 軸を入れ替えたり、2 つのベクトルの成分を混ぜ合わせたり（`XMVectorPermute`）するときに使います。",
    params: [
      { name: "V", desc: "並び替えたい XMVECTOR" },
      { name: "E0..E3", desc: "新しい x, y, z, w に入れる元の位置番号（0〜3 または XM_SWIZZLE_X..W）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR SwapYZ(FXMVECTOR v) {
    // Y(1) と Z(2) を入れ替えた (x, z, y, w) を作る
    return XMVectorSwizzle<0, 2, 1, 3>(v);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR SwapYZ(FXMVECTOR v) {
    // Y(1) と Z(2) を入れ替えた (x, z, y, w) を作る
    return XMVectorSwizzle<0, 2, 1, 3>(v);
}`
      }
    },
    tips: "`XMVectorSwizzle<0, 2, 1, 3>(v)` のように `<...>` でテンプレート版を呼ぶと、コンパイル時に最適化されてさらに高速になります。",
    terms: ["XMVECTOR", "SIMD"],
    related: [
      { id: "dxmath-vector-set-xyz", label: "XMVectorSetY / SplatX（1成分変更）" },
      { id: "dxmath-vector-set", label: "XMVectorSet / GetX" }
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
  // 6-2. DirectXMath: 要素ごとの掛け算・割り算
  // =========================================================================
  {
    id: "dxmath-vector-mul-div",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorMultiply / XMVectorDivide（要素ごとの掛け算・割り算）",
    signature: "XMVECTOR XMVectorMultiply(FXMVECTOR V1, FXMVECTOR V2)\nXMVECTOR XMVectorDivide(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVectorMultiply", "XMVectorDivide", "掛け算", "割り算", "乗算", "除算", "減衰", "摩擦"],
    oneLiner: "2つのベクトルを x×x, y×y, z×z, w×w のように同じ要素同士で掛け算・割り算します。",
    formula: {
      expression: "Multiply = ( V1.x × V2.x ,  V1.y × V2.y ,  V1.z × V2.z ,  V1.w × V2.w )\nDivide   = ( V1.x / V2.x ,  V1.y / V2.y ,  V1.z / V2.z ,  V1.w / V2.w )",
      note: "X, Y, Z ごとに違う倍率（例: 横は 0.9 倍で減速、縦の落下は 1.0 倍のまま）を掛けたいときに便利です。"
    },
    explanation: "`XMVectorScale` は全要素に同じ 1 つの数字を掛けますが、`XMVectorMultiply` は軸ごとに異なる倍率を掛けられます。色同士を混ぜる（乗算）計算や、空気抵抗・摩擦で X/Z 成分だけ減速させる処理によく使います。",
    params: [
      { name: "V1, V2", desc: "計算対象の 2 つの XMVECTOR（Divide では V2 に 0 を入れないこと）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR ApplyFriction(FXMVECTOR velocity) {
    // X と Z (横移動) だけ 0.9 倍に減速し、Y (落下速度) はそのまま
    XMVECTOR damping = XMVectorSet(0.9f, 1.0f, 0.9f, 1.0f);
    return XMVectorMultiply(velocity, damping);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMVECTOR ApplyFriction(FXMVECTOR velocity) {
    // X と Z (横移動) だけ 0.9 倍に減速し、Y (落下速度) はそのまま
    XMVECTOR damping = XMVectorSet(0.9f, 1.0f, 0.9f, 1.0f);
    return XMVectorMultiply(velocity, damping);
}`
      }
    },
    tips: "掛け算したい全要素が同じ数字なら、`XMVectorScale(v, 0.9f)` のほうが `XMVectorSet` を作らなくて済みます。",
    terms: ["XMVECTOR", "SIMD"],
    related: [
      { id: "dxmath-vector-scale", label: "XMVectorScale（全要素に同じ倍率）" },
      { id: "dxmath-vector-muladd", label: "XMVectorMultiplyAdd（掛けて足す）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-3. DirectXMath: 積和演算（MultiplyAdd）
  // =========================================================================
  {
    id: "dxmath-vector-muladd",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorMultiplyAdd（掛けてから足す「V1×V2＋V3」を1命令で計算）",
    signature: "XMVECTOR XMVectorMultiplyAdd(FXMVECTOR V1, FXMVECTOR V2, FXMVECTOR V3)",
    keywords: ["XMVectorMultiplyAdd", "積和", "FMA", "移動", "レイ", "直線上の点"],
    oneLiner: "`V1 × V2 ＋ V3` をひとまとめに計算します。`位置 ＋ 速度 × 時間` や光線上の点 `Origin + Dir * t` の計算そのものです。",
    formula: {
      expression: "Result = (V1 × V2) + V3   =  ( V1.x·V2.x + V3.x , ... )",
      note: "たとえば `Origin + Dir * t` を計算したいとき、`XMVectorMultiplyAdd(dir, XMVectorReplicate(t), origin)` と書けます。"
    },
    explanation: "ゲームプログラムでは「A に B を掛けて C を足す」計算が大量に出てきます。`XMVectorMultiplyAdd` は CPU の積和演算命令（FMA）を活かして高速かつ高精度に計算できます。",
    params: [
      { name: "V1, V2", desc: "最初に掛け算する 2 つのベクトル" },
      { name: "V3", desc: "掛けた結果に足すベクトル" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 光線の原点 origin から方向 dir へ距離 dist 進んだ地点を求める
XMVECTOR GetRayHitPoint(FXMVECTOR origin, FXMVECTOR dir, float dist) {
    return XMVectorMultiplyAdd(dir, XMVectorReplicate(dist), origin);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 光線の原点 origin から方向 dir へ距離 dist 進んだ地点を求める
XMVECTOR GetRayHitPoint(FXMVECTOR origin, FXMVECTOR dir, float dist) {
    return XMVectorMultiplyAdd(dir, XMVectorReplicate(dist), origin);
}`
      }
    },
    tips: "`XMVectorNegativeMultiplySubtract(V1, V2, V3)` という「`V3 - (V1 × V2)`」を計算する兄弟関数もあります。",
    terms: ["XMVECTOR", "SIMD"],
    related: [
      { id: "dxmath-vector-add", label: "XMVectorAdd（足し算）" },
      { id: "dxmath-vector-mul-div", label: "XMVectorMultiply（掛け算）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-4. DirectXMath: 符号反転 & 絶対値
  // =========================================================================
  {
    id: "dxmath-vector-negate-abs",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorNegate / XMVectorAbs（逆向き反転と絶対値）",
    signature: "XMVECTOR XMVectorNegate(FXMVECTOR V)\nXMVECTOR XMVectorAbs(FXMVECTOR V)",
    keywords: ["XMVectorNegate", "XMVectorAbs", "反転", "逆向き", "絶対値", "符号", "マイナス"],
    oneLiner: "ベクトルの向きを真逆にする（プラスとマイナス反転）のが `Negate`、マイナスを取って全部プラスにするのが `Abs` です。",
    formula: {
      expression: "Negate = ( -V.x ,  -V.y ,  -V.z ,  -V.w )\nAbs    = ( |V.x| , |V.y| , |V.z| , |V.w| )",
      note: "「自分から見たカメラの後ろ向き」を作りたいときは `XMVectorNegate(forward)` 一発です。"
    },
    explanation: "壁にぶつかって跳ね返る前の符号反転や、2つの箱の距離の差を絶対値 `|A - B|` にして[[AABB]] 重なり判定をするときなどに使います。",
    params: [
      { name: "V", desc: "符号反転または絶対値にしたい XMVECTOR" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void NegateAndAbsSample(FXMVECTOR a, FXMVECTOR b) {
    XMVECTOR backward = XMVectorNegate(a);                  // -a (真後ろ)
    XMVECTOR absDiff  = XMVectorAbs(XMVectorSubtract(a, b)); // |a - b|
    (void)backward; (void)absDiff;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

void NegateAndAbsSample(FXMVECTOR a, FXMVECTOR b) {
    XMVECTOR backward = XMVectorNegate(a);                  // -a (真後ろ)
    XMVECTOR absDiff  = XMVectorAbs(XMVectorSubtract(a, b)); // |a - b|
    (void)backward; (void)absDiff;
}`
      }
    },
    tips: "DirectXMath の演算子を使えば `-v` とも書けます（`XMVectorNegate(v)` と同じ意味です）。",
    terms: ["XMVECTOR", "AABB"],
    related: [
      { id: "dxmath-vector-sub", label: "XMVectorSubtract（差を取る）" },
      { id: "dxmath-bounding-box", label: "BoundingBox（AABB 判定）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-5. DirectXMath: Min / Max / Clamp / Saturate
  // =========================================================================
  {
    id: "dxmath-vector-min-max-clamp",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorMin / XMVectorMax / XMVectorClamp / XMVectorSaturate（範囲制限）",
    signature: "XMVECTOR XMVectorClamp(FXMVECTOR V, FXMVECTOR Min, FXMVECTOR Max)\nXMVECTOR XMVectorSaturate(FXMVECTOR V)",
    keywords: ["XMVectorMin", "XMVectorMax", "XMVectorClamp", "XMVectorSaturate", "クランプ", "範囲制限", "最小", "最大", "画面外防止"],
    oneLiner: "座標がマップや画面の外に出ないように最小値・最大値で止めたり、色を `0.0 〜 1.0` の範囲に丸めたりします。",
    formula: {
      expression: "Min(A, B)         = ( min(Ax,Bx), min(Ay,By), ... )\nMax(A, B)         = ( max(Ax,Bx), max(Ay,By), ... )\nClamp(V, Mn, Mx)  = min(max(V, Mn), Mx)\nSaturate(V)       = Clamp(V, 0.0f, 1.0f)",
      note: "4つの成分すべてを一気に範囲制限できるため、プレイヤーの移動範囲制限や色計算で重宝します。"
    },
    explanation: "`XMVectorClamp` を使うと `if (pos.x < -10) pos.x = -10; if (pos.x > 10) pos.x = 10;` のような `if` 文を x, y, z まとめて 1 行で書けます。`XMVectorSaturate` は 0.0〜1.0 に収める専用関数（色や補間率 `t` に最適）です。",
    params: [
      { name: "V", desc: "制限したい元の XMVECTOR" },
      { name: "Min / Max", desc: "最小値ベクトルと最大値ベクトル" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 ClampInsideStage(const XMFLOAT3& pos) {
    XMVECTOR minBound = XMVectorSet(-10.0f, 0.0f, -10.0f, 0.0f);
    XMVECTOR maxBound = XMVectorSet( 10.0f, 5.0f,  10.0f, 0.0f);

    XMVECTOR clamped = XMVectorClamp(XMLoadFloat3(&pos), minBound, maxBound);
    XMFLOAT3 out;
    XMStoreFloat3(&out, clamped);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 ClampInsideStage(const XMFLOAT3& pos) {
    XMVECTOR minBound = XMVectorSet(-10.0f, 0.0f, -10.0f, 0.0f);
    XMVECTOR maxBound = XMVectorSet( 10.0f, 5.0f,  10.0f, 0.0f);

    XMVECTOR clamped = XMVectorClamp(XMLoadFloat3(&pos), minBound, maxBound);
    XMFLOAT3 out;
    XMStoreFloat3(&out, clamped);
    return out;
}`
      }
    },
    tips: "モデル全頂点から `XMVectorMin` と `XMVectorMax` を取り続けると、モデルをぴったり囲む箱（[[AABB]]）の最小点・最大点が簡単に作れます。",
    terms: ["XMVECTOR", "XMFLOAT3", "AABB"],
    related: [
      { id: "dxmath-bounding-box", label: "BoundingBox（AABB の当たり判定）" },
      { id: "dxmath-vector-lerp", label: "XMVectorLerp（補間）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-6. DirectXMath: 三角関数（Sin / Cos / SinCos）
  // =========================================================================
  {
    id: "dxmath-vector-trig",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSin / XMVectorCos / XMScalarSinCos（高速な sin・cos 計算）",
    signature: "XMVECTOR XMVectorSin(FXMVECTOR V)\nvoid XMScalarSinCos(float* pSin, float* pCos, float Value)",
    keywords: ["XMVectorSin", "XMVectorCos", "XMVectorSinCos", "XMScalarSinCos", "sin", "cos", "三角関数", "円運動", "弾幕", "ラジアン"],
    oneLiner: "キャラクターの円運動や揺れる動き、全方位弾幕などに使う `sin` と `cos` を高速に計算します（1つなら `XMScalarSinCos`）。",
    formula: {
      expression: "円運動の座標:  x = center.x + radius × cos(angle),   z = center.z + radius × sin(angle)\nXMScalarSinCos(&s, &c, rad) → sin(rad) と cos(rad) を同時に計算",
      note: "標準の `sinf()` と `cosf()` を別々に呼ぶより、`XMScalarSinCos` で同時に出すほうが高速です（角度は必ず[[ラジアン]]）。"
    },
    explanation: "角度から円周上の座標を出したり、時間 `time` を入れてふわふわ上下に浮かせる動き `sin(time)` を作ったりするときに使います。4 要素まとめて計算したいときは `XMVectorSinCos` を使います。",
    params: [
      { name: "pSin / pCos", desc: "sin と cos の結果を受け取る float 変数の[[ポインタ]]" },
      { name: "Value / V", desc: "計算したい角度（ラジアン単位）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 OrbitAroundOrigin(float angleDeg, float radius) {
    float s = 0.0f, c = 0.0f;
    XMScalarSinCos(&s, &c, XMConvertToRadians(angleDeg));
    return XMFLOAT3(radius * c, 0.0f, radius * s);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 OrbitAroundOrigin(float angleDeg, float radius) {
    float s = 0.0f, c = 0.0f;
    XMScalarSinCos(&s, &c, XMConvertToRadians(angleDeg));
    return XMFLOAT3(radius * c, 0.0f, radius * s);
}`
      }
    },
    tips: "引数に「度 (例: 45.0f)」をそのまま入れると意図しない角度になります。必ず `XMConvertToRadians` で変換しましょう。",
    terms: ["ラジアン", "ポインタ", "XMFLOAT3"],
    related: [
      { id: "dxmath-angle-conv", label: "XMConvertToRadians（度→ラジアン）" },
      { id: "dxmath-vector-dot", label: "XMVector3Dot（角度・cosθの計算）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-7. DirectXMath: 平方根・べき乗・丸め
  // =========================================================================
  {
    id: "dxmath-vector-sqrt-pow",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorSqrt / XMVectorPow / XMVectorFloor / XMVectorRound（数学・丸め）",
    signature: "XMVECTOR XMVectorSqrt(FXMVECTOR V)\nXMVECTOR XMVectorPow(FXMVECTOR V1, FXMVECTOR V2)\nXMVECTOR XMVectorFloor(FXMVECTOR V)",
    keywords: ["XMVectorSqrt", "XMVectorPow", "XMVectorFloor", "XMVectorRound", "XMVectorCeiling", "平方根", "累乗", "切り捨て", "四捨五入", "グリッド"],
    oneLiner: "4つの数値まとめて平方根 `√`・べき乗 `x^y`・小数切り捨て（グリッド吸着）などを計算します。",
    formula: {
      expression: "Sqrt(V)   = ( √x, √y, √z, √w )\nPow(A, B) = ( Ax^Bx, Ay^By, Az^Bz, Aw^Bw )\nFloor(V)  = 小数点以下を切り捨て（例: 3.8 → 3.0, -1.2 → -2.0）",
      note: "マイクラやパズルゲームのように座標をマス目にスナップしたいときは `XMVectorFloor` が便利です。"
    },
    explanation: "`XMVectorFloor`（切り捨て）・`XMVectorCeiling`（切り上げ）・`XMVectorRound`（丸め）はブロック配置やピクセル単位スナップでよく使います。`XMVectorPow` はガンマ補正（`pow(color, 2.2)`）や減衰カーブに活躍します。",
    params: [
      { name: "V", desc: "計算対象の XMVECTOR" },
      { name: "V1, V2", desc: "XMVectorPow の底 (V1) と指数 (V2)" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 SnapToGrid(const XMFLOAT3& pos, float gridSize) {
    XMVECTOR p = XMLoadFloat3(&pos);
    // マス目サイズで割って切り捨ててから掛け戻す
    XMVECTOR snapped = XMVectorScale(XMVectorFloor(XMVectorScale(p, 1.0f / gridSize)), gridSize);
    XMFLOAT3 out;
    XMStoreFloat3(&out, snapped);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 SnapToGrid(const XMFLOAT3& pos, float gridSize) {
    XMVECTOR p = XMLoadFloat3(&pos);
    // マス目サイズで割って切り捨ててから掛け戻す
    XMVECTOR snapped = XMVectorScale(XMVectorFloor(XMVectorScale(p, 1.0f / gridSize)), gridSize);
    XMFLOAT3 out;
    XMStoreFloat3(&out, snapped);
    return out;
}`
      }
    },
    tips: "負の数を `XMVectorSqrt` に渡すと `NaN` になるため注意してください。",
    terms: ["XMVECTOR", "SIMD", "XMFLOAT3"],
    related: [
      { id: "dxmath-vector-length", label: "XMVector3Length（ベクトルの長さ）" },
      { id: "dxmath-vector-min-max-clamp", label: "XMVectorClamp（範囲制限）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-8. DirectXMath: ベクトル一致比較
  // =========================================================================
  {
    id: "dxmath-vector-equal",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Equal / XMVector3NearEqual（誤差を許す一致判定）",
    signature: "bool XMVector3Equal(FXMVECTOR V1, FXMVECTOR V2)\nbool XMVector3NearEqual(FXMVECTOR V1, FXMVECTOR V2, FXMVECTOR Epsilon)",
    keywords: ["XMVector3Equal", "XMVector3NearEqual", "比較", "一致", "誤差", "Epsilon", "ゴール判定"],
    oneLiner: "2つの 3D ベクトルが同じ位置・値かを判定します。小数の計算誤差を許して「ほぼ同じ」を判定する `NearEqual` が実用的です。",
    formula: {
      expression: "NearEqual 条件（x, y, z すべてで成立）:\n  |V1.x - V2.x| <= Epsilon.x  かつ  |V1.y - V2.y| <= Epsilon.y  かつ  |V1.z - V2.z| <= Epsilon.z",
      note: "浮動小数点 `float` は計算すると `0.9999999f` のような微小誤差が出るため、`==` の代わりに `NearEqual` を使うのが安全です。"
    },
    explanation: "XMVECTOR 同士を C++ の `==` でそのまま比べることはできません。`XMVector3Equal` は完全一致、`XMVector3NearEqual` は許容誤差 `Epsilon` 以内なら `true` を返します（`XMVector2NearEqual` や `XMVector4NearEqual` もあります）。",
    params: [
      { name: "V1, V2", desc: "比較したい 2 つの XMVECTOR" },
      { name: "Epsilon", desc: "許容する誤差幅（例: XMVectorReplicate(0.001f)）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool IsSamePosition(FXMVECTOR a, FXMVECTOR b) {
    // 各成分の差が 0.001f 以内なら同じ場所とみなす
    XMVECTOR eps = XMVectorReplicate(0.001f);
    return XMVector3NearEqual(a, b, eps);
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool IsSamePosition(FXMVECTOR a, FXMVECTOR b) {
    // 各成分の差が 0.001f 以内なら同じ場所とみなす
    XMVECTOR eps = XMVectorReplicate(0.001f);
    return XMVector3NearEqual(a, b, eps);
}`
      }
    },
    tips: "「ベクトルがゼロかどうか」をすぐ確かめたいときは `XMVector3Equal(v, XMVectorZero())` が読みやすくて便利です。",
    terms: ["XMVECTOR"],
    related: [
      { id: "dxmath-vector-length-sq", label: "XMVector3LengthSq（距離での近接判定）" },
      { id: "dxmath-vector-set", label: "XMVectorZero（ゼロベクトル）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 6-9. DirectXMath: 曲線補間（CatmullRom / Hermite）
  // =========================================================================
  {
    id: "dxmath-vector-catmull-hermite",
    group: "dxmath",
    category: "dxmath-calc",
    categoryLabel: "移動・加減・補間",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVectorCatmullRom / XMVectorHermite（なめらかな曲線レール移動）",
    signature: "XMVECTOR XMVectorCatmullRom(FXMVECTOR P0, FXMVECTOR P1, FXMVECTOR P2, GXMVECTOR P3, float t)",
    keywords: ["XMVectorCatmullRom", "XMVectorHermite", "スプライン", "曲線", "カメラレール", "パス移動", "補間"],
    oneLiner: "複数の通過点を通る「なめらかな曲線」の上を、カメラやコースターがカクッと折れずに移動するための補間計算です。",
    formula: {
      expression: "CatmullRom(P0, P1, P2, P3, t):\n  0.5 × ( 2·P1 + (-P0 + P2)·t + (2·P0 - 5·P1 + 4·P2 - P3)·t² + (-P0 + 3·P1 - 3·P2 + P3)·t³ )",
      note: "P1 から P2 の間を `t = 0.0〜1.0` で滑らかに進みつつ、前後の点 P0 と P3 の位置を参考にしてカーブの曲がり具合を自動調整します。"
    },
    explanation: "`XMVectorLerp` は 2 点間をまっすぐ（直線で）つなぐため通過点でカクッと折れますが、`XMVectorCatmullRom` は前後の点を含めた 4 点を使って「すべての点の上を滑らかに通る曲線」を作ってくれます。",
    params: [
      { name: "P0, P1, P2, P3", desc: "順番に並ぶ4つの通過点（実際に移動するのは P1 → P2 の区間）" },
      { name: "t", desc: "P1(0.0) から P2(1.0) までの進行割合" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 EvalSmoothPath(FXMVECTOR p0, FXMVECTOR p1, FXMVECTOR p2, GXMVECTOR p3, float t) {
    // P1 → P2 の間を滑らかなスプライン曲線で移動
    XMVECTOR pos = XMVectorCatmullRom(p0, p1, p2, p3, t);
    XMFLOAT3 out;
    XMStoreFloat3(&out, pos);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 EvalSmoothPath(FXMVECTOR p0, FXMVECTOR p1, FXMVECTOR p2, GXMVECTOR p3, float t) {
    // P1 → P2 の間を滑らかなスプライン曲線で移動
    XMVECTOR pos = XMVectorCatmullRom(p0, p1, p2, p3, t);
    XMFLOAT3 out;
    XMStoreFloat3(&out, pos);
    return out;
}`
      }
    },
    tips: "最初の区間（スタート点から 2 番目の点）を描くときは、`P0` に `P1` と同じ点を入れて渡すときれいに始まります。",
    terms: ["XMVECTOR", "XMFLOAT3"],
    related: [
      { id: "dxmath-vector-lerp", label: "XMVectorLerp（直線の補間）" },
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
  // 9-2. DirectXMath: 2D ベクトル専用計算
  // =========================================================================
  {
    id: "dxmath-vector2-ops",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector2Length / XMVector2Normalize / XMVector2Dot / XMVector2Cross（2D計算）",
    signature: "XMVECTOR XMVector2Length(FXMVECTOR V)\nXMVECTOR XMVector2Normalize(FXMVECTOR V)\nXMVECTOR XMVector2Dot(FXMVECTOR V1, FXMVECTOR V2)\nXMVECTOR XMVector2Cross(FXMVECTOR V1, FXMVECTOR V2)",
    keywords: ["XMVector2Length", "XMVector2Normalize", "XMVector2Dot", "XMVector2Cross", "2D", "XY", "2Dゲーム", "左右判定", "距離"],
    oneLiner: "2D ゲームで「X と Y だけ」を使って距離・正規化・内積・2D外積（時計回り/反時計回りの判定）を行います。",
    formula: {
      expression: "2D長さ:  √(x² + y²)\n2D内積:  x1·x2 + y1·y2 = |V1||V2|cosθ\n2D外積:  x1·y2 - y1·x2  (スカラー値: 符号で左右・回転向きがわかる)",
      note: "3D 用関数（`XMVector3*`）と違い、Z や W にゴミが入っていても無視して X と Y だけで安全に計算してくれます。"
    },
    explanation: "シューティングやアクションなどの 2D ゲームでは `XMVector2Length` / `XMVector2Normalize` を使います。特に `XMVector2Cross` は 2 つの 2D 方向ベクトルが「右回りか左回りか」を 1 つの数値のプラス・マイナスで教えてくれる便利な関数です。",
    params: [
      { name: "V, V1, V2", desc: "2D 座標・ベクトルを入れた XMVECTOR（z, w は計算に使われない）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 2Dゲーム: 相手が自分の向き(forward2d)より右にあるか左にあるか判定
float CheckLeftOrRight2D(const XMFLOAT2& forward2d, const XMFLOAT2& toEnemy2d) {
    XMVECTOR f = XMVector2Normalize(XMLoadFloat2(&forward2d));
    XMVECTOR t = XMVector2Normalize(XMLoadFloat2(&toEnemy2d));
    return XMVectorGetX(XMVector2Cross(f, t)); // 符号で左右がわかる
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

// 2Dゲーム: 相手が自分の向き(forward2d)より右にあるか左にあるか判定
float CheckLeftOrRight2D(const XMFLOAT2& forward2d, const XMFLOAT2& toEnemy2d) {
    XMVECTOR f = XMVector2Normalize(XMLoadFloat2(&forward2d));
    XMVECTOR t = XMVector2Normalize(XMLoadFloat2(&toEnemy2d));
    return XMVectorGetX(XMVector2Cross(f, t)); // 符号で左右がわかる
}`
      }
    },
    tips: "見下ろし型 3D ゲーム（X と Z で動く）の場合は 2D ではなく `XMVector3*`（Y=0 にする）を使ってください。",
    terms: ["XMVECTOR", "内積", "外積"],
    related: [
      { id: "dxmath-load-store-2d-4d", label: "XMLoadFloat2 / XMStoreFloat2（2D読み込み）" },
      { id: "dxmath-vector-length", label: "XMVector3Length（3D版の距離）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 9-3. DirectXMath: 反射ベクトル（壁バウンド）
  // =========================================================================
  {
    id: "dxmath-vector-reflect-refract",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Reflect / XMVector3Refract（壁・床での跳ね返り・屈折計算）",
    signature: "XMVECTOR XMVector3Reflect(FXMVECTOR Incident, FXMVECTOR Normal)\nXMVECTOR XMVector3Refract(FXMVECTOR Incident, FXMVECTOR Normal, float RefractionIndex)",
    keywords: ["XMVector3Reflect", "XMVector3Refract", "反射", "跳ね返り", "バウンド", "ビリヤード", "法線", "反射ベクトル"],
    oneLiner: "ボールや弾が壁に当たったときの「跳ね返り方向（[[反射ベクトル]]）」を一発で計算します。",
    formula: {
      expression: "反射ベクトル R = I - 2 × (I · N) × N\n※ I = 入射ベクトル（進む向き）, N = 壁の法線（長さ1に正規化必須）",
      note: "壁に垂直にめり込む成分 `(I · N) × N` を 2 倍して引き算することで、入射角と反射角が等しい完璧な跳ね返りになります。"
    },
    explanation: "ブロック崩し・ピンボール・跳弾する銃弾・水面反射シェーダーの計算などでよく使います。壁の[[法線]] `N` さえわかれば自分で公式を書かなくても 1 行で求められます。",
    params: [
      { name: "Incident", desc: "壁に向かって飛んできた進行方向（または速度）ベクトル I" },
      { name: "Normal", desc: "壁が向いている垂直方向（長さ 1 に正規化した法線 N）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 BounceBall(const XMFLOAT3& velocity, const XMFLOAT3& wallNormal) {
    XMVECTOR v = XMLoadFloat3(&velocity);
    XMVECTOR n = XMVector3Normalize(XMLoadFloat3(&wallNormal));

    // 壁で跳ね返った新しい速度ベクトル
    XMVECTOR reflected = XMVector3Reflect(v, n);

    XMFLOAT3 out;
    XMStoreFloat3(&out, reflected);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 BounceBall(const XMFLOAT3& velocity, const XMFLOAT3& wallNormal) {
    XMVECTOR v = XMLoadFloat3(&velocity);
    XMVECTOR n = XMVector3Normalize(XMLoadFloat3(&wallNormal));

    // 壁で跳ね返った新しい速度ベクトル
    XMVECTOR reflected = XMVector3Reflect(v, n);

    XMFLOAT3 out;
    XMStoreFloat3(&out, reflected);
    return out;
}`
      }
    },
    tips: "`Normal` が長さ 1 でないと跳ね返りスピードが変わってしまうので、必ず `XMVector3Normalize` してから渡してください。",
    terms: ["反射ベクトル", "法線", "単位ベクトル", "内積"],
    related: [
      { id: "dxmath-vector-dot", label: "XMVector3Dot（反射式で使われる内積）" },
      { id: "dxmath-matrix-shadow-reflect", label: "XMMatrixReflect（鏡面反転行列）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 9-4. DirectXMath: 直線と点の距離
  // =========================================================================
  {
    id: "dxmath-vector-distance-line",
    group: "dxmath",
    category: "dxmath-length",
    categoryLabel: "距離・長さ・正規化",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3LinePointDistance（直線・レールとキャラクターの最短距離）",
    signature: "XMVECTOR XMVector3LinePointDistance(FXMVECTOR LinePoint1, FXMVECTOR LinePoint2, FXMVECTOR Point)",
    keywords: ["XMVector3LinePointDistance", "線と点の距離", "直線", "最短距離", "レーザー", "コース外判定"],
    oneLiner: "2点が作る直線（レールやレーザーの軌道）から、指定した点（キャラ）までの最短の垂直距離を求めます。",
    formula: {
      expression: "d = | (Point - P1) × (P2 - P1) | / | P2 - P1 |",
      note: "平行四辺形の面積（[[外積]]の大きさ）を底辺の長さ（直線の向き）で割ることで、高さ＝最短距離を求めています。"
    },
    explanation: "細いレーザー光線とキャラクターの当たり判定や、レースゲームのセンターラインからどれだけ外れたかを測るときに便利です。",
    params: [
      { name: "LinePoint1, LinePoint2", desc: "直線が通る 2 つの 3D 座標点" },
      { name: "Point", desc: "距離を測りたい点（キャラクター位置など）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool IsHitLaserLine(FXMVECTOR laserA, FXMVECTOR laserB, FXMVECTOR targetPos, float radius) {
    float dist = XMVectorGetX(XMVector3LinePointDistance(laserA, laserB, targetPos));
    return dist <= radius;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

bool IsHitLaserLine(FXMVECTOR laserA, FXMVECTOR laserB, FXMVECTOR targetPos, float radius) {
    float dist = XMVectorGetX(XMVector3LinePointDistance(laserA, laserB, targetPos));
    return dist <= radius;
}`
      }
    },
    tips: "無限に長い「直線」との距離を測る関数なので、レーザーの先端と終端の間の「線分」だけで判定したい場合は前後範囲チェックも組み合わせます。",
    terms: ["外積", "XMVECTOR"],
    related: [
      { id: "dxmath-vector-length", label: "XMVector3Length（点と点の距離）" },
      { id: "dxmath-plane", label: "XMPlaneDotCoord（平面と点の距離）" }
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
  // 12-2. DirectXMath: 2つのベクトルのなす角
  // =========================================================================
  {
    id: "dxmath-vector-angle-between",
    group: "dxmath",
    category: "dxmath-angle",
    categoryLabel: "角度・向き（内積と外積）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3AngleBetweenVectors / AngleBetweenNormals（2方向の角度差）",
    signature: "XMVECTOR XMVector3AngleBetweenVectors(FXMVECTOR V1, FXMVECTOR V2)\nXMVECTOR XMVector3AngleBetweenNormals(FXMVECTOR N1, FXMVECTOR N2)",
    keywords: ["XMVector3AngleBetweenVectors", "XMVector3AngleBetweenNormals", "角度", "角度差", "ラジアン", "向き差", "内積"],
    oneLiner: "2つのベクトルが作る角度（0 〜 π [[ラジアン]]）を、自分で `acosf` や正規化を書かずに一発で求めます。",
    formula: {
      expression: "θ = arccos( (V1 · V2) / (|V1| × |V2|) )   [0 〜 π ラジアン = 0° 〜 180°]",
      note: "内部でクランプ処理もしてくれるため、`acosf(1.000001f)` で `NaN` になる落とし穴を防いで安全に角度が出せます。"
    },
    explanation: "「プレイヤーが今向いている方向と、目標の方向が何度ズレているか」を知りたいときに、`XMVector3Dot` + `acosf` を手書きする代わりに使える安全・便利な関数です。",
    params: [
      { name: "V1, V2", desc: "角度を測りたい 2 つのベクトル（Normal 版は長さ1に正規化済み用）" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

float GetAngleDegrees(FXMVECTOR dirA, FXMVECTOR dirB) {
    float rad = XMVectorGetX(XMVector3AngleBetweenVectors(dirA, dirB));
    return XMConvertToDegrees(rad); // 度(0〜180)にして返す
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

float GetAngleDegrees(FXMVECTOR dirA, FXMVECTOR dirB) {
    float rad = XMVectorGetX(XMVector3AngleBetweenVectors(dirA, dirB));
    return XMConvertToDegrees(rad); // 度(0〜180)にして返す
}`
      }
    },
    tips: "すでに両方のベクトルが長さ 1 に正規化済みなら、`XMVector3AngleBetweenNormals` の方が長さ計算を省けて速いです。",
    terms: ["ラジアン", "内積", "単位ベクトル"],
    related: [
      { id: "dxmath-vector-dot", label: "XMVector3Dot（内積の仕組み）" },
      { id: "dxmath-angle-conv", label: "XMConvertToDegrees（ラジアン→度変換）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  },

  // =========================================================================
  // 12-3. DirectXMath: クォータニオンでベクトルを直接回転
  // =========================================================================
  {
    id: "dxmath-vector-rotate-quat",
    group: "dxmath",
    category: "dxmath-angle",
    categoryLabel: "角度・向き（内積と外積）",
    versions: ["dx11", "dx12"],
    badge: "DirectXMath",
    title: "XMVector3Rotate / XMVector3InverseRotate（クォータニオンでベクトルを回転）",
    signature: "XMVECTOR XMVector3Rotate(FXMVECTOR V, FXMVECTOR RotationQuaternion)\nXMVECTOR XMVector3InverseRotate(FXMVECTOR V, FXMVECTOR RotationQuaternion)",
    keywords: ["XMVector3Rotate", "XMVector3InverseRotate", "ベクトル回転", "クォータニオン", "方向回転", "カメラオフセット"],
    oneLiner: "4×4 [[行列]] をわざわざ作らなくても、[[クォータニオン]]を使って 3D ベクトルを直接クルッと回転させます。",
    formula: {
      expression: "V' = Q × (V, 0) × Q⁻¹\n※ InverseRotate は逆回転 (Q⁻¹ × (V, 0) × Q)",
      note: "「キャラクターの現在の回転 `qRot` を、前向きベクトル `(0, 0, 1)` やカメラ追従オフセット `(0, 2, -5)` に適用する」場面でよく使います。"
    },
    explanation: "三人称カメラで「プレイヤーが右を向いたら、カメラの追従位置もプレイヤーの後ろ側に一緒に回り込む」処理は、`XMVector3Rotate(cameraOffset, playerQuat)` 1 行で書けます。",
    params: [
      { name: "V", desc: "回転させたい 3D ベクトルやオフセット座標" },
      { name: "RotationQuaternion", desc: "回転を表す単位クォータニオン" }
    ],
    code: {
      dx11: {
        label: "DirectX 11",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetRotatedForward(float yawDeg) {
    XMVECTOR q = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(yawDeg));
    XMVECTOR forward = XMVector3Rotate(XMVectorSet(0, 0, 1, 0), q);

    XMFLOAT3 out;
    XMStoreFloat3(&out, forward);
    return out;
}`
      },
      dx12: {
        label: "DirectX 12",
        snippet: `#include <DirectXMath.h>
using namespace DirectX;

XMFLOAT3 GetRotatedForward(float yawDeg) {
    XMVECTOR q = XMQuaternionRotationAxis(XMVectorSet(0, 1, 0, 0), XMConvertToRadians(yawDeg));
    XMVECTOR forward = XMVector3Rotate(XMVectorSet(0, 0, 1, 0), q);

    XMFLOAT3 out;
    XMStoreFloat3(&out, forward);
    return out;
}`
      }
    },
    tips: "行列を使わずにベクトルの回転だけしたいときは、`XMMatrixRotationQuaternion` + `XMVector3TransformNormal` よりこの関数がシンプルです。",
    terms: ["クォータニオン", "行列", "ラジアン"],
    related: [
      { id: "dxmath-quat-collision", label: "XMQuaternionRotationAxis（回転クォータニオン作成）" },
      { id: "dxmath-vector-transform-normal", label: "XMVector3TransformNormal（行列での方向変換）" }
    ],
    docUrl: "https://learn.microsoft.com/ja-jp/windows/win32/dxmath/ovw-xnamath-reference-functions"
  }
];
